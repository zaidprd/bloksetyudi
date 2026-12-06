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
- VM juga menjalankan Hermes Gateway, n8n, dan Caddy. Hasil pengecekan port dan prosedur uji terpisah dicatat di bawah.

### Urutan pekerjaan

- [ ] **Inventaris host.** Catat layanan dan port dengan `docker compose ls`, `docker ps`, dan `ss -lnt`. Periksa RAM, ruang disk, lokasi volume, dan reverse proxy yang dipakai Hermes dan n8n. Jalankan Simetri sebagai proyek Compose tersendiri, misalnya `docker compose -p simetri -f compose.oracle.yaml config --quiet`. Pilih port host yang kosong jika `4321` atau `4322` sudah dipakai. [Dokumentasi jaringan Docker Compose](https://docs.docker.com/compose/how-tos/networking/)
- [ ] **Buat database uji di OCI.** Opsi awal yang akan dievaluasi adalah Oracle Autonomous AI Database Serverless. Konfirmasi region, biaya, akses jaringan dari host aplikasi, dan metode TLS atau mTLS sebelum membuat instance. Buat akun aplikasi dengan izin yang diperlukan dan jalankan migrasi dengan akun terpisah. Simpan konfigurasi koneksi serta wallet jika diperlukan di server, di luar Git. [Dokumentasi koneksi Oracle](https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/connect-introduction.html)
- [ ] **Buat skema dan integrasi Node.** Tambahkan migrasi SQL berversi dan adaptor penyimpanan Oracle dengan `node-oracledb`. Simpan slug unik, judul, deskripsi, penulis, URL dan teks alternatif sampul, HTML artikel, dan waktu terbit, perubahan, serta penarikan. Gunakan bind parameter dan transaksi. Pastikan halaman artikel, daftar, dan sitemap membaca sumber data yang sama dengan editor. Pertahankan mode file untuk pengembangan lokal dan buat konfigurasi produksi gagal saat koneksi Oracle wajib tetapi belum siap.
- [ ] **Migrasikan artikel dan media.** Cadangkan `./data`, inventaris artikel dari `src/published` dan `data/published`, lalu uji impor yang bisa dijalankan ulang. Cocokkan slug, status terbit, dan tautan media sebelum beralih. Untuk tahap pertama, unggahan tetap di volume Simetri; cadangkan juga volume itu agar rollback database tidak memutus gambar.
- [ ] **Siapkan akses admin.** Uji akses admin melalui SSH tunnel dari komputer lain. Situs publik bisa diarahkan lewat reverse proxy yang sudah dipakai server. Jika nanti perlu login admin via web, tambahkan autentikasi dan otorisasi sebelum membuka jalur admin. Oracle menyimpan data aplikasi; akses editor tetap diatur oleh aplikasi atau lapisan akses admin.
- [ ] **Verifikasi sebelum beralih.** Uji deploy staging, restart container, buat/edit/tarik artikel, unggah gambar, cek halaman publik serta sitemap, dan pastikan port publik menolak rute admin. Bandingkan ketersediaan Hermes dan n8n sebelum dan sesudah deploy. Simpan versi image sebelumnya, ekspor data Oracle, dan cadangan media untuk rollback. Saat rollback, hentikan penulisan sementara dan cocokkan perubahan artikel yang terjadi setelah migrasi.

### Melanjutkan dari komputer lain

Di klon baru, jalankan `npm ci` lalu `npm run dev` dari root repo. Buka `http://localhost:4321/` untuk situs dan `http://localhost:4321/admin` untuk editor lokal. Jika repo sudah diklon sebelumnya, jalankan `git pull --ff-only` lebih dulu. Pekerjaan berikutnya adalah inventaris host, lalu memilih dan menyiapkan database uji. Integrasi Hermes atau workflow n8n dapat direncanakan setelah alur admin Oracle teruji.

### Uji deploy Simetri tanpa mengganggu layanan yang ada

Inventaris awal VM pada 5 Desember 2026

| Layanan | Kondisi saat dicek |
| --- | --- |
| Hermes Gateway | `hermes-gateway.service` aktif. Unit backup sedang idle saat dicek. |
| n8n dan Caddy | Container `n8n-n8n-1` dan `n8n-caddy-1` berjalan di proyek Compose `n8n` (`/opt/n8n/compose.yaml`). Caddy memakai port publik `80` dan `443`. |
| Simetri | Port `4321` dan `4322` kosong saat dicek. Image `simetri-simetri:latest` berhasil dibangun pada commit `1612fef`. Container Simetri belum dikonfirmasi berjalan. |

Dari `~/bloksetyudi` di VM, lakukan perintah satu per satu. Ulangi cek port sebelum menyalakan container. Jika port sudah digunakan layanan lain, pilih port host yang kosong untuk Simetri.

```bash
git pull --ff-only
sudo ss -lntp '( sport = :4321 or sport = :4322 )'
sudo docker compose -p simetri -f compose.oracle.yaml config --quiet
sudo docker compose -p simetri -f compose.oracle.yaml build
```

Untuk penyiapan pertama, periksa UID/GID pengguna image. Image Node standar memakai `1000:1000`. Buat direktori data khusus Simetri hanya jika belum ada. Bila direktori sudah ada, periksa kepemilikan dan cadangannya sebelum mengubah izin.

```bash
sudo docker run --rm --entrypoint id simetri-simetri:latest
if [ ! -e ./data ]; then sudo install -d -m 0750 -o 1000 -g 1000 ./data; fi
sudo docker compose -p simetri -f compose.oracle.yaml up -d --no-deps simetri
sudo docker compose -p simetri -f compose.oracle.yaml ps
sudo docker compose -p simetri -f compose.oracle.yaml logs --tail 40 simetri
```

Cek situs, editor, dan batas akses admin dari VM. Harapkan status `200`, `200`, lalu `404`.

```bash
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4321/
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4322/admin
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4321/admin
sudo docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
systemctl --user is-active hermes-gateway.service
```

Buka admin dari komputer operator lewat SSH tunnel ke port `4322`, misalnya dengan `ssh -N -L 14322:127.0.0.1:4322 opc@HOST_ORACLE`. Gunakan konfigurasi SSH operator dan buka `http://127.0.0.1:14322/admin`. Simpan kredensial secara lokal.

Selama uji ini, gunakan nama proyek Compose `simetri` dan pertahankan kedua port di localhost. Biarkan konfigurasi Caddy dan proyek `n8n` seperti saat inventaris. Jika perlu menghentikan uji, jalankan `sudo docker compose -p simetri -f compose.oracle.yaml stop simetri`. Penempatan Oracle Database dan migrasi JSON dikerjakan pada tahap terpisah.

### Login admin dari HP atau komputer lain

Konfigurasi contoh [Caddyfile admin](deploy/Caddyfile.admin.example) membuka
`https://admin.simetribloksetpanel.com/admin` dengan dialog login browser.
Ia melindungi editor dan permintaan terbit, dan hanya menerima permintaan
terbit dari origin admin tersebut. Rute situs publik tetap menuju port
`4321` dan akses lewat SSH tunnel tetap tersedia. Draf editor masih tersimpan
di browser masing-masing, sedangkan artikel yang diterbitkan tersimpan di VM.

1. Pastikan `simetri_proxy` sudah ada dan Caddy terhubung. Agar Simetri
   otomatis bergabung lagi saat container dibuat ulang, gunakan kedua file
   Compose untuk deploy berikutnya. Tidak perlu membuat ulang container yang
   sekarang selama alias `simetri-web` di jaringan itu masih aktif.

   ```bash
   sudo docker compose -p simetri -f compose.oracle.yaml -f compose.oracle.proxy.yaml config --quiet
   ```

   Saat suatu hari container Caddy dibuat ulang, sambungkan kembali
   `n8n-caddy-1` ke `simetri_proxy` atau daftarkan jaringan eksternal itu
   untuk layanan Caddy di konfigurasi Compose n8n pada jadwal pemeliharaan.

2. Di VM, buat hash password dengan perintah interaktif berikut. Simpan
   password di pengelola kata sandi. Masukkan hanya hasil hash ke Caddyfile VM,
   dan jangan commit hash atau password ke repo.

   ```bash
   sudo docker exec -it n8n-caddy-1 caddy hash-password
   ```

3. Cadangkan `/opt/n8n/Caddyfile` dan tambahkan blok contoh admin ke file
   yang sama. Ganti `GANTI_DENGAN_HASH_BCRYPT` dengan hasil hash. Ubah
   `admin` jika ingin memakai nama login lain. Jalankan `caddy validate`
   lalu `caddy reload` di container Caddy seperti pada uji deploy. File
   konfigurasi situs n8n dan Simetri yang sudah aktif tetap disertakan.
4. Tambahkan record `CNAME` bernama `admin` di Hostinger dengan target
   `simetribloksetpanel.com`. Setelah HTTPS aktif, pastikan admin tanpa
   kredensial mendapat `401`, login yang benar membuka editor, dan domain
   publik tetap mengembalikan `404` untuk `/admin`. Coba terbitkan dan tarik
   artikel uji dari admin, lalu cek situs dan n8n.

Panduan login browser ini memakai [HTTP Basic Auth di Caddy](https://caddyserver.com/docs/caddyfile/directives/basic_auth).
Gunakan jendela privat di perangkat bersama, lalu tutup jendela itu saat selesai.

### Status deploy publik 5 Desember 2026

- Situs publik aktif di `https://simetribloksetpanel.com/` dan
  `https://www.simetribloksetpanel.com/`. DNS dikelola di Hostinger.
  Record `A @` mengarah ke VM Oracle. Record `www` dan `admin` memakai
  CNAME ke domain utama.
- Editor aktif di `https://admin.simetribloksetpanel.com/admin`. Username
  produksi adalah `admin`. Login dari browser sudah berhasil. HTTPS tanpa
  login mengembalikan `401` di subdomain admin, sementara `/admin` di situs
  publik mengembalikan `404`. Untuk akses harian, buka editor langsung dari
  browser HP atau komputer. Simpan password di pengelola kata sandi.
- Caddy di VM memakai port `4321` untuk situs dan `4322` untuk editor.
  Container Caddy dan Simetri terhubung ke `simetri_proxy`, dengan alias
  `simetri-web` untuk Simetri. n8n masih merespons `200` sesudah reload
  Caddy. Simpan konfigurasi produksi dan hash hanya di VM.
- Koneksi jaringan pada deployment aktif dipasang langsung ke container.
  Jalankan deploy Simetri berikutnya dengan
  `-f compose.oracle.yaml -f compose.oracle.proxy.yaml` supaya alias
  tetap terpasang saat Simetri dibuat ulang. Jika Caddy dibuat ulang,
  sambungkan kembali ke `simetri_proxy` dan cek situs, admin, serta n8n.
- Artikel yang diterbitkan tersimpan di volume VM `./data:/data`.
  Penerbitan tidak membuat commit Git. Draf masih tersimpan di browser.
  Oracle Database, draf lintas perangkat, dan penjadwalan lewat n8n belum
  dikerjakan. Akses admin browser sudah selesai, sehingga pekerjaan itu
  bisa dilanjutkan nanti.

### Deploy otomatis saat push ke main

Setelah dipasang sekali, timer di VM mengecek cabang `main` sekitar setiap
lima menit. Skrip membangun image yang ditandai dengan commit, mengganti hanya
layanan Simetri, lalu mengecek situs publik, sitemap, dan akses admin. Jika
pemeriksaan gagal dan rollback berhasil, percobaan commit itu ditunda sampai
ada commit baru. Proyek Compose n8n, Caddy, dan Hermes tetap dikelola terpisah.
Artikel yang diterbitkan dari editor langsung tersedia di situs dan sitemap
lewat volume data VM, sehingga publikasi artikel tidak memerlukan build.

Di VM yang sudah menjalankan Simetri, jalankan perintah berikut dari
`~/bloksetyudi`. Salin unit dari checkout dan aktifkan timer sistem:

```bash
cd ~/bloksetyudi && git pull --ff-only
sudo install -m 0644 deploy/simetri-auto-deploy.service deploy/simetri-auto-deploy.timer /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now simetri-auto-deploy.timer
```

Untuk menjalankan uji deploy segera dan melihat hasilnya:

```bash
sudo systemctl start simetri-auto-deploy.service
sudo journalctl -u simetri-auto-deploy.service -n 60 --no-pager
systemctl list-timers simetri-auto-deploy.timer
```

Jika perlu menjeda deploy otomatis, gunakan
`sudo systemctl disable --now simetri-auto-deploy.timer`. Ini menghentikan
jadwal tanpa menghentikan situs. URL admin yang dilindungi dan jaringan
`simetri_proxy` harus sudah berfungsi sebelum timer diaktifkan.

### Standar editorial artikel Simetri

- Gunakan [Apa Itu Panel BlokSeT?](https://simetribloksetpanel.com/apa-itu-panel-blokset) sebagai rujukan utama untuk topik BlokSeT. Tautkan ke beranda, halaman produk, dan artikel terkait saat tujuan tautannya membantu pembaca. Pakai teks tautan yang menjelaskan tujuan.
- Tentukan satu pertanyaan utama per artikel. Cek daftar artikel yang sudah ada sebelum menyusun draf. Jika dua topik menjawab pertanyaan pembaca yang sama, perbarui atau gabungkan ke satu artikel.
- Tulis ulang dari fakta yang diperiksa dan contoh yang dibuat untuk pembaca Simetri. Hindari menyalin paragraf, susunan artikel, atau ilustrasi dari referensi. Gunakan dokumentasi resmi Schneider Electric untuk klaim produk dan Wikipedia untuk pengantar istilah bila relevan. Jangan menautkan website pesaing atau website kantor di isi artikel.
- Gunakan satu gagasan per paragraf. Target sekitar 1.500 kata berlaku untuk panduan yang memang membutuhkan penjelasan mendalam. Foto kabinet asli digunakan untuk identifikasi produk. Beri keterangan pada ilustrasi buatan dan jangan sajikan ilustrasi sebagai bukti spesifikasi.
- Gunakan layout artikel Tipe D. Thumbnail memakai frame Simetri, judul singkat dan foto. Tambahkan foto atau ilustrasi isi dengan keterangan, dan gunakan tabel serta kotak sorotan jika memudahkan pembaca mengambil keputusan. Pakai Pratinjau di admin untuk mengecek tampilan sebelum menjadwalkan.
