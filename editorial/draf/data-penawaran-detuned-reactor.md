---
title: "Detuned Reactor untuk Kapasitor Bank dan Data Penawarannya"
description: "Ketahui data detuned reactor yang perlu diminta, dari pasangan kapasitor dan frekuensi tuning hingga kondisi jaringan dan bukti desain."
slug: data-penawaran-detuned-reactor
cover: /img/blokset-dc.webp
coverAlt: "Tampak depan kabinet BlokSeT Dc pada foto katalog"
coverCaption: "BlokSeT Dc pada foto katalog sebagai konteks panel kompensasi daya reaktif."
status: draf
---

Saat meninjau penawaran detuned reactor untuk kapasitor bank, minta identitas reaktor dan kapasitor yang dipasangkan, frekuensi sistem, dasar nilai tuning, serta kondisi jaringan yang dipakai untuk memilihnya. Cocokkan seluruh data dengan diagram dan kajian harmonisa proyek. Penawaran yang bisa diperiksa memungkinkan konsultan menelusuri alasan pemilihan dari kondisi sistem hingga daftar komponen per tahap.

Pada *Electrical Installation Guide 2018* halaman PDF 402, Schneider Electric menjelaskan rangkaian seri reaktor dan kapasitor dengan frekuensi resonansi yang dipilih di bawah harmonisa terendah yang relevan dalam sistem. Bagian itu juga menjelaskan bahwa reaktor menaikkan tegangan fundamental pada kapasitor dalam susunan tersebut. Hubungan ini memberi dasar untuk memeriksa kombinasi yang ditawarkan sebagai satu rancangan. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Panduan ini membantu tim pengadaan menyusun permintaan data dan menilai apakah tanggapan pemasok sudah bisa diteruskan kepada penanggung jawab desain. Untuk konteks rakitan distribusi dan kompensasi, lihat [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik).

## Hubungkan frekuensi tuning dengan dasar sistem

Salin nilai tuning dari penawaran beserta satuan dan istilah yang dipakai pemasok. Dokumen dapat menyatakannya sebagai frekuensi, orde, atau impedansi relatif reaktor. Minta pemasok menunjukkan hubungan antara nilai yang muncul di lembar data dan nilai yang dicantumkan pada ringkasan penawaran.

Gambar L32 pada panduan Schneider memperlihatkan hubungan antara impedansi relatif, orde tuning, dan frekuensi tuning untuk dua frekuensi jaringan. Untuk meninjau penawaran proyek, periksa frekuensi jaringan mana yang dirujuk dan pastikan pemasok memakai dasar tersebut secara konsisten. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Dalam contoh hipotetis, ringkasan vendor menyebut persentase tuning, sedangkan laporan desain membahas frekuensi dalam hertz. Tim meminta vendor memasangkan dua penyajian itu dengan frekuensi sistem dan data kombinasinya. Dengan keterangan yang eksplisit, penanggung jawab desain dapat memeriksa apakah dokumen membahas susunan yang sama.

Hindari mengambil angka dari contoh panduan untuk mengisi bagian penawaran yang kosong. Jika pemasok menampilkan beberapa opsi, minta data lengkap untuk masing-masing opsi dan catat konfigurasi yang dirujuk. Keputusan akhir memakai hasil kajian proyek dan data teknis yang berlaku bagi kombinasi tersebut.

## Minta data pasangan reaktor dan kapasitor per tahap

Telusuri satu tahap bank mulai dari identitas pada diagram sampai ke daftar komponen. Untuk reaktor dan kapasitor, minta identitas model dan revisi lembar data. Mintalah pemasok mengonfirmasi komponen mana yang dipasangkan pada tahap tersebut dan kondisi rating yang dipakai untuk menyatakan kapasitas.

Dalam contoh hipotetis, dua tahap punya nilai kompensasi yang sama pada ringkasan, sementara daftar rinci menampilkan dua kode kapasitor. Tim meminta pemetaan kode ke identitas tahap dan klarifikasi apakah perbedaan kode berpengaruh terhadap dasar pemilihan. Setelah jawaban diterima, mereka mencocokkan susunan yang dinyatakan dengan gambar dan lembar data yang terkait.

Tanyakan apakah nilai kvar di dokumen merujuk pada kapasitor sebagai komponen atau keluaran nominal dari tahap dengan reaktor pada kondisi sistem proyek. Simpan definisi dan referensi tegangan yang diberikan pemasok. Dengan itu, tim dapat merekonsiliasi daftar tahap dan total yang dipakai untuk penilaian penawaran.

Periksa pula apakah dokumen menjelaskan batas penggunaan kombinasi yang ditawarkan. Bila pemasok mengusulkan penggantian model setelah persetujuan awal, minta data pasangan baru beserta alasan teknis. Masukkan perubahan ke register agar penanggung jawab desain dapat menilai ulang kecocokan dan rujukan tiap tahap.

## Periksa kaitan tegangan jaringan dan rating kapasitor

Pada rangkaian seri yang dijelaskan panduan, tegangan fundamental pada kapasitor meningkat dibanding tegangan jaringan yang menjadi masukan rangkaian. Karena itu, mintalah pemasok mengidentifikasi dasar tegangan sistem dan rating kapasitor secara terpisah, beserta bukti desain untuk pilihan yang diajukan. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Sebagai contoh hipotetis, lembar ringkasan menampilkan satu tegangan tanpa label dan daftar komponen memuat tegangan lain. Tim tidak menyimpulkan ada kesalahan dari perbedaan angka saja. Mereka meminta pemasok menyebut besaran pada setiap dokumen dan menjelaskan hubungan keduanya pada konfigurasi yang ditawarkan.

Jika gambar proyek mencakup beberapa kondisi suplai, minta perancang menjelaskan kondisi mana yang relevan untuk kombinasi tersebut. Sertakan rujukan diagram dan batas skenario dalam pertanyaan. Klarifikasi ini membantu memastikan bahwa data katalog yang diberikan dibaca bersama keadaan jaringan yang benar.

Ketika dokumen vendor diperbarui, lihat apakah revisi diagnosis atau pengukuran ikut mengubah kondisi yang menjadi dasar untuk memilih komponen. Minta tanggapan yang merujuk pada versi terakhir. Simpan versi sebelumnya agar perubahan rating atau istilah dapat dilacak ke keputusan yang menimbulkannya.

![Tampak depan kabinet kapasitor bank Simetri pada foto katalog](/img/panel_listrik_simetri_kapasitor.webp)

*Kabinet panel kapasitor bank Simetri pada foto katalog. Pasangan reaktor dan kapasitor dikonfirmasi dari gambar serta daftar komponen.*

## Cocokkan data tuning dengan kajian harmonisa

Minta pemasok menyebut rujukan kajian atau data kualitas daya yang mendasari pilihan. Catat titik pengukuran, revisi diagram, dan kondisi operasi yang tercakup. Bila dokumen teknis masih memakai asumsi, tulis asumsi itu beserta bukti yang akan dipakai untuk konfirmasi.

Dalam contoh hipotetis, penawaran mengambil data dari panel utama, sedangkan rancangan memasang bank pada penyulang. Tim meminta konsultan memeriksa apakah data pada panel utama mencukupi untuk menilai konfigurasi pada titik yang diusulkan. Jika diperlukan pengamatan tambahan, tim menautkan permintaan itu ke klarifikasi penawaran yang sesuai.

Untuk instalasi yang sedang diperluas, periksa apakah data telah mencakup peralatan yang akan datang atau hanya menggambarkan kondisi saat ini. Minta vendor menandai informasi yang menjadi dasar pilihan dan meminta konfirmasi ketika pola operasi berubah. Penanggung jawab desain dapat menetapkan kapan perubahan perlu menimbulkan penilaian baru.

## Gunakan lembar klarifikasi yang mudah diperiksa

Susun satu tabel untuk setiap konfigurasi yang diajukan. Tulis identitas penawaran dan revisi dokumen yang dijawab pada bagian atas. Apabila ada opsi lain, gunakan baris terpisah agar kapasitas dan komponen dari opsi berbeda dapat dilacak.

| Data | Penjelasan yang diminta | Bukti pembanding |
| --- | --- | --- |
| Frekuensi sistem | Kondisi yang dipakai untuk menetapkan tuning | Diagram dan persyaratan sistem |
| Parameter tuning | Frekuensi atau impedansi relatif yang dirujuk | Lembar data dan dasar rancangan |
| Rangkaian per tahap | Model reaktor dan kapasitor yang dipasangkan | Diagram, daftar tahap dan daftar komponen |
| Kondisi rating | Tegangan jaringan, rating kapasitor dan definisi kvar | Lembar data sesuai model dan revisi |
| Kajian harmonisa | Titik, keadaan operasi dan kesimpulan yang dipakai | Laporan kajian dan hasil pengukuran terkait |
| Penerimaan | Bukti yang dipakai untuk mencocokkan rakitan akhir | Prosedur dan dokumen yang disetujui proyek |

Setelah tabel terisi, pilih satu tahap untuk pemeriksaan silang. Telusuri identitas tahap di gambar ke pasangan komponen yang dinyatakan dan periksa apakah lembar data membuka kondisi yang dikutip. Ulangi pada susunan yang berbeda dalam bank agar perbedaan model atau rating dapat diketahui sebelum persetujuan.

Jika penawaran mengambil data dari lembar generik, minta pemasok menunjuk model dan kondisi yang berlaku. Dalam contoh hipotetis, satu lampiran memuat beberapa seri, tetapi tabel utama hanya menyebut nama keluarga produk. Tim meminta kode model pada tiap baris dan mencatat halaman yang menjadi rujukan untuk memperjelas cakupan penawaran.

## Kaitkan hasil penilaian dengan kebutuhan ruang dan dokumentasi

Minta pemasok menunjukkan bahwa kabinet yang ditawarkan mencakup semua tahap dan pasangan komponen yang sudah ditinjau. Periksa apakah gambar, daftar komponen, serta dokumen tentang kebutuhan ruang dan kondisi pemasangan merujuk pada revisi yang sama. Tanya penanggung jawab desain jika gambar kabinet berubah setelah komponen dipilih.

Dalam contoh hipotetis, perubahan susunan tahap mengharuskan penyedia memperbarui gambar penempatan. Pengadaan meminta versi gambar dan daftar komponen yang serasi, lalu mengirim data ruang proyek kepada konsultan untuk ditinjau. Mereka menyimpan jawaban bersama dokumen konfigurasi, karena persetujuan model tidak otomatis membuktikan setiap kondisi pemasangan sudah diperiksa.

Sebelum paket diteruskan, catat siapa yang memiliki tanggung jawab atas data jaringan, pemilihan komponen, dan bukti penerimaan. Minta masing-masing pihak menjelaskan pertanyaan yang masih berada dalam lingkupnya. Dokumen klarifikasi dapat dipakai sebagai rujukan ketika tim lain perlu menindaklanjuti jawaban setelah rapat.

## Tinjau kembali ketika lingkup penawaran berubah

Salah satu perubahan yang perlu diperiksa adalah penggantian model dengan nama atau rating yang tampak setara. Dalam contoh hipotetis, pemasok menawarkan model pengganti karena merevisi susunan panel. Konsultan meminta bukti bahwa kondisi tegangan, pasangan komponen, dan dasar tuning masih sesuai dengan rancangan yang dinilai, serta meminta revisi dokumen terkait.

Jika vendor mengubah kapasitas beberapa tahap, cocokkan lagi hasil ringkasannya dengan data per tahap. Tulis apakah kajian harmonisa atau penjelasan konfigurasi perlu diperbarui oleh pihak yang berwenang. Gunakan jawaban yang mengacu pada nomor revisi tertentu agar dasar persetujuan bisa ditelusuri sampai penyerahan.

Untuk konfigurasi yang sudah disetujui, simpan data teknis dan rujukan pengujian dalam satu register. Mintalah bukti penerimaan memakai identitas tahap yang sama dengan dokumen akhir. Jika proyek meminta konfirmasi di lokasi, catat skenario operasi serta penanggung jawab yang akan menelaah hasilnya.

Sebelum persetujuan akhir, minta seorang pemeriksa membuka satu baris penawaran dan menelusurinya sampai ke dokumen kajian dan model komponen terkait. Periksa apakah orang tersebut dapat menyebut kondisi sistem yang dipakai dan lokasi bank tanpa mengandalkan penjelasan lisan dari vendor. Tandai bagian yang masih membutuhkan jawaban tertulis.

Apabila pemasok menggunakan istilah lokal pada tabel dan istilah bahasa Inggris pada lembar data, buat pemetaan istilah di catatan pemeriksaan. Pastikan simbol persentase, satuan frekuensi, dan identitas tegangan dapat dikenali. Pemetaan membantu tim pemeliharaan menelusuri kembali dokumen ketika istilah yang dicetak pada label atau daftar suku cadang berbeda.

Simpan keputusan dengan tanggal, revisi, dan pertanyaan yang masih terbuka. Jika pemasok belum menyerahkan data untuk membuktikan pasangan komponen, catat kebutuhan itu sebelum melanjutkan persetujuan. Untuk kategori panel dan panduan lain, buka [beranda Simetri](/).

## Catat dasar perbandingan bila ada dua opsi

Dalam contoh hipotetis, dua pemasok menawarkan total kvar yang sama dengan pembagian tahap berbeda. Salah satu menyebut tuning untuk seluruh penawaran, sedangkan yang lain menyajikan data per tahap. Tim meminta kedua pemasok mengisi format yang seragam dengan identitas model dan kondisi sistem. Setelah data setara tersedia, konsultan dapat menilai kombinasi mana yang memenuhi hasil kajian.

Bila satu konfigurasi mengacu pada hasil pengukuran awal dan yang lain memakai hasil paling baru, minta masing-masing pihak mencantumkan tanggal, titik ukur, dan diagram yang berlaku. Tanyakan apakah perubahan data menghasilkan perbedaan dalam keputusan desain. Tim dapat memahami alasan perbedaan ketika setiap konfigurasi menyebut bukti yang mendasarinya.

Untuk penggantian sebagian bank, dokumentasikan tahap yang dipertahankan dan tahap yang diubah. Konsultan perlu melihat konfigurasi gabungan yang akan beroperasi setelah proyek selesai. Minta vendor menunjukkan secara tertulis apakah tanggapannya membahas seluruh susunan atau hanya tahap yang dipasok, kemudian teruskan pertanyaan yang belum tercakup kepada penanggung jawab kajian.

Tutup pembandingan dengan mencatat data yang telah diperiksa dan bukti yang masih menjadi syarat persetujuan. Sebut dokumen yang akan diperbarui apabila pilihan berubah pada negosiasi berikutnya. Gunakan daftar itu dalam pembahasan harga supaya perubahan ruang lingkup bisa segera ditelusuri ke kondisi teknisnya.

Jika keputusan dibagi menjadi persetujuan awal dan final, tulis bukti yang diperlukan pada tiap tahap serta pihak yang harus memeriksanya.
