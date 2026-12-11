---
title: "Icu Pemutus pada Tegangan Operasi Berbeda"
description: "Baca kapasitas pemutusan Icu pada tegangan yang sesuai untuk kode pemutus yang ditawarkan dan bedakan dari tegangan operasional produk."
slug: kapasitas-pemutusan-pada-tegangan-berbeda
cover: /img/blokset-d-simetri.webp
coverAlt: "Kabinet BlokSeT tipe D dengan pintu terbuka pada foto katalog"
coverCaption: "Foto katalog Tipe D sebagai konteks penawaran panel. Model pemutus contoh dirujuk dari halaman produk Schneider."
status: draf
---

Saat membaca kapasitas pemutusan pemutus pada tegangan berbeda, cari nilai Icu yang dinyatakan untuk tegangan dan kondisi yang akan ditinjau. Cocokkan kode pemutus, frekuensi, dan jenis data yang tertulis dengan dokumen proyek. Jika yang tersedia hanya satu pasangan nilai dan tegangan, minta bukti tambahan sebelum menerapkannya pada tegangan lain.

Contoh Schneider Electric Indonesia adalah ComPacT NSX160H kode C16H3TM160. Halamannya menyebut Icu 70 kA RMS pada 415 V AC, 50/60 Hz, serta tegangan operasional 690 V AC, 50/60 Hz. Data Icu yang dikutip di sini berlaku pada 415 V AC. Untuk keputusan pada 690 V AC, mintalah nilai pemutusan yang dinyatakan pada kondisi tersebut dalam dokumen resmi. [Halaman C16H3TM160 dari Schneider Electric Indonesia](https://www.se.com/id/id/product/C16H3TM160/).

Panduan Schneider Electric *Electrical Installation Guide 2018*, halaman PDF 289, membedakan Icu sebagai kapasitas pemutusan hubung singkat ultimit dan Ics sebagai kapasitas pemutusan hubung singkat layanan pada pemutus industri. Gunakan [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan jenis panel listrik](/panel-listrik) untuk konteks rakitan yang menjadi bagian penawaran. Pembahasan di sini menelusuri data pemutus pada tegangan yang tepat. [Panduan instalasi listrik Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

## Identifikasi kode dan jenis nilai sebelum melihat angka

Buka lembar teknis dari kode lengkap yang dipakai pada penawaran. Pertahankan identitas varian, jumlah kutub dan informasi unit trip jika tercantum pada bukti. Bila hanya ada nama keluarga, tanyakan kode yang benar agar evaluator bisa menemukan tabel yang berlaku.

Dalam contoh produk di atas, kode C16H3TM160 pada judul halaman mengikat uraian NSX160H, tiga kutub dengan unit TMD 160 A, dan pernyataan Icu pada 415 V AC. Angka arus nominal yang muncul bersama nama produk memerlukan kolom tersendiri dari data kapasitas pemutusan. Tuliskan simbol dan satuan supaya pembaca dapat membedakan masing-masing nilai.

Simpan pula nama dan jenis besaran yang diminta proyek. Apabila spesifikasi meminta penilaian Icu dan Ics, cari bukti untuk kedua kolom itu. Jika lembar ringkas hanya menyebut salah satu besaran, minta pemasok melengkapi yang lain dengan rujukan yang dapat diperiksa.

Catat kondisi yang tercetak pada baris spesifikasi. Frekuensi dapat dinyatakan bersama tegangan AC, sementara dokumen lain mungkin memakai konfigurasi yang berbeda. Salin kondisi tersebut bersama angka agar ringkasan evaluasi tetap dapat dibaca saat berkas lengkap dibuka oleh orang lain.

## Pisahkan tegangan operasional dan tegangan pada baris Icu

Tegangan operasional yang tercantum pada halaman produk dan tegangan yang menyertai satu angka Icu menjawab dua pertanyaan berbeda pada lembar evaluasi. Pada contoh yang dibuka, catat 690 V AC untuk pernyataan tegangan operasional dan catat 415 V AC sebagai kondisi angka Icu yang disebutkan. Untuk tegangan lain, cari pasangan nilai dan kondisi dari dokumen yang berlaku.

Dalam skenario hipotetis, tim menyiapkan dua paket panel untuk dua tegangan kerja. Penawaran menyebut satu kode pemutus untuk keduanya, tetapi hanya melampirkan cuplikan yang menunjukkan 70 kA pada 415 V AC. Evaluator mengisi bukti yang tersedia untuk paket pertama dan mengirim permintaan dokumen tambahan bagi paket kedua.

Periksa apakah penawaran menyatakan rentang atau satu kondisi spesifik. Tafsirkan baris sesuai dokumen sumber, termasuk judul kolom dan catatannya. Jika satu angka ditulis untuk beberapa nilai tegangan, simpan bentuk penulisan tersebut dan konfirmasi keterkaitannya dengan tegangan proyek, tanpa menerapkan nilai di luar cakupan yang dinyatakan.

Jaga agar nilai yang disalin tetap membawa rujukan halaman atau bagian spesifikasi. Bila tabel berada pada dokumen yang memuat banyak model, simpan baris dan kolom identitasnya. Jadi, perubahan penawaran dapat diperiksa kembali menggunakan model dan kondisi yang sudah tercatat.

## Gunakan tabel untuk menilai bukti yang tersedia

Tabel berikut menggunakan satu fakta produk yang telah diperiksa dan dua kasus penggunaan hipotetis. Penilaian proyek memakai tegangan serta hasil studi yang disepakati.

| Pemeriksaan | Data dari sumber | Tindakan peninjau |
| --- | --- | --- |
| Identitas pemutus | C16H3TM160, NSX160H, 3 kutub, TMD 160 A | Cocokkan kode dengan penawaran dan daftar perangkat |
| Icu pada kondisi tercantum | 70 kA RMS pada 415 V AC, 50/60 Hz | Cocokkan dengan tegangan dan kebutuhan pada titik proyek |
| Tegangan operasional | 690 V AC, 50/60 Hz pada uraian produk | Simpan terpisah dari baris Icu pada 415 V AC |
| Kasus hipotetis untuk 690 V AC | Uraian yang dirujuk tidak mencantumkan Icu pada 690 V AC | Minta tabel pemutusan resmi untuk kondisi tersebut |
| Kebutuhan tingkat rakitan | Dokumen penawaran panel dan studi proyek | Periksa dalam baris rakitan dengan bukti tersendiri |

Tambahkan kolom untuk kondisi sumber, tanggal pemeriksaan, dan siapa yang memverifikasi. Jika baris belum lengkap, catat dokumen yang harus diterima dan kapan jawabannya diperlukan. Ringkasan itu dapat menunjukkan apa yang diketahui tanpa membuat peserta menebak nilai untuk kondisi lain.

![Deretan kabinet LVMDP Simetri tampak depan](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog LVMDP untuk konteks penawaran panel. Kapasitas pemutusan pemutus ditelusuri melalui kode perangkat dan dokumen pabrikan.*

## Cocokkan dengan kebutuhan dari titik pemasangan

Mintalah penanggung jawab studi menunjukkan titik yang dinilai, tegangan, kondisi sumber dan data gangguan yang digunakan. Simpan revisi studi serta rujukan ke diagram satu garis. Ketika beberapa titik memakai kode panel yang mirip, mintalah padanan agar hasil untuk satu titik tidak digunakan pada lokasi berbeda.

Dalam contoh hipotetis, pemutus yang sama ditawarkan untuk dua posisi pada diagram. Tim mencatat tegangan dan kebutuhan yang berlaku di masing-masing posisi, kemudian meminta bukti yang sesuai dengan keduanya. Bila penilaian memakai kondisi suplai normal dan cadangan, mintalah penanggung jawab studi menjelaskan kondisi mana yang perlu dicakup untuk setiap posisi.

Beri tempat terpisah untuk data pemutus dan persyaratan rakitan. Catatan pengadaan sebaiknya menghubungkan bukti perangkat ke tag dan modelnya, sementara data rakitan memakai dokumen yang mencakup konfigurasi penawaran. Bila terdapat usulan koordinasi dengan perangkat lain, minta bukti untuk pasangan dan kondisi yang disebut.

## Tangani penggantian model tanpa memakai ulang asumsi lama

Jika pemasok mengganti kode pemutus, mintalah lembar yang berlaku untuk kode baru. Periksa kembali nilai Icu pada setiap tegangan yang menjadi kebutuhan proyek. Salin nomor revisi dan penjelasan perubahan agar keputusan semula dapat dibandingkan dengan usulan terbaru.

Dalam contoh hipotetis, penawaran pengganti memiliki arus nominal yang sama dan mencantumkan huruf seri berbeda. Pengadaan meminta tabel untuk model baru karena identitas perangkat telah berubah. Evaluator mempertahankan rujukan lama sebagai riwayat dan memasukkan data pengganti pada baris proyek yang sama untuk peninjauan.

Periksa dampak penggantian pada daftar komponen dan dokumen koordinasi yang mengacu pada model sebelumnya. Jika masih ada bukti yang memakai kode lama, beri status terbuka dan tunjuk siapa yang memperbaruinya. Setelah dokumen konsisten, simpan keputusan beserta rujukan yang akan dipakai di submittal.

## Ajukan pertanyaan dengan kondisi yang lengkap

Tulis satu permintaan klarifikasi yang menyebut tag panel, kode pemutus dan tegangan proyek. Mintalah Icu dan kondisi yang menyertainya, serta rujukan resmi yang bisa dipadankan dengan lembar penawaran. Jika proyek membutuhkan Ics, masukkan juga permintaan besaran tersebut dengan menyebut dasar yang dinilai.

Pada kasus hipotetis dua tegangan, minta pemasok menyajikan satu baris jawaban untuk tiap kondisi. Minta mereka menyebut bila ada pasangan yang memerlukan kode berbeda atau dokumen tambahan. Dengan format itu, pengadaan dapat melihat apakah satu kode memenuhi kebutuhan yang dinilai atau apakah penawaran memuat alternatif berbeda.

Saat jawaban diterima, cocokkan dengan revisi studi dan model yang tercantum pada penawaran. Jika salah satu sumber belum final, tetapkan siapa yang akan membuka kembali baris dan pada tahap apa. Simpan jawaban serta tanggal agar pemakai dokumen berikutnya dapat memahami kondisi yang mendasari keputusan.

## Tutup penilaian dengan penelusuran balik

Pilih satu angka dari ringkasan tender dan cari kode perangkat, besaran, tegangan, frekuensi serta rujukan asli. Lalu cocokkan kembali dengan titik dan kondisi pada studi. Jika satu data tidak dapat ditemukan, tetapkan dokumen yang akan dilengkapi sebelum hasil digunakan untuk menyetujui penawaran.

Berikan ke tim submittal satu versi yang memuat baris yang sudah ditutup dan baris yang masih menunggu. Sertakan alasan dan bukti penerimaan yang diminta untuk status bersyarat. [Beranda Simetri](/) menyediakan orientasi katalog saat tim perlu mengenali keluarga peralatan sebelum memeriksa lembar data proyek.

## Tinjau konsistensi jawaban saat dokumen diringkas

Dalam contoh hipotetis, surat jawaban pemasok menyatakan bahwa angka tersedia pada 415 V AC, tetapi ringkasan evaluasi hanya menulis 70 kA. Mintalah penyusun ringkasan mengembalikan jenis besaran dan kondisi supaya orang lain dapat memeriksa penerapannya. Tambahkan tautan atau nomor halaman pada baris yang sudah dikoreksi.

Jika satu angka perlu dipakai pada beberapa daftar, periksa bahwa setiap salinan membawa informasi yang sama. Daftar evaluasi teknis dapat memuat rujukan lengkap, sedangkan ringkasan untuk pengadaan dapat menunjuk nomor barisnya. Dengan padanan tersebut, pembaca dapat memverifikasi sumber tanpa menganggap semua angka yang terlihat sama berlaku untuk keadaan yang sama.

Ketika jawaban akhirnya lengkap, uji satu baris dari lembar harga kembali ke model, kondisi, dan hasil studi yang dipakai. Catat tanggal keputusan dan identifikasi orang yang akan mengulas ulang bila ada perubahan tegangan atau kode perangkat. Catatan ini dapat diteruskan kepada tim yang meninjau penawaran berikut.

## Periksa perubahan tegangan yang muncul setelah tender

Dalam proyek hipotetis, satu ruang awalnya dirancang untuk tegangan yang sama dengan area lain, lalu pemilik mesin menyiapkan spesifikasi baru. Penanggung jawab desain perlu mengonfirmasi kondisi sistem yang berlaku sebelum penawaran pemutus diterapkan pada ruang tersebut. Pengadaan menyimpan jawaban awal sebagai riwayat dan membuka pertanyaan baru dengan tag ruang serta kode calon perangkat.

Mintalah perancang menerbitkan perubahan dengan nomor rujukan dan menunjukkan bagian gambar yang terdampak. Tanyakan kepada pemasok kondisi tegangan, frekuensi dan jenis nilai yang digunakan ketika menyiapkan jawaban baru. Jika dokumen resmi hanya menampilkan salah satunya, catat informasi yang belum tersedia dan kegiatan yang menunggu penilaian.

Cocokkan tanggal perubahan dengan dokumen yang sudah dikirim ke tim lain. Contohnya, daftar perangkat bisa sudah direvisi sementara kajian pada titik pemasangan masih menunggu data. Beri status tersendiri untuk kedua pekerjaan agar model pengganti tidak dinilai memakai kebutuhan yang telah diganti.

## Uji jawaban pemasok dengan satu contoh pembacaan

Berikan kepada satu peninjau kode produk contoh dan potongan tabel yang dipakai. Minta ia menunjukkan angka yang berlaku pada 415 V AC dan menandai bagian yang menjelaskan tegangan operasional. Setelah itu, tanyakan apakah tersedia bukti untuk kondisi 690 V AC pada halaman yang sama, lalu tuliskan informasi yang dibutuhkan untuk menutup keputusan itu.

Ulangi pemeriksaan pada salah satu penawaran aktual. Ketika kode yang tercatat berbeda dari contoh, gunakan halaman produk yang sesuai dan cocokkan referensi penawaran dengan data studi. Beri catatan apabila bukti belum menyebut kondisi proyek dan tunjuk pihak yang dapat meminta dokumen tambahan dari pabrikan atau pemasok.

Akhiri dengan menyimpan hasil di berkas evaluasi yang juga dapat diakses oleh tim submittal. Pisahkan status per tegangan dan per kode, lalu cantumkan perubahan yang akan membuka kembali keputusan. Dengan cara itu, kesepakatan teknis tetap dapat dibaca setelah ringkasan harga berpindah tangan.

Saat menyimpan daftar, sebut tahap ketika bukti itu disetujui. Penerima berikutnya dapat membedakan data yang masih diusulkan dari nilai yang telah diperiksa untuk kondisi proyek.
