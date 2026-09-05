# Agent Workflow & Development Guidelines

Setiap tugas pengembangan atau interaksi dalam proyek ini wajib mematuhi 3 tahapan alur kerja berikut:

---

## 1. Plan First (Wajib Buat Rencana Terlebih Dahulu)
- **Sebelum melakukan perubahan kode atau eksekusi perubahan apa pun**, agent wajib membuat rencana implementasi yang jelas dan terstruktur (`implementation_plan.md`).
- Rencana implementasi harus mencakup:
  - Analisis kebutuhan dan daftar file/komponen yang terdampak.
  - Rincian perubahan yang diusulkan (struktur logika, UI/UX, alur data, komponen baru/edit).
  - Rencana verifikasi dan skenario pengujian.
- **Wajib menunggu persetujuan (approval) dari pengguna** sebelum melanjutkan ke tahap pengeditan kode.

---

## 2. Auto Edit Mode (Setelah Plan Disetujui)
- Segera setelah pengguna memberikan konfirmasi/persetujuan atas planning:
  - Masuk ke mode edit otomatis dan eksekusi semua perubahan kode yang sudah direncanakan secara menyeluruh dan tepat.
  - Pertahankan kualitas kode, konsistensi gaya penulisan, dan kebersihan struktur proyek (React 19 + Vite).

---

## 3. Testing & Verifikasi (Setelah Selesai Implementasi)
- Setelah seluruh perubahan kode selesai diimplementasikan:
  - Jalankan proses verifikasi dan validasi (misal: linting `npm run lint`, pengecekan build `npm run build`, atau testing fungsionalitas terkait).
  - Pastikan tidak ada runtime error, syntax error, atau regresi fitur.
  - Rangkum dan laporkan hasil pengujian beserta perubahan yang telah selesai dilakukan kepada pengguna (misal melalui `walkthrough.md` atau ringkasan hasil verifikasi).
