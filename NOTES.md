# NOTES.md — Claude Code Project Setup

## 1. Isi CLAUDE.md dan alasan pemilihannya

Saya mempertahankan empat bagian utama:

- **Description:** Menjelaskan bahwa proyek ini merupakan Express API dengan penyimpanan data pengguna sementara.
- **Commands:** Memuat `npm run dev`, `npm test`, dan `npm run lint` karena ketiganya digunakan untuk menjalankan, menguji, dan memeriksa kode proyek.
- **Conventions:** Mempertahankan aturan penggunaan CommonJS (`require` dan `module.exports`) agar Claude tidak mencampurnya dengan ES Modules.
- **Architecture:** Menjelaskan bahwa `server.js` memulai aplikasi, `routes/` menangani permintaan API, dan `db/store.js` mengelola data.

Saya memilih mempertahankan aturan pemisahan router dan akses data karena aturan tersebut membantu Claude menjaga struktur proyek.

## 2. Informasi yang tidak dimasukkan

Saya memutuskan menghapus penjelasan tentang CI (`.github/workflows/ci.yml`) karena informasi tersebut sudah tersedia dalam file workflow dan tidak perlu diulang dalam `CLAUDE.md`.

Saya tetap mempertahankan perintah pengujian satu file, yaitu `node --test tests/users.test.js`, karena berbeda dari `npm test` yang menjalankan seluruh pengujian.

Saya tidak memasukkan informasi rahasia, dokumentasi panjang, atau catatan pekerjaan sementara.

## 3. Aturan Permissions

Saya memilih aturan berikut:

- **Allow — `Bash(npm test:*)`:** Mengizinkan Claude menjalankan pengujian.
- **Deny — `Read(./.env)`:** Mencegah Claude membaca file yang berpotensi berisi informasi rahasia.
- **Deny — `Bash(git push --force:*)`:** Mencegah Claude melakukan force push yang dapat menimpa riwayat Git.
- **Ask — `Bash(git push:*)`:** Meminta persetujuan sebelum mengirim perubahan ke GitHub.

Tanpa aturan deny, Claude berisiko mengakses informasi sensitif atau menjalankan perintah Git yang merusak riwayat pekerjaan. Aturan ini merupakan pembatasan pada izin alat Claude Code, bukan perlindungan mutlak terhadap semua cara mengakses file.

## 4. Hasil Verifikasi

- `/memory`: Berhasil menampilkan `./CLAUDE.md` sebagai Project instructions.
- `/permissions`: Aturan allow, deny, dan ask tampil sesuai konfigurasi di `.claude/settings.json`.
- Pertanyaan cara menjalankan pengujian: Claude menjawab bahwa `npm test` adalah perintah untuk menjalankan seluruh pengujian, berdasarkan `CLAUDE.md`.
