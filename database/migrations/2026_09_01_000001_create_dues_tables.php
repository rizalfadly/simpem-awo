<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Jenis iuran: bulanan, per pertemuan, atau iuran kegiatan.
        Schema::create('due_types', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();
            $table->string('kind', 20);                                        // monthly | per_meeting | activity
            $table->unsignedBigInteger('default_amount')->default(0);          // rupiah bulat
            $table->foreignId('finance_category_id')->constrained('finance_categories');   // kategori kas masuk saat dibayar
            $table->string('description', 500)->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // Anggota yang dibebaskan dari satu jenis iuran (mis. pelajar), berlaku untuk tagihan berikutnya.
        Schema::create('due_exemptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('due_type_id')->constrained()->cascadeOnDelete();
            $table->foreignId('member_id')->constrained()->cascadeOnDelete();
            $table->string('reason', 255);
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['due_type_id', 'member_id']);
        });

        // Satu penerbitan tagihan: "Iuran Mei 2026", "Rapat 12 Jan", "Iuran Bakti Sosial".
        Schema::create('due_billings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('due_type_id')->constrained();
            $table->string('label', 150);
            $table->date('period_month')->nullable();                          // hanya iuran bulanan (tanggal 1 bulan tsb)
            $table->date('occasion_date')->nullable();
            $table->foreignId('activity_id')->nullable()->constrained()->nullOnDelete();
            $table->unsignedBigInteger('amount');
            $table->date('due_date');
            $table->string('audience', 10)->default('all');                    // all | selected
            $table->string('notes', 500)->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['due_type_id', 'period_month']);                   // satu tagihan per bulan per jenis (NULL boleh berulang)
            $table->index('due_date');
        });

        Schema::create('due_charges', function (Blueprint $table) {
            $table->id();
            $table->foreignId('billing_id')->constrained('due_billings')->cascadeOnDelete();
            $table->foreignId('member_id')->constrained();
            $table->unsignedBigInteger('amount');
            $table->unsignedBigInteger('paid_amount')->default(0);
            $table->string('status', 20)->default('unpaid');                   // unpaid | partial | paid | waived
            $table->string('waived_reason', 255)->nullable();
            $table->foreignId('waived_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();

            $table->unique(['billing_id', 'member_id']);
            $table->index(['member_id', 'status']);
            $table->index('status');
        });

        // Setiap pembayaran = satu transaksi kas masuk di buku kas.
        Schema::create('due_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('charge_id')->constrained('due_charges');
            $table->unsignedBigInteger('amount');
            $table->date('paid_on');
            $table->string('method', 20)->default('cash');                     // cash | transfer | other
            $table->string('note', 255)->nullable();
            $table->foreignId('finance_transaction_id')->nullable()->constrained('finance_transactions');
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('due_payments');
        Schema::dropIfExists('due_charges');
        Schema::dropIfExists('due_billings');
        Schema::dropIfExists('due_exemptions');
        Schema::dropIfExists('due_types');
    }
};
