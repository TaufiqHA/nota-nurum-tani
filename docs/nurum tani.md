# Nurum Tani

# 1️⃣ Scope Sistem (Final)

### Termasuk:

✅ Nota penjualan

✅ Input pestisida manual

✅ Cetak PDF & thermal

✅ Laporan transaksi

✅ Dashboard omzet

✅ Pengaturan toko

### Tidak termasuk:

❌ Multi user

❌ Manajemen stok

❌ Supplier

❌ Gudang

---

# 2️⃣ Arsitektur Sistem

Struktur scalable:

```
UI (Blade + Livewire)
        ↓
Controller
        ↓
Service Layer
        ↓
Model (Eloquent)
        ↓
Database (MySQL)

```

Kenapa ini penting:

- Logic bersih
- Mudah tambah fitur
- Siap API mobile

---

# 3️⃣ Modul Sistem

## ✅ Dashboard

Isi:

- Total transaksi hari ini
- Omzet hari ini
- Total nota bulan ini
- Grafik penjualan mingguan

---

## ✅ Modul Nota (CORE)

### Input Form:

## | Field |

Nama pelanggan (optional)

Tanggal transaksi

Nama pestisida

Bahan aktif (optional)

Satuan (Botol, Sachet, Liter, Kg)

Qty

Harga satuan

Diskon

Pajak

Catatan

---

### Status Nota:

```
draft
paid
cancelled

```

---

## ✅ Riwayat Nota

Fitur:

- Search nomor nota
- Filter tanggal
- Reprint
- Download PDF
- Duplicate nota

---

## ✅ Laporan

Jenis laporan:

- Harian
- Bulanan
- Custom range
- Per produk pestisida

Export:

- PDF
- Excel

---

## ✅ Pengaturan

Setting global:

- Nama toko
- Logo
- Alamat
- Telepon
- Footer nota
- Format nomor nota
- Pajak default
- Format kertas

---

# 4️⃣ Database Final Design

---

## 🧾 invoices

```sql
id
invoice_number
customer_name
invoice_date
subtotal
discount
tax
total
payment_method
status
note
created_at

```

---

## 📦 invoice_items

```sql
id
invoice_id
product_name
active_ingredient
unit
price
qty
subtotal

```

---

## ⚙ settings

```sql
id
shop_name
address
phone
logo
invoice_prefix
tax_percent
paper_size
footer_text

```

---

# 5️⃣ Flow Sistem

---

### 🔁 Buat Nota

```
Dashboard
→BuatNota
→InputPestisida
→TambahItem
→HitungOtomatis
→Simpan
→Cetak

```

---

### 🔁 Cetak

```
PreviewNota
→PilihFormat
→PrintThermal/PDF

```

---

# 6️⃣ UI Structure (Sidebar)

```
🏠 Dashboard
🧾 Buat Nota
📚 Riwayat Nota
📊 Laporan
⚙ Pengaturan

```

Kasir friendly.

---

# 7️⃣ Tech Stack Final

Backend:

✅ Laravel 11

✅ MySQL

✅ Livewire

Frontend:

✅ Blade

✅ Tailwind

Print:

✅ DomPDF

✅ CSS Print Media

---

# 8️⃣ Folder Structure

```
app/
 ├── Livewire/
 │    ├── CreateInvoice.php
 │    ├── InvoiceList.php
 ├── Services/
 │    └── InvoiceService.php
 ├── Models/
 │    ├── Invoice.php
 │    ├── InvoiceItem.php

```

---

# 9️⃣ Business Logic (InvoiceService)

Tanggung jawab:

- Generate nomor nota
- Validasi input
- Hitung subtotal
- Hitung pajak
- Simpan transaksi
- Generate PDF

---

# 🔢 Format Nomor Nota

Default:

```
PEST-2026-00001

```

Logic:

- Auto increment
- Reset tahunan

---

# 🔐 Security Minimum

Walaupun single user:

✅ Login auth

✅ CSRF protection

✅ Backup database

✅ Soft delete invoice

---

# ⚡ Performance

Index DB:

```
invoice_number
invoice_date
status

```

---

# 10️⃣ Future Upgrade Ready

Tanpa rombak sistem:

### Tambah Produk Master

→ tambah table `products`

---

### Tambah Stok

→ tambah:

```
stock_movements

```

---

### Tambah QRIS

→ tambah:

```
payments

```

---

### Tambah Mobile App

→ expose API

---

# 11️⃣ Bonus Professional Feature (Opsional)

🔥 Barcode scan

🔥 Dark mode kasir

🔥 Offline PWA

🔥 Export laporan Excel

🔥 Auto backup PDF

🔥 Shortcut keyboard kasir