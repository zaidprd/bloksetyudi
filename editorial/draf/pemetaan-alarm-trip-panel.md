---
title: "Pemetaan Alarm dan Trip pada Spesifikasi Panel"
description: "Bedakan alarm, trip, dan posisi pemutus dengan matriks titik yang mengaitkan kode, penerima, tanggung jawab, serta bukti uji."
slug: pemetaan-alarm-trip-panel
cover: /img/Panel-LVMDP-Simetri.webp
coverAlt: "Bagian depan deret kabinet LVMDP Simetri dengan indikator"
coverCaption: "Foto katalog LVMDP Simetri. Makna setiap alarm dan status ditetapkan pada gambar dan daftar titik proyek."
status: draf
---

Petakan alarm dan trip panel dengan mencatat peristiwa yang ingin diketahui, perangkat yang melaporkannya, dan cara operator membedakannya. Beri baris terpisah untuk posisi buka atau tutup, kejadian trip, dan alarm yang hanya meminta perhatian. Untuk tiap baris, tetapkan apakah indikasi dibutuhkan di panel, di sistem pemantauan, atau pada keduanya, lalu tentukan bukti penerimaan.

Panduan Schneider Electric *MasterPacT MTZ - MicroLogic X Control Unit User Guide*, DOCA0102EN, halaman PDF 20 dan 77, menjelaskan indikator penyebab trip yang bergantung pada tipe unit kontrol, serta menu riwayat trip yang dibedakan dari riwayat alarm pada contoh perangkat itu. Fitur dan arti status perlu diperiksa untuk model serta konfigurasi yang diajukan. [Panduan MicroLogic X dari Schneider Electric](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0102EN).

Gunakan [panduan utama BlokSeT](/apa-itu-panel-blokset) untuk mengenali konteks rakitan dan [panduan panel listrik](/panel-listrik) bila satu paket meliputi beberapa jenis panel. Panduan ini membantu menyusun daftar sinyal dan bukti per titik, tanpa menentukan logika atau prosedur pengujian yang menjadi kewenangan proyek.

## Mulai dari informasi yang perlu diterima operator

Mintalah pengelola fasilitas menyatakan informasi yang dibutuhkan ketika ada perubahan keadaan. Untuk satu feeder, operator mungkin perlu tahu posisi pemutus, apakah terdapat kejadian trip, dan apakah penyebab tertentu bisa dikenali dari perangkat yang ditawarkan. Tulis peran yang menerima informasi dan apa yang perlu dicatat di setiap keadaan.

Pada fasilitas hipotetis, tim menggunakan istilah alarm untuk semua pesan yang muncul pada layar. Dalam rapat desain, pengelola operasi kemudian meminta informasi status buka yang terpisah dari peristiwa trip. Pemilik paket menyusun dua baris dengan tag perangkat sama dan mendefinisikan keluaran yang perlu diperiksa untuk masing-masing.

Bila operator hanya memerlukan indikasi umum pada layar, tanyakan apakah rincian penyebab masih harus tersimpan di perangkat atau sistem lain. Panduan MicroLogic X menunjukkan bahwa riwayat dan indikator dapat memiliki informasi lebih spesifik menurut tipe unit. Cocokkan keinginan operator dengan apa yang ditawarkan pada model yang benar.

Jika ada fungsi yang belum diputuskan pemilik kebutuhan, beri status terbuka dan tenggat. Sebut apakah yang belum jelas adalah arti sinyal, lokasi penerima atau kebutuhan riwayat. Pertanyaan yang spesifik memudahkan orang yang menyiapkan daftar perangkat dan orang yang mengelola sistem pemantauan menjawab bagian mereka.

## Pisahkan keadaan perangkat dari catatan kejadian

Posisi perangkat menjawab pertanyaan tentang keadaan yang sedang dilaporkan. Riwayat kejadian menjawab pertanyaan tentang apa yang tercatat pada waktu tertentu. Dalam contoh perangkat MicroLogic X, panduan mencantumkan waktu dan tanggal pada riwayat trip serta daftar alarm yang diterangkan terpisah.

Dalam contoh hipotetis, layar operator menunjukkan posisi buka, tetapi daftar titik belum menjelaskan apakah penyebab buka dapat diketahui dari sinyal yang sama. Pengelola paket meminta pemasok menjelaskan cakupan data dan menunjukkan rujukan perangkat. Bila informasi penyebab berasal dari cara baca berbeda, beri baris dan pemilik antarmuka tersendiri.

Tulis teks pesan yang akan dilihat pengguna, atau tunjuk peran yang berwenang menyetujuinya. Jangan memakai satu uraian yang menyatukan beberapa keadaan jika operator perlu mengambil keputusan berbeda. Beri identitas yang sama pada daftar titik, gambar antarmuka, dan daftar pemeriksaan penerimaan.

Bila sebuah kondisi dapat tersimpan setelah keadaan aktual berubah, minta penjelasan tentang arti status yang ditampilkan. Catat waktu kejadian, apakah riwayat diperlukan, serta berkas yang menjadi dasar perilaku yang diharapkan. Pemilik sistem pemantauan dapat menunjukkan cara informasi tersebut akan diterima dan dibandingkan dengan keadaan perangkat.

## Buat matriks sinyal berdasarkan tag

Tabel berikut memakai contoh hipotetis. Kolom fungsi dan bukti harus disesuaikan dengan model, kontrak, serta gambar yang sudah disetujui.

| Titik contoh | Informasi yang dibutuhkan | Penerima | Bukti yang diperiksa |
| --- | --- | --- | --- |
| LV-A / posisi pemutus | Keadaan buka atau tutup | Panel dan layar operasi | Daftar titik dan hasil yang dicatat sesuai keadaan |
| LV-A / trip | Kejadian trip yang disediakan perangkat | Operator fasilitas | Identitas perangkat, rujukan sinyal dan riwayat yang diminta |
| LV-A / alarm | Kondisi yang memerlukan perhatian | Operator yang ditunjuk | Arti pesan dan status yang sesuai kondisi uji |
| LV-A / riwayat | Identitas kejadian dan waktu bila dibutuhkan | Pengelola log proyek | Daftar isi rekaman dan bukti waktu yang dibaca |
| LV-B / antarmuka | Titik yang berpindah antar paket | Pemasok panel dan integrator | Gambar antarmuka dan keputusan tanggung jawab |

Tambahkan kolom kode, revisi, pemilik tindakan dan status. Bila satu titik muncul di beberapa tempat, catat apakah boleh menggunakan nama singkat yang berbeda dan bagaimana pemetaannya. Penguji kemudian dapat mencatat hasil tanpa menebak peristiwa apa yang sebenarnya diamati.

![Kabinet BlokSeT tipe D dengan pintu terbuka](/img/blokset-d-simetri.webp)

*Foto katalog BlokSeT tipe D untuk konteks panel distribusi. Sumber sinyal dan indikasi aktual diterangkan oleh daftar perangkat, dokumen pabrikan dan gambar proyek.*

## Tetapkan batas antara panel dan sistem pemantauan

Untuk setiap titik, catat siapa menyediakan data sampai ke peralihan yang disepakati. Sebut siapa menerima informasi dan siapa yang mengatur uraian atau tampilan di sistem tujuan. Jika pekerjaan melibatkan kabel, perangkat antarmuka atau integrasi perangkat lunak, rujuk pembagian itu pada dokumen kontrak.

Dalam contoh hipotetis, pemasok panel menyediakan indikasi lokal, sementara pemilik sistem pemantauan juga meminta waktu kejadian pada layar. Tim menentukan siapa yang menyediakan antarmuka dan siapa yang menjamin hasil dapat dibaca. Mereka meminta gambar dan daftar titik dengan rujukan yang sama sebelum menilai lingkup pekerjaan.

Periksa pula apakah dua paket sepakat tentang arti sinyal. Istilah yang umum untuk panel bisa dibaca berbeda oleh pengelola sistem. Gunakan contoh hasil yang diharapkan dan minta kedua pihak menyetujui cara menyebutnya pada dokumen penerimaan.

## Susun kriteria uji berdasarkan keluaran

Tentukan bukti yang membuat penguji dapat menyatakan satu baris sesuai. Misalnya, berita acara dapat menunjukkan tag, kejadian yang dinilai, teks yang muncul pada tempat yang disepakati, dan waktu bila diperlukan. Metode pengujian ditetapkan oleh pihak yang berwenang melalui dokumen proyek dan instruksi yang berlaku.

Untuk satu kejadian yang membutuhkan riwayat, mintalah mereka menyebut isi yang akan dicocokkan. Catat apakah laporan perlu menunjukkan kode, waktu, atau uraian penyebab yang disediakan oleh model. Jika hasil berbeda antara indikasi lokal dan layar, beri rujukan untuk masing-masing supaya pemilik paket dapat menelusuri perbedaan.

Tetapkan kondisi kapan pengujian bisa dilaksanakan. Dalam contoh hipotetis, daftar titik telah disetujui tetapi sistem penerima belum siap. Catat pemeriksaan antara yang boleh dilakukan dan pekerjaan yang menunggu kesiapan bersama. Beri tanggung jawab dan tanggal peninjauan untuk tiap butir terbuka.

## Periksa perubahan sebelum matriks dibawa ke lapangan

Ketika perangkat diganti, minta pemasok menunjukkan data alarm, trip atau riwayat yang masih berlaku untuk model baru. Ubah daftar titik berdasarkan keputusan yang resmi dan beri pemberitahuan kepada operator serta pihak integrasi. Simpan padanan sebelum dan sesudah supaya pemeriksa memahami alasan perubahannya.

Pada skenario lain, pemilik fasilitas menambah satu titik yang harus dipantau setelah penawaran disetujui. Catat tag, fungsi, kondisi dan sistem penerima yang diminta. Minta kedua pengelola paket menjelaskan dampak terhadap gambar, perangkat dan kriteria uji sebelum memasukkan perubahan ke dokumen pekerjaan.

Serahkan daftar yang menyebut rujukan untuk setiap hasil serta status yang masih menunggu. Minta seseorang membuka satu baris alarm dan satu baris trip, lalu mencari dokumen yang membedakan keduanya. [Beranda Simetri](/) menyediakan konteks daftar produk bagi pembaca sebelum kembali ke model dan konfigurasi yang dipilih.

## Gunakan daftar yang sama untuk operator dan penguji

Saat daftar titik hampir selesai, minta operator membaca teks pesan untuk satu kejadian hipotetis. Ia harus dapat mengetahui tag perangkat yang dimaksud dan sumber rujukan untuk membaca riwayat jika diperlukan. Penguji menelusuri titik yang sama ke dokumen penerimaan lalu menandai hasil yang wajib diperlihatkan.

Jika hasil yang dibutuhkan belum tersedia saat tahap pertama, beri status sesuai kegiatan yang telah dilakukan. Misalnya, indikasi lokal telah diperiksa sedangkan tampilan jarak jauh masih menunggu kesiapan pihak kedua. Nama status tersebut harus membantu tim memahami tanggung jawab yang masih terbuka.

Ketika matriks sudah diterima, catat tanggal distribusi dan versi gambar. Pastikan perubahan nama titik atau arti kejadian setelahnya melewati proses yang sama dengan keputusan pertama. Dengan rujukan yang terjaga, operator dan penguji dapat menggunakan daftar yang seragam ketika penawaran berpindah ke tahap pelaksanaan.

## Periksa apakah riwayat dan tampilan memakai identitas yang sama

Pada contoh hipotetis, layar operasi menamai pemutus utama sebagai LV-A, sementara aplikasi yang mengumpulkan log menggunakan nomor perangkat dari pemasok. Minta integrator menunjukkan daftar padanan dan pemilik perangkat mengonfirmasi bahwa kedua nama itu menunjuk posisi yang sama. Pertahankan padanan dalam dokumen serah agar operator dapat menghubungkan tampilan dan catatan kejadian.

Apabila riwayat diperlukan di dua lokasi, beri tahu pemilik sistem apa yang perlu tersedia di masing-masing. Pengguna yang berada di panel mungkin membutuhkan informasi untuk identifikasi awal, sedangkan pengelola log perlu menghubungkan kejadian dengan sistem yang lain. Catat keluaran yang disepakati tanpa mengasumsikan semua model menyediakan informasi yang sama.

Mintalah penanggung jawab pengujian menunjukkan rujukan sumber waktu jika catatan waktu merupakan bagian dari kriteria. Simpan metode penilaian yang telah disetujui dan identitas sistem yang mengeluarkan masing-masing catatan. Jika informasi lokal dan jarak jauh berbeda, beri nomor isu untuk menelusuri perbedaan tersebut lewat pihak yang berwenang.

## Bedakan satu kejadian yang tampil sebagai lebih dari satu pesan

Pada skenario hipotetis, satu peristiwa memunculkan status posisi, catatan trip dan pemberitahuan kepada operator. Ketiga baris itu masing-masing menunjukkan informasi berbeda tentang kondisi tersebut. Mintalah pemilik kebutuhan menjelaskan pesan mana yang harus tercatat di tempat yang berbeda dan cara orang mengenali hubungan antarpesan.

Periksa apakah daftar titik menggabungkan beberapa keluaran ke dalam satu baris. Jika keluaran perlu diperiksa secara terpisah, gunakan baris yang memungkinkan peninjau menandai hasil masing-masing. Pada daftar perubahan, hubungkan baris dengan kejadian yang sama melalui nomor referensi agar pemilik dokumen dapat melihat gambaran lengkapnya.

Bila satu pesan memiliki prioritas atau cara eskalasi yang ditentukan pemilik fasilitas, catat siapa yang menyetujui, penerima yang ditunjuk, dan bukti yang akan menunjukkan hasil. Sesuaikan istilah dengan dokumentasi model dan desain integrasi. Pemilik fungsi kemudian dapat menilai apakah keluaran mendukung pekerjaan operasinya.

## Tutup daftar ketika lampiran penerimaan sudah konsisten

Pilih satu titik dan telusuri dari spesifikasi, daftar perangkat dan gambar antarmuka sampai daftar hasil. Minta penerima menyebut pesan yang diharapkan dan rujukan yang menjelaskan perbedaannya dari status lain. Jika hasil uji memakai istilah lama, perbaiki rujukan atau dokumentasikan padanan sebelum arsip ditutup.

Pada contoh hipotetis, sebuah laporan menunjuk kode penerimaan yang berbeda dari matriks terakhir karena perangkat disubstitusi. Pengelola paket meminta kedua dokumen menampilkan padanan dan informasi mengenai model baru. Setelah diperiksa, pemilik operasi menerima satu catatan yang menjelaskan lokasi informasi yang masih relevan.

Berikan versi yang berlaku kepada pengelola fasilitas dan catat item yang masih membutuhkan uji bersama. Untuk setiap item, sebut penanggung jawab, prasyarat dan kriteria penutupan yang sudah disetujui. Dengan format tersebut, bukti alarm dan trip tetap dapat ditelusuri ketika pekerjaan berpindah dari penerimaan ke operasi.

Sebelum menutup daftar, pastikan identitas panel dan perangkat pada laporan cocok dengan gambar akhir. Jika masih ada perbedaan kode, minta pemilik dokumen menuliskan hubungan keduanya dan menyebut revisi yang digunakan.
