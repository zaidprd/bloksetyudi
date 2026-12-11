---
title: "Cara Membaca Daftar Step Kapasitor Bank di Penawaran"
description: "Periksa identitas step, kapasitas per tahap dalam kvar, jumlah tahap dan asumsi konfigurasi kapasitor bank pada dokumen penawaran."
slug: cara-membaca-daftar-step-kapasitor
cover: /img/blokset-dc.webp
coverAlt: "Kabinet BlokSeT Dc tampak depan pada foto katalog"
coverCaption: "BlokSeT Dc pada foto katalog sebagai konteks panel kompensasi daya reaktif."
status: draf
---

Untuk membaca daftar *step* kapasitor bank, periksa kapasitas dalam kvar pada setiap tahap, jumlah tahap yang terpasang, konfigurasi yang dicakup dalam harga, dan kaitannya dengan diagram. Hitung ulang total dari baris yang benar-benar termasuk dalam lingkup. Jika penawaran hanya menyebut total kvar, minta daftar tahap dan kondisi rating agar konsultan dapat memeriksa pembagian kapasitas yang ditawarkan.

Schneider Electric menjelaskan bahwa bank otomatis dapat dibagi menjadi beberapa seksi. Pada contoh di *Electrical Installation Guide 2018* halaman PDF 388, masing-masing seksi dikendalikan dengan kontaktor, dan kapasitas bank dapat bertambah atau berkurang dalam tahap sesuai seksi yang beroperasi. Gambar L13 menunjukkan prinsip pengendalian yang mendasari hubungan tersebut. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Panduan ini berfokus pada pemeriksaan daftar tahap di dokumen penawaran. Untuk memahami konteks rakitan dan hubungan bank dengan panel distribusi, lihat [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik).

## Uraikan penulisan jumlah dan nilai tahap

Cari kolom jumlah dan nilai per tahap, lalu konfirmasi bahwa angka yang ditempatkan pada kolom kapasitas ditulis dalam kvar. Periksa apakah penyedia memberi satu baris per tahap atau mengelompokkan beberapa tahap yang nilainya sama. Kedua bentuk dapat dibaca jika identitas dan jumlahnya jelas.

Dalam contoh hipotetis, sebuah penawaran mencantumkan dua tahap masing-masing 12,5 kvar dan tiga tahap masing-masing 25 kvar. Berdasarkan nilai contoh itu, lima tahap memberi total nominal 100 kvar pada kondisi rating yang sama. Hitungan tersebut merekonsiliasi data penawaran dan dapat diperiksa secara terpisah dari penilaian kecocokan desain.

Jika dokumen hanya menuliskan rangkaian angka atau rasio, minta daftar dalam bentuk eksplisit. Penyedia dapat memberi kolom nomor tahap, kapasitas masing-masing, dan jumlah yang dihitung pada harga dasar. Pada tahap klarifikasi, catat apakah penjelasan mengikuti dokumen awal atau memerlukan revisi karena ada item yang berubah.

## Cocokkan nilai dan kondisi rating

Sebelum menjumlahkan baris, periksa bahwa nilai dinyatakan pada dasar yang sama. Catat tegangan dan frekuensi yang dirujuk serta identitas dokumen tempat angka diperoleh. Jika daftar tahap dan lembar data memakai dasar rating berbeda, mintalah penyedia menjelaskan nilai yang berlaku untuk rakitan yang ditawarkan.

Pada contoh hipotetis, lembar utama menyebut 100 kvar, tetapi lampiran daftar komponen menggunakan satuan dan kondisi rating yang belum dijelaskan pada penawaran. Tim menahan verifikasi total dan meminta satu lembar rekonsiliasi dengan dasar nilai yang dinyatakan. Setelah revisi diterima, tim dapat menghitung total tanpa menggabungkan angka yang berbeda cakupannya.

Tanyakan pula apakah nilai yang disajikan berasal dari daftar komponen, daftar tahap, atau ringkasan rakitan. Simpan nama dokumen dalam catatan pemeriksaan. Jika nilai dari satu dokumen diringkas dalam dokumen lain, minta nomor revisi dan rujukan agar keduanya tetap dapat ditelusuri ketika penawaran diperbarui.

## Bedakan tahap terpasang dari cadangan yang ditawarkan

Cadangan dapat merujuk pada posisi yang tersedia, kemampuan pengendali yang belum digunakan, atau tahap tambahan sebagai opsi harga. Baca istilah itu bersama gambar dan ruang lingkup penawaran. Pastikan setiap baris menunjukkan apakah kapasitasnya sudah termasuk atau masih bergantung pada pilihan tambahan.

Sebagai contoh hipotetis, daftar menyebut lima tahap dan satu posisi cadangan. Tim membaca batas lingkup dan memastikan lima tahap masuk dalam harga dasar. Posisi cadangan diperiksa melalui gambar, sedangkan kapasitas baru hanya diperhitungkan ketika pemasok menawarkan tahap lengkap dan penanggung jawab desain mengonfirmasi kelayakannya.

Periksa juga alasan dicantumkannya cadangan dalam spesifikasi. Jika posisi itu disiapkan untuk kebutuhan ekspansi, minta penyedia menyebut dokumen yang menjelaskan asumsi perluasan. Dengan demikian, kajian kapasitas saat ini tetap dapat dilakukan berdasarkan tahap yang betul-betul dicakup pada skenario awal.

![Tampak depan kabinet panel kapasitor bank Simetri pada foto katalog](/img/panel_listrik_simetri_kapasitor.webp)

*Foto katalog panel kapasitor bank Simetri. Identitas dan kapasitas tiap tahap diperiksa pada dokumen penawaran dan gambar proyek.*

## Rekonsiliasi daftar dengan diagram dan dokumen pengendalian

Ambil satu tahap dari daftar dan telusuri identitasnya ke gambar. Catat nomor atau nama yang dipakai vendor, kemudian lihat apakah ada rujukan yang sama pada dokumen pengendalian. Jika penamaan berbeda, minta tabel pemetaan supaya tahap yang dimaksud tetap dapat dikenali pada tahap submittal dan penerimaan.

Pada contoh hipotetis, diagram menyebut K1 sampai K5, sedangkan daftar kapasitas mengelompokkan tiga tahap dengan nilai sama. Tim meminta penyedia menunjukkan nama masing-masing tahap dan nilai yang dipasangkan. Hasilnya memberi jalan untuk memeriksa satu tahap tertentu tanpa harus menyimpulkan identitasnya dari urutan daftar.

Minta juga penyedia menunjukkan batas sistem yang diatur dari satu pengendali. Jika daftar dokumentasi menampilkan kabinet tambahan, konfirmasi apakah tahap pada kabinet itu bagian dari bank yang sama atau susunan lain dengan dokumen terpisah. Catat jawaban sehingga total konfigurasi untuk masing-masing panel dapat diperiksa sesuai skema yang ditawarkan.

## Pakai tabel pemeriksaan untuk satu revisi

Gunakan satu nomor revisi untuk kelompok dokumen yang dibandingkan. Apabila diagram dan daftar tahap mempunyai nomor berbeda, tulis rujukan keduanya dan minta penanggung jawab paket mengonfirmasi pasangan yang berlaku. Tabel berikut dapat dipakai untuk menyusun pertanyaan teknis.

| Bagian dokumen | Pemeriksaan | Bukti yang diminta |
| --- | --- | --- |
| Daftar tahap | Nomor, jumlah, dan kvar masing-masing tahap | Daftar terperinci pada revisi yang berlaku |
| Total rakitan | Konsistensi jumlah tahap dan total nominal | Perhitungan ulang dengan dasar rating yang sama |
| Posisi cadangan | Tahap yang termasuk harga atau opsi | Lingkup penawaran dan gambar panel |
| Diagram | Pemetaan tahap ke identitas pada gambar | Diagram dan daftar identitas yang serasi |
| Pengendalian | Cakupan bank dan kondisi evaluasi | Deskripsi fungsi sesuai profil beban |
| Penerimaan | Tahap yang harus dapat ditelusuri dalam hasil | Format bukti atau prosedur yang disetujui |

Jika tabel berisi dua nilai berbeda untuk satu tahap, simpan keduanya bersama sumber. Mintalah penyedia menentukan rujukan yang berlaku dan menunjukkan dampak koreksi pada ringkasan penawaran. Tim kemudian dapat memperbarui hitungan sambil mempertahankan catatan tentang asal perbedaan.

Gunakan status yang bisa dipahami oleh peserta rapat berikutnya. Sebagai contoh, tulis bahwa nilai tahap sudah selaras dengan diagram tetapi status opsi belum dikonfirmasi pada penawaran. Satu pernyataan yang spesifik membantu mengarahkan permintaan klarifikasi kepada orang yang memiliki dokumen terkait.

## Nilai kemampuan penyesuaian dari data yang relevan

Daftar tahap memberi gambaran besar setiap perubahan kompensasi pada contoh pengaturan bertahap. Panduan Schneider menjelaskan bahwa toleransi pengendalian berkaitan dengan besar tiap tahap. Untuk menilai seberapa sesuai pembagian yang ditawarkan, minta penanggung jawab desain mengaitkannya dengan profil kebutuhan pada titik kompensasi. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Dalam contoh hipotetis, penawaran A berisi empat tahap masing-masing 25 kvar, sedangkan penawaran B berisi dua tahap 12,5 kvar dan tiga tahap 25 kvar. Kedua daftar memiliki total nominal 100 kvar, tetapi ukuran tahap yang diusulkan berbeda. Tim menggunakan profil beban dan penjelasan pengendali untuk menilai rancangan yang sesuai dengan keadaan yang ingin dicakup.

Periksa apakah rancangan operasi mengandalkan kombinasi tahap tertentu. Minta penyedia menjelaskan skenario yang dimaksud dan memberikan rujukan konfigurasi apabila perilaku itu menjadi syarat penerimaan. Untuk keputusan penawaran, informasi tersebut membantu tim menilai fungsi yang akan disediakan sekaligus menyiapkan pertanyaan pengujian.

## Simpan perubahan tahap sampai penyerahan dokumen

Jika revisi mengubah jumlah atau nilai tahap, periksa pengaruhnya pada diagram, ringkasan kapasitas, dan deskripsi pengendalian. Minta penyedia menunjukkan lembar yang diperbarui dalam satu tanggapan. Jika perubahan terkait ruang lingkup harga, catat rujukan revisi komersial agar tim teknis dan pembelian melihat dasar yang sama.

Dalam contoh hipotetis, catatan klarifikasi menerima perubahan pembagian tahap dengan total yang tetap sama. Pada revisi berikutnya tim menemukan diagram sudah berubah, tetapi rekap kapasitas masih memakai pembagian awal. Mereka meminta dokumen yang konsisten dan memeriksa ulang apakah cara penerimaan juga perlu diperbarui mengikuti identitas tahap terbaru.

Pada penyerahan, pilih satu tahap dan telusuri dari daftar akhir ke gambar dan catatan pemeriksaan. Jika bukti hanya merekam jumlah total, tanyakan dokumen apa yang menunjukkan kecocokan masing-masing tahap dengan konfigurasi akhir. Gunakan cara yang disepakati untuk mengarsipkan bukti bersama catatan kondisi ketika pemeriksaan dilakukan.

Ketika pembelian melibatkan beberapa panel, simpan hasil per identitas panel. Dalam contoh hipotetis, dua panel memiliki total yang sama tetapi salah satu mengandung opsi tahap tambahan yang belum dibeli. Rekap per panel menjaga agar penilaian lingkup dan bukti penerimaan mengikuti penawaran sebenarnya.

Jika paket harus diputuskan sebelum seluruh pertanyaan selesai, tulis kondisi yang diperlukan untuk penyelesaian masing-masing pertanyaan. Misalnya, catat bahwa diagram sudah menunjukkan semua simbol tahap tetapi penyedia masih perlu melengkapi nilai pada baris yang terhubung dengan identitas tertentu. Di rapat berikutnya, buka kembali pertanyaan itu bersama revisi dokumen yang menjawabnya.

Akhiri pemeriksaan dengan mencatat tiga hal dalam register proyek. Masukkan total nominal yang telah direkonsiliasi, jumlah tahap yang masuk harga, dan rujukan untuk setiap kondisi yang masih menunggu jawaban. Pastikan individu yang akan menyetujui paket dapat membuka dokumen yang sama ketika menentukan apakah tahap peninjauan sudah lengkap.

Bila dokumen mengganti penamaan tahap selama pengadaan, simpan daftar penamaan lama dan baru pada catatan revisi. Saat hasil penerimaan masuk, gunakan pemetaan tersebut untuk mencari tahap yang sama tanpa mengandalkan urutan halaman. Beri tanggal konfirmasi agar tim pemeliharaan dapat membedakan perubahan identitas dari perubahan fisik yang dilaporkan.

Untuk kategori panel lainnya, lihat [beranda Simetri](/).

## Rekonsiliasi nilai ketika opsi dibeli terpisah

Pada proyek yang membagi pengadaan dalam beberapa tahap pekerjaan, buat satu baris untuk kondisi awal dan satu baris untuk kondisi setelah opsi disetujui. Gunakan identitas tahap agar pembaca bisa melihat perubahan jumlah serta kapasitas dalam masing-masing keadaan. Minta perancang meninjau apakah diagram, dokumen pemasangan dan penawaran merujuk pada urutan yang sama.

Dalam contoh hipotetis, kontrak awal mencakup dua tahap 12,5 kvar dan dua tahap 25 kvar, sehingga total nominal yang dibeli adalah 75 kvar. Satu tahap sebesar 25 kvar muncul pada daftar opsi. Setelah opsi disetujui, total nominal menjadi 100 kvar pada dasar rating yang sama. Tim memberi status pada kelima baris supaya angka awal dan akhir dapat diperiksa tanpa membaca ulang seluruh lampiran.

Angka akhir tersebut masih perlu dipasangkan dengan bukti untuk konfigurasi yang disetujui. Beri rujukan pada gambar revisi dan minta pemasok mencatat apakah dokumen pengendalian serta daftar komponen sudah mengikuti lingkup tambahan. Jika salah satunya masih menggunakan revisi kontrak awal, beri rujukan silang pada permintaan pembaruan.

Catat juga kapan konfigurasi awal atau akhir akan diperiksa. Bila opsi baru diterapkan setelah penerimaan tahap pertama, siapkan dua catatan penerimaan yang menunjukkan keadaan masing-masing. Tim pemilik fasilitas kemudian dapat menelusuri kapan ruang cadangan mulai terisi dan dokumen mana yang berlaku untuk setiap periode.

Sebelum menyerahkan rekap, minta pemeriksa kedua mengambil satu baris opsi dan menjelaskan nilainya, dasar ratingnya, dan status harga dari dokumen sumber. Jika jawaban masih bergantung pada penafsiran singkatan vendor, ajukan klarifikasi tertulis sebelum mengubah total yang dipakai dalam keputusan pembelian.

Simpan klarifikasi tersebut bersama lembar harga yang dirujuk pada berita acara pengadaan.
