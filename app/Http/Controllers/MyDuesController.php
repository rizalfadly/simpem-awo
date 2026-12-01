<?php

namespace App\Http\Controllers;

use App\Models\DueCharge;
use App\Models\DuePayment;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/** "Iuran Saya": hanya tagihan dan pembayaran milik anggota itu sendiri. */
class MyDuesController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $memberId = $request->user()->member_id;
        abort_unless($memberId, 403);

        $charges = DueCharge::with(['billing.type:id,name', 'payments'])
            ->where('member_id', $memberId)->orderByDesc('id')->get();

        $open = $charges->filter(fn (DueCharge $c) => $c->isOpen());
        $overdue = $open->filter(fn (DueCharge $c) => $c->billing->due_date->lt(today()));

        return Inertia::render('Dues/Mine', [
            'charges' => $charges->map(fn (DueCharge $c) => [
                'id' => $c->id, 'label' => $c->billing->label, 'type' => $c->billing->type->name,
                'due_date' => $c->billing->due_date->format('d/m/Y'), 'amount' => $c->amount, 'paid' => $c->paid_amount,
                'outstanding' => $c->outstanding(), 'status' => $c->status, 'status_label' => DueCharge::STATUSES[$c->status] ?? $c->status,
                'overdue' => $c->isOverdue(), 'waived_reason' => $c->waived_reason,
                'payments' => $c->payments->map(fn ($p) => [
                    'id' => $p->id, 'amount' => $p->amount, 'paid_on' => $p->paid_on->format('d/m/Y'), 'method' => DuePayment::METHODS[$p->method] ?? $p->method,
                ])->values(),
            ])->values(),
            'totals' => [
                'outstanding' => (int) $open->sum(fn ($c) => $c->outstanding()),
                'overdue'     => (int) $overdue->sum(fn ($c) => $c->outstanding()),
                'overdue_count' => $overdue->count(),
            ],
        ]);
    }
}
