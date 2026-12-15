# Pemeriksaan 100 artikel Simetri

ID mengikuti nomor backlog di [peta topik](peta-100-topik.md). Hitung satu artikel per maksud pencarian dan slug unik saat seluruh pemeriksaan selesai. Persetujuan editorial, jadwal, dan publikasi dicatat terpisah. Status terbit dari aplikasi tidak otomatis menjadi bukti lolos pemeriksaan proyek ini.

## Ringkasan progres

| Status | Jumlah topik pada peta | Dasar hitung |
| --- | ---: | --- |
| Lolos pemeriksaan editorial | 70 | ID 2–8, 10, 15, 16, 19–21, 25–29, 32–35, 37–40, 43–49, 51–54, 56–58, 60–67 dan 69–90. Draf sumber tersimpan di repositori. Produksi mengonfirmasi 70 jadwal baru, termasuk revisi Checklist FAT. |
| Draf yang masih menunggu pemeriksaan editorial | 0 | Penulisan batch berikut belum dimulai |
| Naskah terdahulu perlu audit ulang | 1 | ID 1, sudah ditandai disetujui di kode aplikasi |
| Tertahan | 21 | Sembilan naskah yang ditahan aplikasi dan dua belas topik yang masih membutuhkan bukti primer |
| Belum diperiksa | 8 | Sisa backlog |
| Total topik peta | 100 | ID unik |

Panduan utama dan artikel umum di luar peta dapat menjadi tujuan tautan. Hitungan di atas melacak artikel dari peta. Jika dua topik harus digabung, catat slug yang dipertahankan dan beri status gabung pada ID lainnya. Tambahkan kandidat pengganti yang punya maksud pencarian berbeda agar target akhirnya tetap 100 artikel unik yang lolos.

## Batch tender disimpan sebagai Markdown

Hitungan memakai kata pada paragraf isi. Metadata, judul bagian, isi tabel dan keterangan visual dikeluarkan. Semua naskah memiliki metadata SEO, satu foto sampul, satu foto pendukung dengan alt dan keterangan, tabel keputusan, contoh hipotetis, panduan utama, beranda, dan artikel publik terkait. Naskah berada di direktori editorial yang tidak dibaca oleh pemuat artikel.

| ID | Draf | Kata paragraf | Keputusan utama pembaca |
| ---: | --- | ---: | --- |
| 2 | [Membandingkan dua penawaran](draf/membandingkan-penawaran-blokset.md) | 1.566 | Memilih dasar perbandingan dan menutup perbedaan penawaran |
| 3 | [Spesifikasi tender yang bisa diverifikasi](draf/spesifikasi-tender-blokset.md) | 1.583 | Menetapkan bukti dan kriteria penerimaan setiap klausul |
| 4 | [Membaca BOQ panel](draf/membaca-boq-panel-blokset.md) | 1.575 | Menyelesaikan selisih tag, satuan dan kuantitas pada satu paket |
| 5 | [Biaya dan batas lingkup](draf/biaya-panel-blokset-lingkup.md) | 1.572 | Menentukan biaya sampai titik serah yang dibiayai proyek |
| 6 | [Pertanyaan teknis sebelum PO](draf/pertanyaan-teknis-sebelum-po-panel.md) | 1.550 | Menentukan kesiapan PO dan kondisi pelepasan pekerjaan |

Tujuh puluh naskah membahas alur peninjauan dokumen. Angka biaya, tag panel dan contoh kegiatan merupakan simulasi yang ditandai pada teks. Rujukan pabrikan di bawah telah dicocokkan dengan PDF yang diunggah. Tiap artikel dihitung sekali. Status di front matter tetap draf dan menunggu tinjauan pengguna sebelum langkah penjadwalan atau publikasi.

### Pemeriksaan format

Tujuh puluh halaman uji di Chromium pada lebar 390 piksel memuat foto sampul dan pendukung dengan alt, menempatkan tabel di area gulir, dan menjaga lebar halaman tanpa luapan horizontal. Halaman uji lokal memakai Markdown yang dirender dan CSS frame Simetri. Tampilan setelah impor ke editor masih perlu ditinjau. Tujuan tautan publik di aplikasi lokal dan kelima berkas foto merespons HTTP 200.

### Pemeriksaan sumber dan foto

| Bukti yang diperiksa | Hal yang didukung | Model, kondisi dan satuan |
| --- | --- | --- |
| [Panduan utama BlokSeT](https://simetribloksetpanel.com/apa-itu-panel-blokset), sumbernya [halaman panduan di repositori](../src/pages/apa-itu-panel-blokset.astro) | Istilah dan konteks keluarga BlokSeT. Rute lokal merespons HTTP 200. | Konteks produk umum. Tiada nilai teknis yang diambil untuk batch ini. |
| [Katalog panel Tipe D](https://simetribloksetpanel.com/panel-blokset-tipe-d), sumbernya [halaman Tipe D di repositori](../src/pages/panel-blokset-tipe-d.astro) dan [foto BlokSeT](../public/img/blokset-d-simetri.webp) | Penamaan foto kabinet BlokSeT tipe D dan tampilan fisik kabinet terbuka. File dan rute lokal terverifikasi. | BlokSeT tipe D, kabinet terbuka. Foto tanpa pembuktian rating, ukuran atau opsi konfigurasi. |
| [Katalog Simetri](https://simetribloksetpanel.com/), sumbernya [halaman beranda di repositori](../src/pages/index.astro) dan [foto LVMDP Simetri](../public/img/Panel-LVMDP-Simetri.webp) | Foto kabinet LVMDP yang sudah ada di repositori. Deret kabinet dan indikator terlihat saat ditinjau. | Foto katalog, pintu tertutup. Identitas proyek, rating dan kuantitas kontrak tidak ditarik dari gambar. |
| [Panduan panel listrik Simetri](https://simetribloksetpanel.com/panel-listrik), sumbernya [artikel panel listrik](../src/published/panel-listrik.json) | Pembedaan konteks distribusi dan kendali. Rute lokal merespons HTTP 200. | Istilah kategori produk. Tiada nilai teknis yang dikutip. |
| Schneider Electric, *BlokSeT Lean*, 998-22875352, ©2023, hlm. 6 | Arsitektur modular dan unit pengiriman satu atau beberapa kolom. ID 4 dan 16. | BlokSeT Lean. Opsi pengiriman katalog. Tiada rating yang dikutip. |
| Schneider Electric, *BlokSeT Lean*, 998-22875352, ©2023, hlm. 12 | Contoh pengelompokan dokumen dan alur serah switchboard serta commissioning. ID 2, 5, 6, 8 dan 10. | Contoh alur dokumentasi Lean. Lingkup kontrak dan keluaran proyek perlu disepakati. |
| Schneider Electric, *BlokSeT Lean*, 998-22875352, ©2023, hlm. 16 | Kategori listrik dan mekanis, serta identitas busbar utama dan busbar distribusi. ID 3 dan 7. | Tabel spesifikasi Lean. Tiada nilai atau satuan rating yang dikutip pada artikel ini. |
| Schneider Electric, *BlokSeT Thermal Monitoring*, 998-21051476, ©2020, hlm. 4 PDF | Menjelaskan lingkup keluarga BlokSeT untuk distribusi tegangan rendah dan kendali motor. ID 15. | Uraian keluarga BlokSeT. Jumlah kolom MCC dan penempatan unit mengikuti gambar proyek. |

Foto di atas memakai berkas yang telah ada di katalog Simetri. Foto tidak dihasilkan ulang. Identitas fotografer dan proyek tidak tersedia pada berkas yang diperiksa. Sampul menggunakan metadata `cover`, `coverAlt` dan `coverCaption` untuk peninjauan melalui frame Simetri. Impor Markdown admin membaca judul, deskripsi, dan slug. Saat mengimpor untuk ditinjau, cocokkan sampul dan alt dengan metadata tersebut karena impor sampul tidak otomatis.

### Tautan yang menunggu URL publik

- ID 2 → ID 4 untuk menemukan dasar kuantitas sebelum membandingkan penawaran.
- ID 3 → ID 6 untuk menerapkan klausul bukti pada keputusan PO.
- ID 4 → ID 3 untuk mengatasi ketidakjelasan dasar dokumen tender.
- ID 5 → ID 2 untuk memakai anggaran lingkup saat harga pemasok sudah tersedia.
- ID 6 → ID 2 untuk memastikan hasil klarifikasi tertuang di penawaran final.
- ID 7 → ID 3 untuk menelusuri klausul asal deviasi dan ID 6 untuk memeriksa keputusan sebelum PO.
- ID 8 → ID 7 untuk membawa deviasi bersyarat ke register submittal.
- ID 10 → ID 5 untuk menyelaraskan pembagian paket kontrak dengan anggaran hingga titik serah.
- ID 2–6 → ID 1 bila checklist penawaran kembali tersedia. Rute checklist mengembalikan HTTP 404 pada pemeriksaan lokal.

## Inventaris naskah terdahulu

Sumber status aplikasi adalah [antrean editorial](../src/data/editorial-articles.mjs). Naskah lama perlu dicek kembali terhadap minimal 1.500 kata isi, bukti teknis, aset dan tautan sebelum memenuhi hitungan proyek. Jangan membuat draf baru untuk ID yang sudah memiliki naskah tanpa memeriksa maksud dan materi yang ada.

| ID | Slug terdahulu | Status untuk proyek 100 artikel |
| ---: | --- | --- |
| 1 | checklist-penawaran-panel-blokset | Perlu audit ulang. Disetujui di antrean aplikasi, rute lokal 404, 1.257 kata paragraf pada pemeriksaan ini. |
| 11 | blokset-mf-vs-mw-mcc | Tertahan sebelumnya. Periksa dokumen resmi tipe serta foto yang cocok. |
| 17 | akses-depan-belakang-panel-blokset | Tertahan sebelumnya. Perlu gambar resmi antarmuka dan konfigurasi akses yang dibahas. |
| 24 | sld-ga-wiring-diagram-panel | Tertahan sebelumnya. Perlu bahan contoh gambar yang boleh dipakai dan pengembangan isi. |
| 31 | icw-panel-icu-pemutus | Tertahan sebelumnya. Perlu bukti dengan kondisi, durasi dan satuan untuk objek yang tepat. |
| 36 | selektivitas-cascading-pemutus-panel | Tertahan sebelumnya. Perlu tabel koordinasi resmi untuk model serta kondisi yang dicontohkan. |
| 41 | form-3b-vs-4b-panel-blokset | Tertahan sebelumnya. Perlu dokumen atau foto yang menunjukkan pemisahan yang diklaim. |
| 42 | verifikasi-desain-rutin-iec-61439 | Tertahan sebelumnya. Perlu sumber primer dan contoh dokumen yang dapat diperiksa. |
| 65 | harmonisa-kapasitor-bank-panel | Tertahan sebelumnya. Perlu rujukan resmi dan konteks contoh yang dapat dibuktikan. |
| 81 | checklist-fat-panel-blokset | Versi lama pernah ditahan. Draf pengganti lolos dan dijadwalkan dalam deploy lanjutan. |

## Batch tender lanjutan

| ID | Topik | Keputusan penyaringan |
| ---: | --- | --- |
| 7 | [Daftar deviasi teknis penawaran panel](draf/daftar-deviasi-teknis-panel.md) | Lolos pemeriksaan, 1.562 kata paragraf. Fokus pada pencatatan pengecualian, dampak, persetujuan dan penutupan. |
| 8 | [Dokumen submittal panel BlokSeT](draf/dokumen-submittal-panel-blokset.md) | Lolos pemeriksaan, 1.549 kata paragraf. Fokus pada register setelah PO, putaran komentar dan syarat pelepasan fabrikasi. |
| 9 | Panel maker Indonesia dan bukti kemampuan perakitan | Tertahan. Perlu bukti primer yang masih berlaku untuk kemampuan, lingkup otorisasi atau status kerja sama yang diklaim. Foto generik tidak membuktikan status. |
| 10 | [Memisahkan biaya panel, instalasi, dan commissioning](draf/biaya-panel-instalasi-commissioning.md) | Lolos pemeriksaan, 1.573 kata paragraf. Fokus pada pembagian paket kontrak, keluaran dan bukti penagihan. ID 5 membahas penganggaran sampai titik serah. |
| 12 | Kapan opsi Ms perlu dibahas | Tertahan. Perlu dokumen Schneider yang mencakup tipe Ms serta foto atau gambar resmi yang cocok dengan keputusan yang akan ditulis. |

## Batch konfigurasi

| ID | Topik | Hasil |
| ---: | --- | --- |
| 13 | Pemetaan fungsi D, Dc, Mf, Mw dan Ms di tender | Tertahan. Perlu cakupan tipe dan fungsi yang dapat diperiksa pada dokumen pabrikan. Periksa juga tumpang tindih dengan panduan utama sebelum ada slug baru. |
| 14 | Konfigurasi fixed vs withdrawable di lapangan | Tertahan. Perlu petunjuk atau gambar resmi tentang posisi kerja dan kondisi akses konfigurasi yang dibahas. Periksa tumpang tindih dengan ID 11. |
| 15 | [Penataan kolom MCC](draf/penataan-kolom-mcc-blokset.md) | Lolos pemeriksaan, 1.569 kata paragraf. Membandingkan penempatan daftar motor, denah ruang, rute pengiriman, dan tahapan. |
| 16 | [Ruang cadangan dan ekspansi BlokSeT](draf/ruang-cadangan-ekspansi-blokset.md) | Lolos pemeriksaan, 1.557 kata paragraf. Menentukan ruang yang dijaga, bentuk persiapan yang dibeli, dan bukti saat serah terima. |
| 18 | Koneksi panel ke busway atau kabel | Tertahan. Perlu gambar antarmuka resmi dan dokumen kondisi penerapan. Foto yang ada belum menunjukkan kedua jenis sambungan yang perlu dibandingkan. |

Foto MCC diperiksa terhadap [katalog BlokSeT Simetri](../src/pages/panel-blokset.astro) dan [pemetaan tipe ke aset](../src/data/catalog.ts). [Foto Mf](../public/img/blokset-mf.webp) menunjukkan bagian depan kabinet dan [foto Mw](../public/img/blokset-mw.webp) menunjukkan bagian depan terbuka. Identitas aset dan respons HTTP 200 diperiksa. Kapasitas, konfigurasi rakitan tertentu, jumlah kolom proyek, dan kondisi operasi tetap bergantung pada dokumen proyek atau rujukan pabrikan. Draf ID 16 memakai foto Tipe D dan LVMDP yang sudah diperiksa sebagai konteks bentuk kabinet. Kedua draf baru lulus pemeriksaan metadata, tautan, gambar, tabel, dan tampilan uji 390 piksel. Sumber Schneider diperiksa melalui dua PDF yang diunggah. Tautan katalog [Schneider Electric Indonesia](https://www.se.com/id/id/product-range/820-blokset/#overview) tidak dipakai sebagai pengganti pembacaan PDF.

Rencana tautan publik adalah ID 15 ke ID 16 saat pembaca perlu melindungi ruang cadangan, serta ID 16 ke ID 8 untuk memasukkan bukti persiapan ke register submittal. Tautan ditambahkan setelah URL tujuan aktif.

Batch berikutnya mulai dari ID 19, 20, 21, 22 dan 23. Untuk ID 19, brosur Lean 998-22875352 hlm. 6 dan 14 memberi bukti ilustrasi tentang fishplate antarkolom pada Lean. Batasi pembahasan ke konfigurasi yang ditunjukkan dan gunakan panduan instalasi untuk rincian yang bergantung pada prosedur. Untuk ID 20, brosur yang sama hlm. 6 dan 14 mendukung pembahasan unit pengiriman satu atau beberapa kolom. Periksa apakah ID 22 serta 23 melayani keputusan yang berbeda. ID 24 sudah ada pada inventaris naskah tertahan. Pertahankan seluruh catatan ketika tugas kembali aktif.

## Batch logistik dan dokumen distribusi

| ID | Topik | Hasil |
| ---: | --- | --- |
| 19 | [Dokumen sambungan antarkolom Lean](draf/sambungan-antarkolom-blokset-lean.md) | Lolos pemeriksaan, 1.515 kata paragraf. Mendokumentasikan titik sambung Lean dan bukti penerimaan. Brosur 998-22875352 hlm. 6 dan 14 mendukung uraian fishplate dan kemungkinan akses depan pada desain yang diperlihatkan. |
| 20 | [Pengiriman panel BlokSeT per seksi](draf/pengiriman-panel-blokset-per-seksi.md) | Lolos pemeriksaan, 1.512 kata paragraf. Brosur Schneider Electric *BlokSeT Lean* (998-22875352, hlm. 6 dan 14) memuat opsi unit pengiriman satu atau beberapa kolom untuk Lean. Data ukuran dan berat spesifik mengikuti dokumen proyek. |
| 21 | [Mencocokkan SLD dan daftar feeder](draf/mencocokkan-sld-daftar-feeder.md) | Lolos pemeriksaan, 1.527 kata paragraf. Brosur *BlokSeT Lean* (998-22875352, hlm. 12) menempatkan SLD dalam contoh dokumen desain dan switchboard. Rekonsiliasi memakai revisi, tag dan rujukan yang diberikan proyek. |
| 22 | Membaca incoming, outgoing dan bus coupler | Tertahan. Tabel Lean hlm. 16 mencantumkan incomer dan feeder. Perlu diagram resmi yang juga memperlihatkan posisi bus coupler untuk mendukung identifikasi ketiganya. |
| 23 | Normal open dan normal closed pada bus coupler | Tertahan. Perlu diagram dan uraian kondisi operasi yang menunjukkan status normal, sumber yang tersedia dan batas penerapan pada contoh. |

Halaman [produk Schneider Electric Indonesia](https://www.se.com/id/id/product-range/820-blokset/) kembali dapat diakses dengan HTTP 200 dan mencantumkan brosur Lean. PDF [Lean](https://download.se.com/files?p_Doc_Ref=BlokSeT_Lean_brochure) dan [Thermal Monitoring](https://download.schneider-electric.com/files?p_Doc_Ref=998-21051476&p_enDocType=Brochure) dari Schneider masing-masing memiliki SHA-256 yang sama dengan unggahan pengguna, dengan 20 dan 4 halaman. ID 20 memakai foto katalog LVMDP dan Tipe D sebagai konteks, disertai keterangan bahwa batas seksi terkonfirmasi pada gambar proyek. Tautan lokal, foto, tabel dan tampilan 390 piksel lolos uji. Saat artikel sudah publik, hubungkan ID 20 ke ID 15 untuk koordinasi rute dan ke ID 19 jika panduan sambungan sudah tersedia.

ID 21 memakai foto katalog Tipe D dan LVMDP untuk konteks. Tautan, aset, metadata, tabel dan tampilan uji pada lebar 390 piksel lolos. Setelah URL tujuan aktif, tautkan ID 21 ke ID 8 untuk register submittal dan ID 4 untuk rekonsiliasi BOQ. ID 19 memakai foto konstruksi BlokSeT dan foto Tipe D sebagai konteks, dengan pemisahan antara foto katalog dan bukti konfigurasi Lean dari brosur. Tautan, aset, metadata, tabel dan tampilan 390 piksel lolos pemeriksaan. Tautkan ke ID 20 untuk pembagian seksi setelah URL-nya aktif. Batch berikutnya mulai dari ID 25–29. ID 24 sudah tercatat pada inventaris naskah tertahan. ID 25 menilai dampak perubahan revisi SLD terhadap pekerjaan yang dihargai; ID 21 memeriksa kecocokan tag pada satu paket dokumen.

## Batch revisi dan perencanaan distribusi

| ID | Topik | Hasil |
| ---: | --- | --- |
| 25 | [Meninjau revisi SLD sebelum penawaran](draf/meninjau-revisi-sld-sebelum-penawaran.md) | Lolos pemeriksaan, 1.509 kata paragraf. Brosur Lean 998-22875352, hlm. 12, mendukung konteks SLD sebagai dokumen desain dan switchboard. Draf menelusuri perubahan revisi terhadap harga dan lingkup. |
| 26 | [Jadwal feeder cadangan panel](draf/jadwal-feeder-cadangan-panel.md) | Lolos pemeriksaan, 1.502 kata paragraf. Brosur Lean 998-22875352, hlm. 12, mendukung identifikasi sumber berupa SLD, gambar CAD, dan daftar material. Jadwal per posisi memakai data dan persetujuan proyek. |
| 27 | [Contoh alur distribusi gedung bertingkat](draf/alur-distribusi-gedung-bertingkat.md) | Lolos pemeriksaan, 1.526 kata paragraf. Menggunakan Electrical Installation Guide 2018, hlm. PDF 100 dan 143, untuk konteks arsitektur dan panel distribusi. Contoh berfokus pada jejak satu kelompok beban lantai, denah, dan peralihan paket. |
| 28 | [Distribusi LVMDP fasilitas produksi](draf/distribusi-lvmdp-fasilitas-produksi.md) | Lolos pemeriksaan, 1.510 kata paragraf. Electrical Installation Guide 2018, hlm. PDF 111–113, mendukung penataan terpusat dan tersebar serta posisi kelompok beban. Fokus draf pada pemilihan alternatif di fasilitas hipotetis. |
| 29 | [Pemetaan beban prioritas panel cadangan](draf/pemetaan-beban-prioritas-panel-cadangan.md) | Lolos pemeriksaan, 1.512 kata paragraf. Electrical Installation Guide 2018, hlm. PDF 114–115, mendukung dua contoh suplai cadangan dengan kebutuhan berbeda. Draf memetakan fungsi, skenario, bukti dan pemilik keputusan. |

Foto katalog Tipe D dan LVMDP memberi konteks kabinet. Tautan, kedua foto, tabel, metadata, dan tampilan 390 piksel lolos pemeriksaan. Setelah URL tujuan tersedia, tautkan ke ID 21 untuk rekonsiliasi tag dan ke ID 2 untuk perbandingan harga.

Draf ID 26 lolos uji metadata, tautan, foto, tabel, dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 16 untuk cadangan fisik dan ID 21 untuk rekonsiliasi tag. Batch berikut menyaring ID 30, 32, 33, 34 dan 35. ID 31 sudah ada pada inventaris naskah tertahan. Gunakan Lean hlm. 16 untuk meninjau Ipk pada konteks rakitan dan periksa bagian pemutus serta koordinasi Electrical Installation Guide untuk ID 33–35. ID 30 memerlukan bukti ketentuan penandaan dan visual nameplate yang tepat. Prinsip arsitektur distribusi perlu ditinjau terhadap Electrical Installation Guide Schneider dan artikel LVMDP–MDP–SDP yang sudah ada agar maksud pencarian terpisah.

### Sumber primer untuk batch distribusi dan audit topik tertahan

[Schneider Electric, Electrical Installation Guide 2018](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide) sudah diunduh dan dibaca. PDF berisi 588 halaman. Rujukan menggunakan nomor halaman PDF agar diagram dapat ditemukan langsung.

| ID | Halaman PDF dan bagian | Bukti serta batas penggunaan |
| ---: | --- | --- |
| 22 | 115, Gambar D22 dan 143, bagian E 2.1 | D22 menunjukkan contoh dua bagian LV yang dikopel. E 2.1 menjelaskan titik distribusi antara pasokan masuk dan sirkuit keluar. Periksa gambar secara visual dan gunakan hanya untuk fungsi pada contoh itu. |
| 23 | 115–116, Gambar D21–D25 | D22 secara eksplisit menunjukkan coupler normal terbuka. Gambar D21 menerangkan transformator paralel, sementara D25 menunjukkan contoh dua sumber dengan transfer otomatis. Jangan menyamakan konfigurasi berbeda dengan posisi normal tertutup pada perangkat yang sama tanpa bukti tambahan. |
| 27 | 100, karakteristik bangunan, serta 143, bagian E 2.1 | Mencakup jumlah lantai dan kategori panel distribusi. Gunakan untuk contoh penelusuran satu lantai pada gedung hipotetis, dengan keputusan yang berbeda dari artikel LVMDP–MDP–SDP terdahulu. |
| 28 | 100 dan 111–113, Gambar D13–D17 | Karakteristik bangunan industri, pengelompokan lokasi beban, dan perbandingan tata letak distribusi terpusat serta tersebar. Tidak menetapkan rating atau desain untuk fasilitas tertentu. |
| 29 | 114–116, Gambar D18–D26 | Menunjukkan contoh sumber cadangan, UPS untuk kelompok tertentu, dan beban yang diprioritaskan dalam arsitektur tertentu. Gunakan untuk pemetaan kebutuhan dan bukti, sementara desain perpindahan sumber tetap tugas penanggung jawab proyek. |

ID 27 lulus uji metadata, foto katalog Tipe D dan LVMDP, tautan, tabel dan tampilan 390 piksel. Setelah URL tujuan aktif, tautkan ke ID 21 untuk rekonsiliasi dokumen serta ke artikel LVMDP–MDP–SDP saat rutenya dapat diverifikasi.

ID 28 lulus uji metadata, foto katalog LVMDP dan Tipe D, tautan, tabel, dan tampilan 390 piksel. Saat rute publik tersedia, tautkan ke ID 15 untuk penataan MCC dan ID 16 untuk persiapan ruang ekspansi.

ID 29 lulus uji metadata, foto katalog LVMDP dan Tipe D, tautan, tabel serta tampilan 390 piksel. Tautkan ke ID 28 untuk pengelompokan area produksi dan ID 21 untuk rekonsiliasi diagram setelah kedua tujuan tersedia publik.

## Batch penandaan dan proteksi

| ID | Topik | Hasil |
| ---: | --- | --- |
| 30 | Apa yang perlu tercantum di nameplate panel | Tertahan. Dua brosur unggahan memuat data katalog tanpa contoh nameplate rakitan yang dapat dibaca. Electrical Installation Guide hanya ditemukan menyebut nameplate dalam konteks khusus, sehingga daftar penandaan rakitan masih memerlukan sumber primer yang tepat. |
| 32 | [Arti Ipk pada dokumen panel BlokSeT](draf/ipk-pada-dokumen-panel-blokset.md) | Lolos pemeriksaan, 1.524 kata paragraf. Brosur Schneider BlokSeT Lean 998-22875352, hlm. PDF 16, mencantumkan Icw hingga 100 kA RMS selama 1 detik dan Ipk hingga 220 kA pada baris busbar utama horizontal dan distribusi vertikal. Draf mengaitkan angka ke objek dan batas katalog Lean. |
| 33 | [Perbedaan ACB dan MCCB untuk pembaca tender](draf/acb-mccb-untuk-pembaca-tender.md) | Lolos pemeriksaan, 1.504 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 286, Gambar H25–H26, menunjukkan contoh Compact NSX dan Masterpact. Halaman resmi MasterPact MTZ dan C16H3TM160 diperiksa. C16H3TM160 adalah contoh kode tiga kutub dan unit TMD 160 A. |
| 34 | [Icu pemutus pada tegangan operasi berbeda](draf/kapasitas-pemutusan-pada-tegangan-berbeda.md) | Lolos pemeriksaan, 1.516 kata paragraf. [Produk C16H3TM160, Schneider Electric Indonesia](https://www.se.com/id/id/product/C16H3TM160/) menyebut Icu 70 kA RMS pada 415 V AC 50/60 Hz dan tegangan operasional 690 V AC 50/60 Hz. Nilai Icu pada 690 V AC tidak dikutip. Electrical Installation Guide 2018, hlm. PDF 289, mendukung istilah Icu dan Ics. |
| 35 | [Selektivitas proteksi distribusi bertingkat](draf/selektivitas-proteksi-distribusi-bertingkat.md) | Lolos pemeriksaan, 1.507 kata paragraf. Electrical Installation Guide 2018, hlm. PDF 298, Gambar H48–H49, mendukung prinsip dan batas selektivitas serta kebutuhan meninjau kondisi suplai. Fokus pada jejak bukti per pasangan dan kondisi, tanpa mengklaim koordinasi model tertentu. |

ID 32 lulus uji metadata, tautan, foto katalog Tipe D dan LVMDP, tabel, dan tampilan 390 piksel. Saat URL publik tersedia, tautkan ke ID 3 untuk matriks bukti dan ke ID 31 untuk pembahasan Icw dan pemutus jika naskah itu lolos audit. ID 35 lulus uji metadata, tautan, foto katalog, tabel dan tampilan 390 piksel. Setelah URL publik tersedia, tautkan ke ID 21 untuk penelusuran diagram, ID 29 untuk konteks skenario suplai cadangan, dan ID 36 untuk perbedaan selektivitas dan cascading bila naskah itu lolos audit. ID 34 lulus pemeriksaan metadata, tautan lokal, rujukan Schneider, foto katalog LVMDP dan Tipe D, tabel, serta tampilan 390 piksel. Setelah rute publik tersedia, tautkan ke ID 32 untuk pembedaan besaran rakitan dan ke ID 33 untuk identifikasi jenis pemutus. ID 33 lulus uji metadata, foto katalog Tipe D dan LVMDP sebagai konteks rakitan, tautan publik dan sumber, tabel, serta tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 34 untuk tegangan dan Icu serta ID 35 untuk koordinasi. Batch berikut menyaring ID 37–40 dan 43. ID 36 dan 41–42 sudah memiliki naskah pada inventaris tertahan.

## Batch arus nominal dan kondisi instalasi

| ID | Topik | Hasil |
| ---: | --- | --- |
| 37 | [Arus nominal panel dan frame pemutus](draf/arus-nominal-panel-dan-frame-pemutus.md) | Lolos pemeriksaan, 1.506 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 287, Gambar H27, menunjukkan Compact NSX630N dengan frame 630 A, unit Micrologic 400 A dan Ir 360 A pada contoh. Brosur Lean 998-22875352 hlm. 16 memisahkan busbar utama dan distribusi. |
| 38 | [Derating panel dan kondisi ruang teknis](draf/derating-panel-kondisi-ruang-teknis.md) | Lolos pemeriksaan, 1.505 kata paragraf. Brosur Lean 998-22875352 hlm. 16 mencantumkan lingkungan indoor type 2 dan suhu operasi −5 hingga 50 °C. Electrical Installation Guide 2018 hlm. PDF 287 menjelaskan contoh derating pemutus. Tidak ada faktor derating rakitan yang dikutip. |
| 39 | [Pengaruh harmonisa pada penghantar netral panel](draf/harmonisa-dan-penghantar-netral-panel.md) | Lolos pemeriksaan, 1.509 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 159–161 dan 266 mendukung penjelasan harmonisa orde tiga dan kelipatannya yang dapat membentuk arus netral pada sistem yang sesuai. Draf meminta data titik, fase, netral serta kondisi operasi tanpa menerapkan faktor ukuran penghantar. |
| 40 | [Pemetaan alarm dan trip panel](draf/pemetaan-alarm-trip-panel.md) | Lolos pemeriksaan, 1.505 kata paragraf. [Panduan MicroLogic X DOCA0102EN](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0102EN), hlm. PDF 20 dan 77, mendukung contoh indikator penyebab serta riwayat trip terpisah dari alarm pada MasterPacT MTZ dengan MicroLogic X. Cakupan fitur mengikuti tipe unit. |
| 43 | [Bukti rating hubung singkat rakitan panel](draf/bukti-rating-hubung-singkat-rakitan-panel.md) | Lolos pemeriksaan, 1.512 kata paragraf. Electrical Installation Guide 2018, hlm. PDF 146–147, Gambar E34 baris 10.11, mendukung jalur pengujian atau perbandingan dengan desain referensi. Brosur Lean 998-22875352 hlm. 16 mendukung pembedaan bagian busbar. |

ID 37 lulus uji metadata, foto katalog Tipe D dan LVMDP, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 33 untuk identitas perangkat dan ID 3 untuk matriks bukti. ID 38 lulus uji metadata, tautan, foto katalog Tipe D dan LVMDP, tabel serta tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 37 untuk pembedaan nilai rakitan dan perangkat, lalu ke ID 46 bila panduan verifikasi kenaikan suhu lolos. ID 39 lulus uji metadata, foto katalog Tipe D dan LVMDP, tautan, tabel dan tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 28 untuk konteks kelompok beban produksi dan ID 21 untuk rekonsiliasi diagram. ID 40 lulus uji rujukan, metadata, foto katalog, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 8 untuk register submittal dan ID 10 untuk bukti commissioning. ID 43 lulus uji metadata, rujukan, foto konstruksi BlokSeT dan Tipe D, tautan, tabel, serta tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 32 untuk Ipk dan ID 8 untuk submittal. Batch berikut menyaring ID 44–48. ID 44 berfokus pada kondisi ruangan dan IP, ID 45 membedakan IP dan IK, ID 46 memeriksa bukti kenaikan suhu, ID 47 menelusuri bukti rakitan, dan ID 48 memeriksa batas pernyataan internal arc dengan rujukan yang berlaku.

## Batch selungkup dan verifikasi rakitan

| ID | Topik | Hasil |
| ---: | --- | --- |
| 44 | [Tingkat IP panel indoor dan outdoor](draf/tingkat-ip-panel-indoor-outdoor.md) | Lolos pemeriksaan, 1.507 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 168, Gambar E66 menjelaskan IP. Brosur Lean 998-22875352 hlm. 16 mencantumkan IP20, IP31, IP42 dan IP54 serta konteks indoor type 2. Tidak ada klaim kelayakan outdoor untuk Lean. |
| 45 | [Perbedaan IP dan IK pada kotak panel](draf/perbedaan-ip-ik-kotak-panel.md) | Lolos pemeriksaan, 1.504 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 168–169, Gambar E66 dan E68, membedakan IP menurut IEC 60529 dan IK menurut IEC 62262, termasuk energi benturan IK dalam joule. Tidak mengutip kode IK produk. |
| 46 | [Verifikasi kenaikan suhu rakitan panel](draf/verifikasi-kenaikan-suhu-rakitan-panel.md) | Lolos pemeriksaan, 1.508 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 146–147, Gambar E34 baris 10.10, membedakan uji, pembandingan desain referensi dan penilaian dengan syarat penerapan. Draf meminta edisi kontrak dan konfigurasi agar metode tidak diterapkan di luar cakupan sumber. |
| 47 | [Bukti komponen dan kesesuaian rakitan panel](draf/bukti-rakitan-dan-komponen-panel.md) | Lolos pemeriksaan, 1.504 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 146–149 membedakan peran pabrikan awal dan pabrikan rakitan, serta menunjukkan karakteristik rakitan yang diverifikasi. Fokus draf adalah jejak komponen ke bukti rakitan dan substitusi selama pengadaan. |
| 48 | [Klausul arc containment pada tender panel](draf/klausul-arc-containment-tender-panel.md) | Lolos pemeriksaan, 1.500 kata paragraf. Brosur Lean 998-22875352 hlm. PDF 15–16 memuat pernyataan internal arc 100 kA selama 0,5 detik menurut IEC TR 61641 edisi 3. Draf memeriksa dokumen klausul dan mempertahankan batas klaim katalog. |

ID 44 lulus uji metadata, tautan, foto katalog LVMDP dan Tipe D, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 45 untuk perbedaan IP dan IK serta ID 38 untuk tinjauan kondisi ruang. ID 45 lulus uji metadata, tautan, foto katalog, tabel dan tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 44 untuk kondisi lokasi dan ID 8 untuk dokumen submittal. ID 46 lulus uji metadata, foto katalog Tipe D dan LVMDP, tautan, tabel, dan tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 38 untuk kondisi ruang dan ID 8 untuk submittal. ID 47 lulus pemeriksaan metadata, tautan, foto konstruksi BlokSeT dan Tipe D, tabel serta tampilan 390 piksel. Saat URL aktif, tautkan ke ID 46 dan ID 43 sebagai contoh bukti masing-masing karakteristik. ID 48 lulus pemeriksaan metadata, tautan, foto konstruksi BlokSeT dan Tipe D, tabel serta tampilan 390 piksel. Setelah rute publik aktif, tautkan ke ID 43 untuk bukti hubung singkat rakitan dan ID 3 untuk klausul tender. Lanjutkan penyaringan ID 49–53. Periksa diagram pemisahan pada Electrical Installation Guide hlm. PDF 149, Gambar E36, sebagai sumber awal ID 49.

## Batch pemisahan, ketertelusuran dan kebutuhan MCC

| ID | Topik | Hasil |
| ---: | --- | --- |
| 49 | [Pemisahan busbar dan unit fungsional](draf/pemisahan-busbar-unit-fungsional-panel.md) | Lolos pemeriksaan, 1.502 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 148–149 dan Gambar E36 diperiksa secara visual. Draf membahas penelusuran batas pada gambar rakitan tanpa menyatakan form untuk foto katalog. |
| 50 | Ketertelusuran nameplate, nomor seri dan laporan uji | Tertahan. Brosur Lean hlm. 12 menunjukkan nomor seri perangkat pada contoh paket dokumen. Untuk menghubungkan nama pelat rakitan dan laporan unit, diperlukan sumber primer yang menunjukkan identitas rakitan serta contoh dokumen berkaitan. |
| 51 | [Daftar motor untuk penawaran panel MCC](draf/daftar-motor-penawaran-mcc.md) | Lolos pemeriksaan, 1.507 kata paragraf. BlokSeT Thermal Monitoring 998-21051476 hlm. PDF 4 mendukung konteks kendali motor BlokSeT. Draf membahas pendataan per tag, syarat start dari desain, dan batas paket dengan contoh hipotetis. |
| 52 | [DOL, soft starter, dan VFD untuk penawaran MCC](draf/dol-soft-starter-vfd-untuk-mcc.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 489–490 menjelaskan tegangan saluran saat start DOL, kendali tegangan saat start pada soft starter, serta pengaturan frekuensi dan tegangan melalui VFD. Draf tidak menetapkan pilihan untuk motor aktual. |
| 53 | [Kebutuhan pemantauan jarak jauh MCC](draf/kebutuhan-pemantauan-jarak-jauh-mcc.md) | Lolos pemeriksaan, 1.500 kata paragraf. BlokSeT Thermal Monitoring 998-21051476 hlm. PDF 2 memberi contoh pemantauan lokal dan jarak jauh untuk fungsi termal. Draf meminta dokumentasi model untuk fitur motor dan titik lain. |

ID 49 lulus uji metadata, tautan, foto konstruksi BlokSeT dan Tipe D, tabel serta tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 8 untuk submittal dan ID 41 bila perbandingan form lolos audit. ID 53 lulus uji metadata, sumber, foto Mf dan Mw, tautan, tabel, serta tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 40 untuk alarm dan trip serta ID 51 untuk daftar motor. Batch selanjutnya menyaring ID 54–58. Periksa perbedaan maksud ID 55 terhadap ID 16 dan ID 26 sebelum menulis. ID 52 lolos uji metadata, foto Mf dan Mw, tautan, tabel, serta tampilan 390 piksel. Saat URL aktif, tautkan ke ID 51 untuk daftar motor dan ID 40 untuk status perangkat. ID 51 lulus uji metadata, sumber, foto katalog Mf dan Mw, tautan, tabel, dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 15 untuk penataan kolom dan ID 52 untuk metode start. Electrical Installation Guide 2018 hlm. PDF 484 dan 489–490 memberi dasar pembahasan kebutuhan metode start dan VFD pada ID 52. Untuk ID 50, brosur Lean hlm. 12 menunjukkan contoh dokumentasi dengan nomor seri perangkat; masih perlu rujukan yang mendukung jejak nomor seri rakitan dan laporan unit.

## Batch feeder, ekspansi dan antarmuka MCC

| ID | Topik | Hasil |
| ---: | --- | --- |
| 54 | [Perbedaan feeder motor dan feeder distribusi](draf/perbedaan-feeder-motor-dan-distribusi.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 143 dan 489–490 mendukung konteks distribusi dan metode start. BlokSeT Thermal Monitoring 998-21051476 hlm. 4 menyebut kedua fungsi keluarga produk. Contoh fokus pada batas pasokan untuk sebuah MCC atau mesin dan feeder ke motor dalam paket yang relevan. |
| 55 | Ruang cadangan MCC untuk rencana ekspansi | Tertahan. ID 16 dan ID 26 sudah mencakup ruang dan pendataan cadangan umum. Naskah khusus MCC perlu bukti primer kompatibilitas unit dan kondisi reservasi pada konfigurasi MCC tertentu. Brosur Lean tentang susunan distribusi tidak memberi bukti tersebut. |
| 56 | [Ketergantungan proses antarmotor MCC](draf/ketergantungan-proses-antarmotor-mcc.md) | Lolos pemeriksaan, 1.506 kata paragraf. EcoStruxure Machine Expert Programming Guide EIO0000002854 hlm. PDF 331 dan 338 mendukung pembedaan urutan langkah dan kondisi transisi. Draf memakai prinsip dokumentasi untuk mengumpulkan kebutuhan proses, tanpa mendesain logika aktual. |
| 57 | [Sinyal start, stop, dan feedback pada daftar I/O MCC](draf/start-stop-feedback-daftar-io-mcc.md) | Lolos pemeriksaan, 1.509 kata paragraf. [TeSys T LTMR Modbus Communication Guide, DOCA0130EN-03](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0130EN), hlm. PDF 47 dan 61, memberi contoh status motor running dan perintah motor run forward sebagai data berbeda. Draf tidak menetapkan logika aktual atau alamat komunikasi. |
| 58 | [Membaca daftar interlock pada submittal MCC](draf/membaca-daftar-interlock-submittal-mcc.md) | Lolos pemeriksaan, 1.505 kata paragraf. [TeSys T LTMR Installation Guide DOCA0128EN-02](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0128EN), hlm. PDF 79 dan 87, menunjukkan contoh interlock pada konfigurasi tertentu. Draf meninjau jejak kondisi, tindakan dan bukti pada submittal. |

ID 54 lulus uji metadata, sumber, foto Tipe D dan Mw, tautan, tabel dan tampilan 390 piksel. Setelah URL tersedia, tautkan ke ID 21 untuk rekonsiliasi dokumen, ID 51 untuk daftar motor, dan ID 52 untuk metode start. ID 57 lulus uji metadata, sumber, foto Mf dan Mw, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 40 untuk alarm dan trip serta ID 53 untuk kebutuhan pemantauan. ID 58 lulus uji metadata, sumber, foto Mf dan Mw, tautan, tabel, serta tampilan 390 piksel. Saat URL aktif, tautkan ke ID 57 untuk daftar I/O dan ID 8 untuk register submittal. ID 56 lulus uji rujukan, metadata, foto Mf dan Mw, tautan, tabel, dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 51 untuk daftar motor, ID 57 untuk sinyal serta ID 58 untuk tinjauan interlock. Batch berikut menyaring ID 59–63, dengan pembedaan antara keputusan servis drawout dan topik fixed vs withdrawable yang sudah tertahan. [EcoStruxure Machine Expert Programming Guide EIO0000002854](https://download.schneider-electric.com/files?p_Doc_Ref=EIO0000002854) hlm. PDF 331 dan 338 membahas urutan langkah dan kondisi transisi. Gunakan sebagai rujukan cara mendokumentasikan urutan tanpa menetapkan logika antarmotor proyek.

## Batch suplai kontrol dan kompensasi daya reaktif

| ID | Topik | Hasil |
| ---: | --- | --- |
| 59 | Pengaruh kebutuhan servis terhadap pilihan drawout | Tertahan. Brosur Lean 998-22875352 menjelaskan pemeliharaan secara umum. Perlu petunjuk resmi untuk konfigurasi Mw yang dibahas, termasuk batas akses servis dan persyaratan penggantian unit, sebelum menjelaskan implikasi pemilihan. |
| 60 | [Memetakan suplai kontrol MCC](draf/memetakan-suplai-kontrol-mcc.md) | Lolos pemeriksaan, 1.506 kata paragraf. [TeSys T LTMR Installation Guide DOCA0128EN-02](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0128EN), hlm. PDF 29, menyatakan suplai kontrol 24 V DC atau 100–240 V AC untuk varian LTMR yang dibahas. Draf membatasi angka pada dokumentasi perangkat dan memetakan identitas serta batas pekerjaan. |
| 61 | [Data pemakaian untuk menilai kebutuhan kapasitor bank](draf/data-pemakaian-kapasitor-bank.md) | Lolos pemeriksaan, 1.503 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 391 memakai tagihan sebelum dan proyeksi tagihan sesudah pemasangan dalam evaluasi kompensasi. Draf memandu pengumpulan profil beban dan data pengukuran untuk peninjauan. |
| 62 | [Perbedaan faktor daya dan cos phi](draf/perbedaan-faktor-daya-dan-cos-phi.md) | Lolos pemeriksaan, 1.508 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 380 dan 415 mendukung definisi rasio P/S, cos phi fundamental, dan pengaruh distorsi. Draf memandu pemeriksaan definisi meter, interval, dan titik ukur. |
| 63 | [Kapasitor bank otomatis vs tetap](draf/kapasitor-bank-otomatis-vs-tetap.md) | Lolos pemeriksaan, 1.506 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 387 membahas kompensasi tetap dan variasi beban untuk pengendalian otomatis. Hlm. PDF 400–403 mendukung kebutuhan kajian harmonisa. |

ID 60 lulus uji sumber, metadata, foto Mf dan Mw, tautan, tabel, serta tampilan 390 piksel. Saat URL aktif, tautkan ke ID 51 untuk daftar motor, ID 57 untuk daftar I/O dan ID 8 untuk submittal. ID 59 tertahan hingga petunjuk servis untuk konfigurasi terkait tersedia. Electrical Installation Guide 2018 hlm. PDF 380 membantu ID 62, hlm. 387 memuat bank tetap dan otomatis untuk ID 63, dan hlm. 391 membahas tagihan sebagai masukan untuk ID 61.

ID 61 lulus uji metadata, tautan, foto katalog BlokSeT Dc dan panel kapasitor Simetri, tabel serta tampilan 390 piksel. Saat URL tersedia, tautkan ke ID 62 untuk interpretasi faktor daya, ID 63 untuk pilihan pengendalian bank, dan ID 39 untuk konteks harmonisa.

ID 62 lulus uji rujukan primer, metadata, tautan beranda dan panduan, foto katalog BlokSeT Dc dan panel kapasitor Simetri, tabel serta tampilan 390 piksel. Setelah rute tersedia, tautkan ke ID 61 untuk pengumpulan data dan ID 39 untuk konteks harmonisa.

ID 63 lulus uji metadata, sumber, tautan panduan dan beranda, foto katalog Dc dan panel kapasitor Simetri, tabel, serta tampilan 390 piksel. Setelah rute tersedia, tautkan ke ID 61 untuk masukan kajian, ID 62 untuk membaca faktor daya dan ID 65 bila pembahasan harmonisa lolos.

## Batch pemeriksaan kapasitor bank

| ID | Topik | Hasil |
| ---: | --- | --- |
| 64 | [Cara membaca daftar step kapasitor](draf/cara-membaca-daftar-step-kapasitor.md) | Lolos pemeriksaan, 1.508 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 388 dan Gambar L13 memberi dasar pembagian seksi dan prinsip pengaturan bertahap. Draf memeriksa daftar kvar per tahap, rating, opsi dan rekonsiliasi diagram. |
| 65 | [Kapan harmonisa perlu dianalisis sebelum kapasitor bank](draf/analisis-harmonisa-sebelum-kapasitor-bank.md) | Lolos pemeriksaan, 1.502 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 400–401 menjelaskan sensitivitas kapasitor dan risiko penguatan harmonisa pada kondisi tertentu. Draf mencakup pemicu kajian, kondisi pengukuran dan kecukupan bukti. |
| 66 | [Detuned reactor dan data penawarannya](draf/data-penawaran-detuned-reactor.md) | Lolos pemeriksaan, 1.515 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 402–403 mendukung pembahasan kombinasi seri, peningkatan tegangan fundamental pada kapasitor, dan hubungan impedansi relatif dengan frekuensi tuning. Draf meminta bukti desain dan identitas pasangan komponen tanpa menetapkan parameter proyek. |
| 67 | [Pemantauan faktor daya di panel distribusi](draf/pemantauan-faktor-daya-panel-distribusi.md) | Lolos pemeriksaan, 1.511 kata paragraf. Manual PowerLogic HRB1684301-18 hlm. 38 mendokumentasikan tampilan faktor daya total dan tiap fase. Draf menyusun spesifikasi pencatatan dengan pemetaan titik, interval, data kW dan kVA serta log operasi. |
| 68 | Alasan membahas ventilasi kapasitor bank | Tertahan. Pedoman Schneider hlm. PDF 401 membahas risiko kenaikan suhu terkait harmonisa. Perlu petunjuk pemasangan atau data termal rakitan yang mengaitkan ventilasi dan kondisi lokasi dengan konfigurasi kapasitor bank. |

ID 64 lulus uji metadata, sumber, foto katalog Dc dan panel kapasitor Simetri, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 63 untuk metode pengendalian dan ID 69 bila perbandingan penawaran lolos. ID 68 tertahan. Batch berikut mencakup ID 69–73.

ID 65 lulus uji metadata, sumber, foto katalog Dc dan panel kapasitor Simetri, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 61 untuk data pemakaian, ID 39 untuk konteks harmonisa netral dan ID 66 setelah pemeriksaan artikel reaktor. Panduan Schneider hlm. PDF 402–403 menunjang penyaringan ID 66.

ID 66 lulus uji metadata, sumber, foto katalog Dc dan panel kapasitor Simetri, tautan, tabel dan tampilan 390 piksel. Saat rute publik tersedia, tautkan ke ID 65 untuk cakupan kajian harmonisa, ID 64 untuk daftar tahap, dan ID 69 bila perbandingan penawaran lolos.

ID 67 lulus uji metadata, sumber, foto katalog Tipe D dan LVMDP, tautan, tabel dan tampilan 390 piksel. Saat rute tersedia, tautkan ke ID 62 untuk definisi PF dan DPF, ID 61 untuk data kajian dan ID 65 jika tren memerlukan tinjauan harmonisa.

## Batch penawaran, pemeliharaan, dan aplikasi Matrix

| ID | Topik | Hasil |
| ---: | --- | --- |
| 69 | [Cara membandingkan dua penawaran kapasitor bank](draf/membandingkan-penawaran-kapasitor-bank.md) | Lolos pemeriksaan, 1.506 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 387–388 dan 400–403 mendukung pemeriksaan konfigurasi bertahap dan kajian harmonisa. Draf merekonsiliasi harga, konfigurasi, opsi dan bukti penerimaan. |
| 70 | [Lingkup pemeliharaan panel kompensasi daya](draf/lingkup-pemeliharaan-panel-kompensasi-daya.md) | Lolos pemeriksaan, 1.505 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 mencantumkan contoh dokumen pemeliharaan. Electrical Installation Guide 2018 hlm. PDF 388 mendukung identifikasi seksi dalam bank bertahap. Draf dibatasi pada lingkup, bukti, dan serah terima. |
| 71 | [BlokSeT atau Matrix menurut spesifikasi proyek](draf/blokset-atau-matrix-spesifikasi-proyek.md) | Lolos pemeriksaan, 1.509 kata paragraf. Katalog Schneider mendukung identitas BlokSeT. Katalog Matrix Simetri mendukung identitas kabinet berdiri dan dinding. Perbandingan dibatasi pada klausul dan bukti konfigurasi, tanpa rating Matrix atau klaim ekuivalensi. |
| 72 | [Panel Matrix floor-standing vs wall-mounted](draf/panel-matrix-floor-standing-vs-wall-mounted.md) | Lolos pemeriksaan, 1.514 kata paragraf. Katalog Matrix Simetri mengidentifikasi varian, tabel ukuran dan pilihan arah masuk kabel pada kabinet dinding. Draf membatasi klaim ke informasi katalog dan memandu verifikasi gambar, tanpa angka rating atau persyaratan pemasangan khusus model. |
| 73 | [Kapan Matrix wall-mounted cocok untuk SDP](draf/matrix-wall-mounted-untuk-sdp.md) | Lolos pemeriksaan, 1.502 kata paragraf. Katalog Matrix Simetri mendukung aplikasi kabinet dinding untuk distribusi cabang selama sesuai rating. Draf menilai rangkaian, cadangan, bukti rakitan dan lokasi tanpa mengutip rating atau menjanjikan kecocokan universal. |

ID 69 lulus uji metadata, sumber, foto katalog Dc dan panel kapasitor Simetri, tautan, tabel serta tampilan 390 piksel. Saat rute aktif, tautkan ke ID 64 untuk data tahap, ID 66 untuk reaktor dan ID 8 untuk submittal. Batch berikut menyaring ID 74–78.

ID 70 lulus uji sumber, metadata, foto katalog Dc dan panel kapasitor Simetri, tautan, tabel dan tampilan 390 piksel. Saat rute aktif, tautkan ke ID 64 untuk identitas tahap, ID 67 untuk tren pemantauan, dan ID 69 untuk lingkup pengadaan.

ID 71 lulus uji sumber, metadata, foto katalog Tipe D dan Matrix floor-standing, tautan ke beranda dan katalog, tabel serta tampilan 390 piksel. Saat rute tersedia, tautkan ke ID 3 untuk matriks bukti, ID 8 untuk submittal dan ID 72 setelah pemeriksaan kabinet.

ID 72 lulus uji metadata, katalog, dua foto kabinet Matrix, tautan, tabel dan tampilan 390 piksel. Saat URL aktif, tautkan ke ID 71 untuk evaluasi spesifikasi dan ke ID 73 jika panduan SDP lolos.

ID 73 lulus uji metadata, katalog, aset Matrix wall-mounted dan panel distribusi Simetri, tautan, tabel serta tampilan 390 piksel. Saat rute tersedia, tautkan ke ID 72 untuk bentuk kabinet, ID 21 untuk pemetaan tag dan ID 8 untuk submittal.

## Batch data pengadaan dan aplikasi Matrix

| ID | Topik | Hasil |
| ---: | --- | --- |
| 74 | [Data untuk penawaran LVMDP Matrix](draf/data-penawaran-lvmdp-matrix.md) | Lolos pemeriksaan, 1.502 kata paragraf. Katalog Simetri menempatkan LVMDP sebagai aplikasi Matrix berdiri dan meminta diagram, data beban, ruang, kabel serta spesifikasi. Draf menguraikan paket permintaan dan klarifikasi tanpa menetapkan rating proyek. |
| 75 | [Data panel distribusi Matrix untuk gedung](draf/data-panel-distribusi-matrix-gedung.md) | Lolos pemeriksaan, 1.503 kata paragraf. Katalog Matrix Simetri meminta jalur keluar, arus feeder serta lokasi panel dan subpanel. Draf mengembangkan pemetaan hubungan antarlantai, antar paket dan dokumentasi akhir tanpa menetapkan rating. |
| 76 | [Data tender panel kontrol genset Matrix](draf/data-tender-panel-kontrol-genset-matrix.md) | Lolos pemeriksaan, 1.502 kata paragraf. Katalog Matrix Simetri meminta jumlah dan kapasitas genset, sumber sinkronisasi dan urutan operasi. Draf menguraikan inventaris, batas paket, serta bukti penerimaan tanpa menetapkan rating atau logika operasi proyek. |
| 77 | [Data untuk penawaran panel kapasitor bank Matrix](draf/data-penawaran-panel-kapasitor-bank-matrix.md) | Lolos pemeriksaan, 1.500 kata paragraf. Katalog Matrix Simetri meminta profil beban, target faktor daya dan data harmonisa. Electrical Installation Guide 2018 hlm. PDF 391 mencantumkan tagihan sebelumnya pada kajian instalasi berjalan. Draf meliputi data proyek baru dan eksisting serta batas penawaran. |
| 78 | [Perbedaan ATS, AMF dan sinkronisasi genset](draf/perbedaan-ats-amf-sinkronisasi-genset.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 69 dan 116 membahas contoh sinkronisasi dan transfer. Manual TransferPacT DOCA0214EN bagian Genset Start and Alarm menunjukkan keluaran start saat sumber utama hilang. |

ID 74 lulus uji katalog, metadata, foto Matrix berdiri dan LVMDP Simetri, tautan, tabel serta tampilan 390 piksel. Setelah rute tersedia, tautkan ke ID 71 untuk persyaratan sistem, ID 21 untuk pencocokan tag dan ID 75 jika panduan panel distribusi gedung lolos. Batch berikut menyaring ID 79–83.

ID 75 lulus uji katalog, metadata, foto panel distribusi dan Matrix wall-mounted, tautan, tabel dan tampilan 390 piksel. Setelah URL tersedia, tautkan ke ID 73 untuk konfigurasi SDP, ID 74 untuk data panel utama dan ID 21 untuk rekonsiliasi tag.

ID 76 lulus uji katalog, metadata, foto panel genset dan Matrix berdiri, tautan, tabel dan tampilan 390 piksel. Setelah URL tersedia, tautkan ke ID 74 untuk data LVMDP, ID 29 untuk konteks suplai cadangan dan ID 78 setelah pemeriksaan perbedaan fungsi.

ID 77 lulus uji katalog, rujukan Schneider, metadata, foto panel kapasitor dan Matrix berdiri, tautan, tabel dan tampilan 390 piksel. Setelah URL tersedia, tautkan ke ID 61 untuk data pemakaian, ID 65 untuk kajian harmonisa serta ID 69 untuk pembandingan penawaran.

ID 78 lulus uji rujukan, metadata, foto katalog panel genset dan LVMDP Simetri, tautan, tabel dan tampilan 390 piksel. Saat URL tersedia, tautkan ke ID 29 untuk suplai cadangan, ID 76 untuk paket tender dan ID 40 untuk penelusuran status.

## Batch layout, ekspansi tenant dan penerimaan panel

| ID | Topik | Hasil |
| ---: | --- | --- |
| 79 | [Layout ruang panel untuk akses servis](draf/layout-ruang-panel-untuk-akses-servis.md) | Lolos pemeriksaan, 1.501 kata paragraf. Brosur BlokSeT Lean hlm. PDF 6 dan 14 mendukung contoh akses depan pada sambungan fishplate Lean. Draf memeriksa denah, akses tiap kegiatan, dan bukaan berdasarkan bukti proyek tanpa menetapkan jarak universal. |
| 80 | [Panel distribusi untuk ekspansi tenant](draf/panel-distribusi-untuk-ekspansi-tenant.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 30 menyebut perluasan sebagai pertimbangan rating transformator. Draf memandu pemeriksaan beban, jalur, batas pekerjaan, fase dan dokumen penerimaan tanpa menetapkan kapasitas proyek. |
| 81 | [Checklist FAT panel BlokSeT untuk pembeli](draf/checklist-fat-panel-blokset.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 148, Gambar E35, menjelaskan verifikasi rutin. Draf memandu pemeriksaan bukti FAT berdasarkan kontrak, identitas rakitan, fungsi dan pelepasan. |
| 82 | [FAT vs SAT pada proyek panel](draf/fat-vs-sat-proyek-panel.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 Gambar E35 dan bab A bagian 3 mendukung pembahasan verifikasi rakitan dan pemeriksaan instalasi. Lingkup penerimaan mengikuti kontrak. |
| 83 | [Punch list dan status pengiriman panel](draf/punch-list-status-pengiriman-panel.md) | Lolos pemeriksaan, 1.501 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 dan 14 mendukung dokumen rakitan dan contoh pengiriman kolom. Penutupan temuan dan pelepasan mengikuti kontrak. |

ID 79 lulus uji metadata, sumber, foto Tipe D dan LVMDP Simetri, tautan, tabel dan tampilan 390 piksel. Setelah URL aktif, tautkan ke ID 19 untuk bukti sambungan, ID 20 untuk pembagian seksi dan ID 72 untuk koordinasi bentuk kabinet. Batch berikut menyaring ID 84–88.

ID 80 lulus uji rujukan, metadata, foto panel distribusi dan LVMDP Simetri, tautan, tabel serta tampilan 390 piksel. Setelah URL tersedia, tautkan ke ID 26 untuk cadangan, ID 75 untuk pemetaan panel gedung dan ID 79 untuk akses ruang.

ID 81 lulus uji sumber, metadata, foto konstruksi dan Tipe D, tautan, tabel dan tampilan lokal 390 piksel. Saat rute tersedia, tautkan ke ID 8 untuk submittal serta ID 82 dan 83 setelah pemeriksaan.

ID 82 lulus uji metadata, sumber, dua foto katalog, tautan, tabel dan tampilan 390 piksel. Tautkan ke ID 81 dan 83 saat rute aktif.

ID 83 lulus uji metadata, sumber, dua foto katalog, tautan, tabel dan tampilan 390 piksel. Tautkan ke ID 81, ID 82 dan ID 20 saat rute aktif.

## Batch dokumen serah terima dan perubahan komponen

| ID | Topik | Hasil |
| ---: | --- | --- |
| 84 | [Memeriksa revisi gambar as-built panel](draf/memeriksa-revisi-gambar-as-built-panel.md) | Lolos pemeriksaan, 1.500 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 memberi contoh dokumen CAD, diagram satu garis, foto serta daftar material. Uji foto, metadata, tautan, tabel dan tampilan lokal 390 piksel lolos. Tautkan ke ID 21, 82 dan 85 saat URL tersedia. |
| 85 | [Daftar dokumen serah terima panel](draf/daftar-dokumen-serah-terima-panel.md) | Lolos pemeriksaan, 1.500 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 mendukung contoh isi paket dokumen. Foto, metadata, tautan, tabel dan tampilan 390 piksel lolos. Tautkan ke ID 82, 83 dan 84 saat rute tersedia. |
| 86 | [Mencocokkan label panel dan SLD](draf/mencocokkan-label-panel-dan-sld.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 148 mendukung verifikasi penandaan dan informasi rakitan. Metadata, foto, tautan, tabel dan tampilan lokal 390 piksel lolos. Tautkan ke ID 21, 81 dan 84 saat rute tersedia. |
| 87 | [Daftar suku cadang panel di kontrak](draf/daftar-suku-cadang-panel-di-kontrak.md) | Lolos pemeriksaan, 1.501 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 menunjukkan daftar suku cadang dan data rakitan. Foto, metadata, tautan, tabel dan tampilan 390 piksel lolos. Tautkan ke ID 85, 88 dan 70 saat rute tersedia. |
| 88 | [Mencatat perubahan komponen sebelum FAT](draf/mencatat-perubahan-komponen-sebelum-fat.md) | Lolos pemeriksaan, 1.500 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 146 mendukung penilaian penyimpangan dari instruksi pabrikan asal. Metadata, foto, tautan, tabel dan tampilan 390 piksel lolos. Tautkan ke ID 81, 84 dan 87 saat rute tersedia. |

Batch ID 84–88 selesai. Lanjutkan penyaringan ID 89–93.

## Batch logistik, inspeksi pabrik, dan retrofit

| ID | Topik | Hasil |
| ---: | --- | --- |
| 89 | [Checklist packing list panel listrik](draf/checklist-packing-list-panel-listrik.md) | Lolos pemeriksaan, 1.503 kata paragraf. Brosur BlokSeT Lean hlm. PDF 12 dan 14 menunjukkan dokumen rakitan serta pilihan pengiriman satu atau beberapa kolom. Foto, metadata, tautan, tabel dan tampilan lokal 390 piksel lolos. Tautkan ke ID 20, 83 dan 87 saat rute tersedia. |
| 90 | [Kapan meminta jadwal inspeksi pabrik panel](draf/kapan-meminta-jadwal-inspeksi-pabrik-panel.md) | Lolos pemeriksaan, 1.501 kata paragraf. Electrical Installation Guide 2018 hlm. PDF 146 dan 148 mendukung pembahasan verifikasi rutin pada akhir perakitan. Tenggat pemberitahuan dan pelepasan mengikuti kontrak. Metadata, foto, tautan, tabel dan tampilan 390 piksel lolos. Tautkan ke ID 81, 82 dan 83 saat rute tersedia. |

## Penjadwalan produksi 11 Desember 2026

Deploy 1e2517f mengonfirmasi 69 artikel baru dijadwalkan, satu per tanggal kosong pukul 08.00 WIB. Antrean menggunakan daftar artikel yang sudah lolos. ID 81 (Checklist FAT) mempunyai entri produksi lama dan dilewati tanpa perubahan.

## Pemeriksaan ulang sumber naskah tertahan

- ID 42. Electrical Installation Guide 2018 hlm. PDF 146 menjelaskan tanggung jawab pabrikan asal dan pembuat rakitan. Hlm. PDF 147 dan 148 memuat Gambar E34 dan E35 untuk jenis verifikasi desain dan rutin. Gunakan sebagai dasar artikel tentang cara membaca dua jenis bukti. Contoh dokumen proyek perlu tetap hipotetis dan diberi label, atau disertai izin jika memakai bukti proyek asli.
- ID 31. Brosur BlokSeT Lean hlm. PDF 16 memuat Icc bersyarat. Artikel pembeda Icw rakitan dan Icu pemutus masih memerlukan rujukan dengan kondisi pengujian yang tepat untuk setiap objek. Jangan memakai nilai Icc brosur sebagai Icw.

Deploy 86a5405 mengonfirmasi satu jadwal baru untuk revisi ID 81. Versi lama masih cocok dengan naskah awal dan berstatus belum tayang saat diganti. Total jadwal baru menjadi 70.

ID 41. Electrical Installation Guide 2018 hlm. PDF 149, Gambar E36, menampilkan skema Form 3b dan Form 4b. Skema mendukung perbandingan konsep. Klaim untuk rakitan BlokSeT tertentu perlu bukti konfigurasi yang diajukan.

## Review ZIP 30 topik

Baseline produksi tercatat 70 artikel lolos sebelum batch ini. Sembilan draf pada branch lolos pemeriksaan editorial, termasuk empat revisi slug terdahulu. Delapan topik digabung dan 13 masih tertahan. Total setelah adopsi hasil review 79 dari 100. Rujukan, batas klaim dan kandidat pengganti tercatat di [rekap review 30 topik](revisi-30-artikel.md).
