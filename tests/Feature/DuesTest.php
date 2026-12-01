<?php

namespace Tests\Feature;

use App\Models\AuditLog;
use App\Models\DueBilling;
use App\Models\DueCharge;
use App\Models\DuePayment;
use App\Models\DueType;
use App\Models\FinanceCategory;
use App\Models\FinanceReport;
use App\Models\FinanceReportEvent;
use App\Models\FinanceTransaction;
use App\Models\Member;
use App\Models\User;
use Database\Seeders\FinanceCategorySeeder;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DuesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        Storage::fake('local');
        $this->seed(RolePermissionSeeder::class);
        $this->seed(FinanceCategorySeeder::class);
    }

    private function user(array $permissions = []): User
    {
        $m = Member::factory()->create();
        $u = User::factory()->create(['member_id' => $m->id, 'nomor_anggota' => $m->nomor_anggota]);
        $permissions && $u->givePermissionTo($permissions);

        return $u;
    }

    private function treasurer(): User
    {
        return $this->user(['dues.view', 'dues.manage', 'finance.record', 'finance.view']);
    }

    private function incomeCategory(string $name = 'Iuran anggota'): int
    {
        return FinanceCategory::where('type', 'income')->where('name', $name)->value('id');
    }

    private function type(array $attrs = []): DueType
    {
        return DueType::create($attrs + ['name' => 'Iuran bulanan', 'kind' => 'monthly', 'default_amount' => 50000, 'finance_category_id' => $this->incomeCategory(), 'is_active' => true]);
    }

    private function issue(User $by, DueType $type, array $extra = []): DueBilling
    {
        $this->actingAs($by)->post('/dues/billings', $extra + [
            'due_type_id' => $type->id, 'label' => 'Iuran '.now()->format('F Y'), 'period_month' => now()->format('Y-m'),
            'amount' => 50000, 'due_date' => today()->addDays(7)->toDateString(), 'audience' => 'all',
        ])->assertSessionHasNoErrors();

        return DueBilling::orderByDesc('id')->firstOrFail();
    }

    /** Tagihan untuk satu anggota saja (mudah diuji). */
    private function singleCharge(User $treasurer, ?Member $member = null, array $billing = []): DueCharge
    {
        $member ??= Member::factory()->create();
        $b = $this->issue($treasurer, $this->type(['name' => 'Iuran '.uniqid()]), $billing + ['audience' => 'selected', 'member_ids' => [$member->id], 'period_month' => now()->format('Y-m')]);

        return $b->charges()->firstOrFail();
    }

    private function pay(User $by, DueCharge $charge, array $extra = [])
    {
        return $this->actingAs($by)->post("/dues/charges/{$charge->id}/payments", $extra + ['amount' => $charge->outstanding(), 'paid_on' => today()->toDateString(), 'method' => 'cash']);
    }

    // ---------- jenis iuran ----------
    public function test_due_types_are_managed_by_dues_managers_and_need_an_income_category(): void
    {
        $this->actingAs($this->user())->get('/dues/types')->assertForbidden();
        $this->actingAs($this->user(['dues.view']))->get('/dues/types')->assertForbidden();

        $m = $this->treasurer();
        $body = ['name' => 'Kas pertemuan', 'kind' => 'per_meeting', 'default_amount' => 5000, 'is_active' => true];
        $expense = FinanceCategory::where('type', 'expense')->value('id');

        $this->actingAs($m)->post('/dues/types', $body + ['finance_category_id' => $expense])->assertSessionHasErrors('finance_category_id');
        $this->actingAs($m)->post('/dues/types', $body + ['finance_category_id' => $this->incomeCategory()])->assertSessionHasNoErrors();
        $this->actingAs($m)->post('/dues/types', $body + ['finance_category_id' => $this->incomeCategory()])->assertSessionHasErrors('name');

        $type = DueType::where('name', 'Kas pertemuan')->firstOrFail();
        $this->actingAs($m)->put("/dues/types/{$type->id}", ['kind' => 'monthly'] + $body + ['finance_category_id' => $this->incomeCategory()])->assertSessionHasErrors('kind');
        $this->actingAs($m)->put("/dues/types/{$type->id}", ['name' => 'Kas rapat', 'default_amount' => 7000, 'finance_category_id' => $this->incomeCategory(), 'is_active' => true])->assertSessionHasNoErrors();
        $this->assertSame('per_meeting', $type->fresh()->kind);
    }

    public function test_a_due_type_with_billings_cannot_be_deleted(): void
    {
        $m = $this->treasurer();
        $used = $this->type();
        $this->issue($m, $used);
        $free = $this->type(['name' => 'Tidak terpakai']);

        $this->actingAs($m)->delete("/dues/types/{$used->id}")->assertSessionHas('error');
        $this->actingAs($m)->delete("/dues/types/{$free->id}")->assertSessionHas('success');
        $this->assertNotNull($used->fresh());
        $this->assertNull(DueType::find($free->id));
    }

    public function test_exemptions_are_skipped_when_issuing_and_cannot_be_duplicated(): void
    {
        $m = $this->treasurer();
        $type = $this->type();
        $exempt = Member::factory()->create();

        $this->actingAs($m)->post("/dues/types/{$type->id}/exemptions", ['member_id' => $exempt->id])->assertSessionHasErrors('reason');
        $this->actingAs($m)->post("/dues/types/{$type->id}/exemptions", ['member_id' => $exempt->id, 'reason' => 'Pelajar'])->assertSessionHasNoErrors();
        $this->actingAs($m)->post("/dues/types/{$type->id}/exemptions", ['member_id' => $exempt->id, 'reason' => 'Lagi'])->assertSessionHas('error');

        $billing = $this->issue($m, $type);
        $this->assertFalse($billing->charges()->where('member_id', $exempt->id)->exists());
        $this->assertSame(Member::where('status', 'active')->count() - 1, $billing->charges()->count());
    }

    // ---------- penerbitan tagihan ----------
    public function test_monthly_billing_targets_active_members_and_blocks_duplicates(): void
    {
        $m = $this->treasurer();
        $inactive = Member::factory()->create(['status' => 'inactive']);
        $type = $this->type();

        $billing = $this->issue($m, $type);
        $this->assertFalse($billing->charges()->where('member_id', $inactive->id)->exists());
        $this->assertSame(Member::where('status', 'active')->count(), $billing->charges()->count());
        $this->assertSame(now()->startOfMonth()->toDateString(), $billing->period_month->toDateString());

        $this->actingAs($m)->post('/dues/billings', [
            'due_type_id' => $type->id, 'label' => 'Ganda', 'period_month' => now()->format('Y-m'), 'amount' => 50000,
            'due_date' => today()->toDateString(), 'audience' => 'all',
        ])->assertSessionHasErrors('period_month');

        $this->actingAs($m)->post('/dues/billings', [
            'due_type_id' => $type->id, 'label' => 'Tanpa bulan', 'amount' => 50000, 'due_date' => today()->toDateString(), 'audience' => 'all',
        ])->assertSessionHasErrors('period_month');
    }

    public function test_selected_audience_only_bills_chosen_members(): void
    {
        $m = $this->treasurer();
        [$a, $b, $c] = [Member::factory()->create(), Member::factory()->create(), Member::factory()->create()];
        $type = $this->type(['name' => 'Kas rapat', 'kind' => 'per_meeting']);

        $billing = $this->issue($m, $type, ['label' => 'Rapat 12 Jan', 'period_month' => null, 'occasion_date' => today()->toDateString(), 'audience' => 'selected', 'member_ids' => [$a->id, $b->id]]);

        $this->assertEqualsCanonicalizing([$a->id, $b->id], $billing->charges()->pluck('member_id')->all());
        $this->assertFalse($billing->charges()->where('member_id', $c->id)->exists());

        $inactive = Member::factory()->create(['status' => 'inactive']);
        $this->actingAs($m)->post('/dues/billings', [
            'due_type_id' => $type->id, 'label' => 'Kosong', 'amount' => 5000, 'due_date' => today()->toDateString(), 'audience' => 'selected', 'member_ids' => [$inactive->id],
        ])->assertSessionHasErrors('member_ids');
    }

    public function test_sync_adds_new_members_but_not_to_selected_billings(): void
    {
        $m = $this->treasurer();
        $billing = $this->issue($m, $this->type());
        $before = $billing->charges()->count();

        $newcomer = Member::factory()->create();
        $this->actingAs($m)->post("/dues/billings/{$billing->id}/sync")->assertSessionHas('success');
        $this->assertSame($before + 1, $billing->charges()->count());
        $this->assertTrue($billing->charges()->where('member_id', $newcomer->id)->exists());

        $selected = $this->issue($m, $this->type(['name' => 'Terpilih']), ['audience' => 'selected', 'member_ids' => [$newcomer->id]]);
        $this->actingAs($m)->post("/dues/billings/{$selected->id}/sync")->assertSessionHas('error');
        $this->assertSame(1, $selected->charges()->count());
    }

    public function test_billings_without_payments_can_be_deleted(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);
        $paid = $this->singleCharge($m);
        $this->pay($m, $paid)->assertSessionHasNoErrors();

        $this->actingAs($m)->delete("/dues/billings/{$paid->billing_id}")->assertSessionHas('error');
        $this->actingAs($m)->delete("/dues/billings/{$charge->billing_id}")->assertSessionHas('success');
        $this->assertNull(DueBilling::find($charge->billing_id));
        $this->assertNotNull(DueBilling::find($paid->billing_id));
    }

    // ---------- pembayaran -> buku kas ----------
    public function test_payments_become_income_transactions_and_update_the_charge_status(): void
    {
        $m = $this->treasurer();
        $member = Member::factory()->create(['name' => 'Siti Aminah']);
        $charge = $this->singleCharge($m, $member);

        $this->pay($m, $charge, ['amount' => 20000])->assertSessionHasNoErrors();
        $charge->refresh();
        $this->assertSame('partial', $charge->status);
        $this->assertSame(20000, $charge->paid_amount);

        $tx = FinanceTransaction::firstOrFail();
        $this->assertSame('income', $tx->type);
        $this->assertSame(20000, $tx->amount);
        $this->assertSame($this->incomeCategory(), $tx->category_id);
        $this->assertSame('Siti Aminah', $tx->counterparty);
        $this->assertStringStartsWith('KM-', $tx->reference);
        $this->assertSame($m->id, $tx->recorded_by);
        $this->assertSame($tx->id, DuePayment::firstOrFail()->finance_transaction_id);

        $this->pay($m, $charge->fresh())->assertSessionHasNoErrors();   // sisa 30.000
        $this->assertSame('paid', $charge->fresh()->status);
        $this->assertSame(50000, $charge->fresh()->paid_amount);
        $this->assertSame(2, FinanceTransaction::count());
        $this->assertEquals(20000 + 30000, FinanceTransaction::sum('amount'));
    }

    public function test_overpaying_or_paying_a_settled_charge_is_rejected(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);

        $this->pay($m, $charge, ['amount' => 50001])->assertSessionHasErrors('amount');
        $this->assertSame(0, DuePayment::count());

        $this->pay($m, $charge)->assertSessionHasNoErrors();
        $this->pay($m, $charge->fresh(), ['amount' => 1])->assertSessionHasErrors('amount');
        $this->assertSame(1, FinanceTransaction::count());
    }

    public function test_recording_a_payment_needs_both_dues_and_finance_permissions(): void
    {
        $charge = $this->singleCharge($this->treasurer());

        $this->pay($this->user(['dues.view', 'dues.manage']), $charge)->assertForbidden();
        $this->pay($this->user(['finance.record']), $charge)->assertForbidden();
        $this->pay($this->user(), $charge)->assertForbidden();
        $this->assertSame(0, DuePayment::count());

        $this->pay($this->user(['dues.manage', 'finance.record']), $charge)->assertSessionHasNoErrors();
    }

    public function test_payments_are_blocked_when_that_months_report_is_closed_or_the_date_is_in_the_future(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);

        $this->pay($m, $charge, ['paid_on' => today()->addDay()->toDateString()])->assertSessionHasErrors('paid_on');

        FinanceReport::forDate(today())->update(['status' => 'submitted']);
        $this->pay($m, $charge)->assertSessionHasErrors('paid_on');

        $this->assertSame(0, DuePayment::count());
        $this->assertSame(0, FinanceTransaction::count());
        $this->assertSame('unpaid', $charge->fresh()->status);
    }

    public function test_a_proof_can_be_attached_and_lands_on_the_ledger_transaction(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);

        $this->pay($m, $charge, ['method' => 'transfer', 'proof' => UploadedFile::fake()->image('bukti.jpg', 800, 600)])->assertSessionHasNoErrors();

        $tx = FinanceTransaction::firstOrFail();
        Storage::disk('local')->assertExists($tx->proof_path);
        $this->assertSame('transfer', DuePayment::firstOrFail()->method);

        $other = $this->singleCharge($m);
        $this->pay($m, $other, ['proof' => UploadedFile::fake()->create('virus.exe', 5, 'application/octet-stream')])->assertSessionHasErrors('proof');
        $this->assertSame(1, FinanceTransaction::count());
    }

    public function test_pay_selected_records_one_transaction_per_member_and_skips_settled_ones(): void
    {
        $m = $this->treasurer();
        [$a, $b, $c] = [Member::factory()->create(), Member::factory()->create(), Member::factory()->create()];
        $billing = $this->issue($m, $this->type(), ['audience' => 'selected', 'member_ids' => [$a->id, $b->id, $c->id]]);
        $charges = $billing->charges()->get()->keyBy('member_id');
        $this->pay($m, $charges[$a->id])->assertSessionHasNoErrors();   // A sudah lunas

        $this->actingAs($m)->post("/dues/billings/{$billing->id}/pay-selected", [
            'charge_ids' => $charges->pluck('id')->all(), 'paid_on' => today()->toDateString(), 'method' => 'cash',
        ])->assertSessionHas('success');

        $this->assertSame(['paid', 'paid', 'paid'], $billing->charges()->orderBy('id')->pluck('status')->all());
        $this->assertSame(3, FinanceTransaction::count());   // A (sebelumnya) + B + C, tanpa dobel

        $this->actingAs($this->user(['dues.manage']))->post("/dues/billings/{$billing->id}/pay-selected", [
            'charge_ids' => [$charges[$b->id]->id], 'paid_on' => today()->toDateString(), 'method' => 'cash',
        ])->assertForbidden();
    }

    public function test_waiving_needs_a_reason_and_removes_the_charge_from_arrears_and_expectations(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m, null, ['due_date' => today()->subDays(3)->toDateString()]);

        $this->actingAs($m)->post("/dues/charges/{$charge->id}/waive")->assertSessionHasErrors('reason');
        $this->actingAs($this->user(['dues.view']))->post("/dues/charges/{$charge->id}/waive", ['reason' => 'x'])->assertForbidden();
        $this->actingAs($m)->post("/dues/charges/{$charge->id}/waive", ['reason' => 'Tidak mampu'])->assertSessionHas('success');

        $charge->refresh();
        $this->assertSame('waived', $charge->status);
        $this->assertSame(0, $charge->outstanding());
        $this->pay($m, $charge)->assertSessionHasErrors('amount');   // dibebaskan, tidak bisa dibayar
        $this->actingAs($m)->get('/dues/arrears')->assertInertia(fn (Assert $p) => $p->where('summary.members', 0));
        $this->actingAs($m)->get("/dues/billings/{$charge->billing_id}")->assertInertia(fn (Assert $p) => $p->where('stats.expected', 0));
    }

    public function test_voiding_a_payment_restores_the_charge_and_removes_the_ledger_entry(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);
        $this->pay($m, $charge)->assertSessionHasNoErrors();
        $payment = DuePayment::firstOrFail();

        $this->actingAs($this->user(['dues.manage']))->delete("/dues/payments/{$payment->id}")->assertForbidden();
        $this->actingAs($m)->delete("/dues/payments/{$payment->id}")->assertSessionHas('success');

        $this->assertSame('unpaid', $charge->fresh()->status);
        $this->assertSame(0, $charge->fresh()->paid_amount);
        $this->assertSame(0, DuePayment::count());
        $this->assertSame(0, FinanceTransaction::count());   // soft delete
        $this->assertSame(1, FinanceTransaction::withTrashed()->count());
    }

    public function test_a_payment_cannot_be_voided_once_the_report_is_closed(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);
        $this->pay($m, $charge)->assertSessionHasNoErrors();
        FinanceReport::forDate(today())->update(['status' => 'submitted']);

        $this->actingAs($m)->delete('/dues/payments/'.DuePayment::firstOrFail()->id)->assertSessionHasErrors('payment');
        $this->assertSame(1, DuePayment::count());
        $this->assertSame('paid', $charge->fresh()->status);
    }

    public function test_ledger_entries_from_dues_cannot_be_changed_in_the_finance_module(): void
    {
        $m = $this->treasurer();
        $this->pay($m, $this->singleCharge($m))->assertSessionHasNoErrors();
        $tx = FinanceTransaction::firstOrFail();

        $this->actingAs($m)->put("/finance/transactions/{$tx->id}", [
            'category_id' => $this->incomeCategory(), 'transaction_date' => today()->toDateString(), 'amount' => 1, 'description' => 'diubah',
        ])->assertSessionHas('error');
        $this->actingAs($m)->delete("/finance/transactions/{$tx->id}")->assertSessionHas('error');
        $this->actingAs($m)->get("/finance/transactions/{$tx->id}/edit")->assertRedirect("/finance/transactions/{$tx->id}");

        $this->assertSame(50000, $tx->fresh()->amount);
        $this->assertNotNull(FinanceTransaction::find($tx->id));
    }

    // ---------- tunggakan, iuran saya, rekap ----------
    public function test_arrears_lists_overdue_members_by_default_and_is_restricted(): void
    {
        $m = $this->treasurer();
        $late = Member::factory()->create(['name' => 'Telat Bayar']);
        $future = Member::factory()->create(['name' => 'Belum Waktunya']);
        $this->singleCharge($m, $late, ['due_date' => today()->subDays(5)->toDateString(), 'label' => 'Lama']);
        $this->singleCharge($m, $future, ['due_date' => today()->addDays(9)->toDateString(), 'label' => 'Baru']);

        $this->actingAs($this->user())->get('/dues/arrears')->assertForbidden();

        $this->actingAs($m)->get('/dues/arrears')->assertOk()->assertInertia(fn (Assert $p) => $p
            ->component('Dues/Arrears')->where('summary.members', 1)->where('summary.outstanding', 50000)
            ->has('rows.data', 1)->where('rows.data.0.name', 'Telat Bayar')->has('rows.data.0.charges', 1));

        $this->actingAs($m)->get('/dues/arrears?scope=outstanding')->assertInertia(fn (Assert $p) => $p->where('summary.members', 2)->where('summary.outstanding', 100000));
    }

    public function test_my_dues_only_shows_my_own_charges(): void
    {
        $m = $this->treasurer();
        $mine = $this->user();
        $other = $this->user();
        $b = $this->issue($m, $this->type(), ['audience' => 'selected', 'member_ids' => [$mine->member_id, $other->member_id], 'due_date' => today()->subDay()->toDateString()]);

        $this->actingAs($mine)->get('/dues/me')->assertOk()->assertInertia(fn (Assert $p) => $p
            ->component('Dues/Mine')->has('charges', 1)->where('totals.outstanding', 50000)->where('totals.overdue_count', 1));

        $this->actingAs(User::factory()->create(['member_id' => null]))->get('/dues/me')->assertForbidden();
        $this->actingAs($mine)->get("/dues/billings/{$b->id}")->assertForbidden();   // rincian semua anggota hanya untuk dues.view
    }

    public function test_recap_shows_a_monthly_matrix_and_exports_a_safe_csv(): void
    {
        $m = $this->treasurer();
        $evil = Member::factory()->create(['name' => "=cmd|' /C calc'!A0"]);
        $ok = Member::factory()->create(['name' => 'Rina Lunas']);
        $type = $this->type();
        $billing = $this->issue($m, $type, ['audience' => 'selected', 'member_ids' => [$evil->id, $ok->id], 'due_date' => today()->toDateString()]);   // jatuh tempo hari ini agar tetap di tahun yang sama
        $this->pay($m, $billing->charges()->where('member_id', $ok->id)->firstOrFail())->assertSessionHasNoErrors();

        $month = (int) now()->format('n');
        $this->actingAs($m)->get("/dues/recap?year=".now()->year."&type={$type->id}")->assertOk()->assertInertia(fn (Assert $p) => $p
            ->component('Dues/Recap')->where('totals.expected', 100000)->where('totals.collected', 50000)->where('totals.outstanding', 50000)
            ->has('matrix', 2)->where('matrix.1.name', 'Rina Lunas')->where("matrix.1.cells.{$month}.status", 'paid'));

        $csv = $this->actingAs($m)->get('/dues/recap/export?year='.now()->year)->assertOk()->streamedContent();
        $this->assertStringContainsString('Nomor Anggota', $csv);
        $this->assertStringContainsString('Rina Lunas', $csv);
        $this->assertStringContainsString("'=cmd", $csv);                       // sel rumus dinetralkan
        $this->assertStringNotContainsString(',=cmd', $csv);

        $this->actingAs($this->user())->get('/dues/recap')->assertForbidden();
        $this->actingAs($this->user())->get('/dues/recap/export')->assertForbidden();
    }

    public function test_dashboard_surfaces_arrears_to_viewers_and_to_the_member(): void
    {
        $m = $this->treasurer();
        $debtor = $this->user();
        $this->issue($m, $this->type(), ['audience' => 'selected', 'member_ids' => [$debtor->member_id], 'due_date' => today()->subDays(2)->toDateString()]);

        $this->actingAs($m)->get('/dashboard')->assertInertia(fn (Assert $p) => $p->where('stats', fn ($s) => collect($s)
            ->contains(fn ($x) => $x['label'] === 'Anggota menunggak iuran' && $x['value'] === 1)));
        $this->actingAs($debtor)->get('/dashboard')->assertInertia(fn (Assert $p) => $p->where('my_dues.count', 1)->where('my_dues.amount', 50000));
        $this->actingAs($this->user())->get('/dashboard')->assertInertia(fn (Assert $p) => $p->where('my_dues', null));
    }

    public function test_dues_activity_is_audited(): void
    {
        $m = $this->treasurer();
        $charge = $this->singleCharge($m);
        $this->pay($m, $charge)->assertSessionHasNoErrors();

        $this->assertDatabaseHas('audit_logs', ['event' => 'created', 'auditable_type' => (new DuePayment)->getMorphClass()]);
        $this->assertTrue(AuditLog::where('description', 'like', '%diterbitkan untuk%')->exists());
    }

    // ---------- buku kas: saldo organisasi ----------
    public function test_ledger_shows_organisation_balance_and_running_balance(): void
    {
        $m = $this->treasurer();
        $cat = $this->incomeCategory();
        $expenseCat = FinanceCategory::where('type', 'expense')->value('id');
        $make = function (string $type, int $amount, int $daysAgo, string $ref) use ($m, $cat, $expenseCat) {
            $date = today()->subDays($daysAgo)->toDateString();

            return FinanceTransaction::create([
                'reference' => $ref, 'report_id' => FinanceReport::forDate($date)->id, 'type' => $type, 'category_id' => $type === 'income' ? $cat : $expenseCat,
                'transaction_date' => $date, 'amount' => $amount, 'description' => $ref, 'recorded_by' => $m->id,
            ]);
        };
        $make('income', 1000, 3, 'KM-T-1');
        $make('expense', 300, 2, 'KK-T-1');
        $make('income', 500, 1, 'KM-T-2');

        $this->actingAs($m)->get('/finance/transactions')->assertOk()->assertInertia(fn (Assert $p) => $p
            ->where('summary.total', 1200)->where('summary.running', true)
            ->where('items.data.0.balance_after', 1200)->where('items.data.1.balance_after', 700)->where('items.data.2.balance_after', 1000));

        $this->actingAs($m)->get('/finance/transactions?type=income')->assertInertia(fn (Assert $p) => $p
            ->where('summary.total', 1200)->where('summary.running', false)->where('items.data.0.balance_after', null));

        $this->actingAs($m)->get('/dashboard')->assertInertia(fn (Assert $p) => $p->where('stats', fn ($s) => collect($s)
            ->contains(fn ($x) => $x['label'] === 'Saldo kas tercatat' && $x['value'] === 'Rp 1.200')));
    }

    // ---------- alur persetujuan: Ketua = publikasi ----------
    private function approvalChain(bool $autoPublish): array
    {
        config(['simpem.finance.auto_publish' => $autoPublish]);
        $b = $this->user(['finance.record', 'finance.view']);
        $r = $this->user(['finance.review']);
        $a = $this->user(['finance.approve', 'finance.publish']);

        $date = now()->startOfMonth()->subMonths(2)->addDays(9)->toDateString();
        $this->actingAs($b)->post('/finance/transactions', [
            'type' => 'expense', 'category_id' => FinanceCategory::where('type', 'expense')->value('id'), 'transaction_date' => $date,
            'amount' => 25000, 'description' => 'Konsumsi', 'proof' => UploadedFile::fake()->create('nota.pdf', 10, 'application/pdf'),
        ])->assertSessionHasNoErrors();
        $report = FinanceTransaction::firstOrFail()->report;

        $this->actingAs($b)->post("/finance/reports/{$report->id}/submit")->assertSessionHas('success');
        $this->actingAs($r)->post("/finance/reports/{$report->id}/review", ['decision' => 'forward'])->assertSessionHas('success');
        $this->actingAs($a)->post("/finance/reports/{$report->id}/approve", ['decision' => 'approve'])->assertSessionHas('success');

        return [$report->fresh(), $a];
    }

    public function test_ketua_approval_publishes_the_report_by_default(): void
    {
        [$report, $approver] = $this->approvalChain(true);

        $this->assertSame('published', $report->status);
        $this->assertSame($approver->id, $report->approved_by);
        $this->assertSame($approver->id, $report->published_by);
        $this->assertSame(['submitted', 'reviewed', 'approved', 'published'], FinanceReportEvent::orderBy('id')->pluck('action')->all());

        $this->actingAs($this->user())->get("/finance/reports/{$report->id}")->assertOk();   // anggota biasa langsung dapat melihat
    }

    public function test_publication_can_be_a_separate_step_when_auto_publish_is_off(): void
    {
        [$report, $approver] = $this->approvalChain(false);

        $this->assertSame('approved', $report->status);
        $this->actingAs($this->user())->get("/finance/reports/{$report->id}")->assertForbidden();

        $this->actingAs($approver)->post("/finance/reports/{$report->id}/publish")->assertSessionHas('success');
        $this->assertSame('published', $report->fresh()->status);
    }
}
