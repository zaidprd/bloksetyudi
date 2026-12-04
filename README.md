# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Rencana deploy Simetri di Oracle Cloud

### Status 5 Desember 2026

- Situs dan editor artikel berjalan lokal. Build dan alur terbit, edit, dan tarik artikel sudah diuji di Chrome.
- `compose.oracle.yaml` menyiapkan satu layanan Simetri. Port situs `4321` dan editor `4322` terikat ke localhost di host. Artikel dan unggahan produksi saat ini disimpan di volume `./data:/data`.
- Oracle Database belum dibuat. Aplikasi masih memakai JSON, dan belum ada skema SQL, driver Oracle, atau login admin berbasis akun.
- Server yang akan dipakai juga menjalankan Hermes Agent dan n8n. Port, jaringan, proxy, dan kapasitas host belum diperiksa.

### Urutan pekerjaan

- [ ] **Inventaris host.** Catat layanan dan port dengan `docker compose ls`, `docker ps`, dan `ss -lnt`. Periksa RAM, ruang disk, lokasi volume, dan reverse proxy yang dipakai Hermes dan n8n. Jalankan Simetri sebagai proyek Compose tersendiri, misalnya `docker compose -p simetri -f compose.oracle.yaml config --quiet`. Pilih port host yang kosong jika `4321` atau `4322` sudah dipakai. [Dokumentasi jaringan Docker Compose](https://docs.docker.com/compose/how-tos/networking/)
- [ ] **Buat database uji di OCI.** Opsi awal yang akan dievaluasi adalah Oracle Autonomous AI Database Serverless. Konfirmasi region, biaya, akses jaringan dari host aplikasi, dan metode TLS atau mTLS sebelum membuat instance. Buat akun aplikasi dengan izin yang diperlukan dan jalankan migrasi dengan akun terpisah. Simpan konfigurasi koneksi serta wallet jika diperlukan di server, di luar Git. [Dokumentasi koneksi Oracle](https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/connect-introduction.html)
- [ ] **Buat skema dan integrasi Node.** Tambahkan migrasi SQL berversi dan adaptor penyimpanan Oracle dengan `node-oracledb`. Simpan slug unik, judul, deskripsi, penulis, URL dan teks alternatif sampul, HTML artikel, dan waktu terbit, perubahan, serta penarikan. Gunakan bind parameter dan transaksi. Pastikan halaman artikel, daftar, dan sitemap membaca sumber data yang sama dengan editor. Pertahankan mode file untuk pengembangan lokal dan buat konfigurasi produksi gagal saat koneksi Oracle wajib tetapi belum siap.
- [ ] **Migrasikan artikel dan media.** Cadangkan `./data`, inventaris artikel dari `src/published` dan `data/published`, lalu uji impor yang bisa dijalankan ulang. Cocokkan slug, status terbit, dan tautan media sebelum beralih. Untuk tahap pertama, unggahan tetap di volume Simetri; cadangkan juga volume itu agar rollback database tidak memutus gambar.
- [ ] **Siapkan akses admin.** Uji akses admin melalui SSH tunnel dari komputer lain. Situs publik bisa diarahkan lewat reverse proxy yang sudah dipakai server. Jika nanti perlu login admin via web, tambahkan autentikasi dan otorisasi sebelum membuka jalur admin. Oracle menyimpan data aplikasi; akses editor tetap diatur oleh aplikasi atau lapisan akses admin.
- [ ] **Verifikasi sebelum beralih.** Uji deploy staging, restart container, buat/edit/tarik artikel, unggah gambar, cek halaman publik serta sitemap, dan pastikan port publik menolak rute admin. Bandingkan ketersediaan Hermes dan n8n sebelum dan sesudah deploy. Simpan versi image sebelumnya, ekspor data Oracle, dan cadangan media untuk rollback. Saat rollback, hentikan penulisan sementara dan cocokkan perubahan artikel yang terjadi setelah migrasi.

### Melanjutkan dari komputer lain

Di klon baru, jalankan `npm ci` lalu `npm run dev` dari root repo. Buka `http://localhost:4321/` untuk situs dan `http://localhost:4321/admin` untuk editor lokal. Jika repo sudah diklon sebelumnya, jalankan `git pull --ff-only` lebih dulu. Pekerjaan berikutnya adalah inventaris host, lalu memilih dan menyiapkan database uji. Integrasi Hermes atau workflow n8n dapat direncanakan setelah alur admin Oracle teruji.
