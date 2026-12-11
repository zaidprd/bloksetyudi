---
title: "Perbedaan ACB dan MCCB untuk Pembaca Tender"
description: "Baca perbedaan ACB dan MCCB dari kelas perangkat, lalu cocokkan posisi, kode, unit trip, dan opsi sebelum mengevaluasi penawaran."
slug: acb-mccb-untuk-pembaca-tender
cover: /img/blokset-d-simetri.webp
coverAlt: "Kabinet panel BlokSeT tipe D dengan pintu terbuka"
coverCaption: "Foto katalog Tipe D sebagai konteks rakitan. Identitas ACB dan MCCB contoh mengikuti dokumen Schneider."
status: draf
---

ACB adalah *air circuit breaker*, sedangkan MCCB adalah *moulded-case circuit breaker*. Perbedaan kelas ini membantu membaca singkatan pada tender, tetapi evaluasi perlu dilanjutkan sampai kode model, posisi pada diagram, konfigurasi, unit trip dan bukti yang sesuai. Jika tender hanya meminta ACB atau MCCB tanpa data posisi, mulailah dengan meminta pemilik desain menjelaskan tugas pemutus di titik tersebut.

Panduan Schneider Electric *Electrical Installation Guide 2018*, halaman PDF 286, menunjukkan contoh Compact NSX sebagai pemutus tipe industri pada Gambar H25 dan Masterpact sebagai contoh ACB pada Gambar H26. Halaman itu juga membahas MCCB dan penggunaan ACB dalam panel utama. Contoh produk membantu mengenali kelas perangkat, sementara kesesuaiannya dinilai pada model dan desain yang diajukan. [Panduan instalasi listrik Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Halaman Schneider Indonesia mengidentifikasi MasterPact MTZ sebagai keluarga ACB, sementara halaman C16H3TM160 menyebut varian ComPacT NSX160H dengan unit trip TMD 160 A dan tiga kutub. Kedua rujukan dapat digunakan untuk belajar membaca identitas produk pada tingkat yang berbeda. [MasterPact MTZ dari Schneider Electric](https://www.se.com/id/id/product-range/63545-masterpact-mtz/) · [ComPacT NSX160H C16H3TM160](https://www.se.com/id/id/product/C16H3TM160/).

Gunakan [panduan utama BlokSeT](/apa-itu-panel-blokset) serta [panduan panel listrik](/panel-listrik) untuk konteks rakitan distribusi. Artikel ini berfokus pada apa yang harus ditanyakan ketika ACB atau MCCB muncul di spesifikasi, BOQ dan penawaran.

## Temukan tugas pemutus pada diagram

Ambil satu tag pemutus dari diagram satu garis dan periksa hubungannya dengan sumber serta peralatan yang dilayani. Tulis apakah tag menunjuk posisi masuk, keluar, atau posisi lain yang dijelaskan proyek. Setelah itu, buka daftar perangkat untuk mencocokkan nama, kelas dan konfigurasi yang dipersyaratkan.

Dalam contoh hipotetis, gambar menyebut pemutus di posisi masuk panel utama, sementara BOQ hanya menulis satu ACB. Di gambar lain, keluaran utama menuju area pengemasan dicatat sebagai pemutus tanpa jenis. Tim menanyakan kelas perangkat dan posisi mana yang menjadi persyaratan kontrak supaya jawaban pemasok mengacu pada titik yang benar.

Pada pembahasan awal, beberapa informasi mungkin masih menunggu studi dan keputusan desain. Catat data yang tersedia, lalu sebut orang yang akan menetapkan nilai dan kondisi yang belum ada. Dengan daftar per tag, tim dapat meninjau satu posisi tanpa mengambil asumsi dari posisi lain.

Jika satu penawaran menuliskan kode tetapi tidak menyebut tag, mintalah daftar padanan ke diagram. Model yang sama bisa muncul pada beberapa posisi yang memiliki kebutuhan berbeda. Pemetaan perangkat ke tag menolong pengadaan memahami aksesori, dokumen dan harga yang masuk pada setiap posisi.

## Identifikasi lingkup model di balik singkatan

Tanya apakah kode pada penawaran sudah mencakup unit trip dan konfigurasi yang dibutuhkan. Halaman C16H3TM160 menunjukkan cara satu kode produk dapat memiliki uraian unit trip dan jumlah kutub yang spesifik. Untuk kode lain, bukalah rujukan model yang sesuai sebelum menyalin atribut ke daftar evaluasi.

Jika penawaran ACB menyebut keluarga, mintalah kode varian, opsi pemasangan yang dinilai dan peralatan pendukung yang termasuk pada paket. Beri kolom terpisah untuk informasi yang harus dibuktikan pada saat tender serta informasi rinci yang akan diterima pada submittal. Sebut dasar yang digunakan bila proyek mengizinkan tahap berbeda.

Dalam contoh hipotetis, penawaran pertama menulis MCCB dengan jumlah kutub tetapi tidak merinci unit trip. Penawaran kedua menulis kode lengkap, namun belum mengaitkan model dengan tag diagram. Tim meminta kelengkapan berbeda dari kedua pihak agar kedua jawaban bisa dinilai memakai data yang sama.

Apabila ada substitusi tipe atau konfigurasi, catat persyaratan awal dan apa yang diajukan. Penanggung jawab teknis perlu menilai pengaruhnya terhadap fungsi, koordinasi dan penataan rakitan. Jangan mengubah status kelengkapan hanya karena nama model terlihat dekat dengan model awal.

## Susun daftar periksa untuk satu posisi

Contoh berikut memakai posisi rekaan dan merangkum dokumen yang perlu dicocokkan. Isi teknis aktual harus mengikuti sistem dan penawaran proyek.

| Data yang dicari | Bukti pembanding | Pertanyaan ke pemasok |
| --- | --- | --- |
| Tag dan posisi | Diagram satu garis dan jadwal panel | Pemutus mana yang dimaksud dan di mana letaknya? |
| Kelas serta kode | Penawaran dan lembar resmi model | Model lengkap mana yang dipakai? |
| Unit trip dan kutub | Lembar data konfigurasi yang diajukan | Bagian apa yang sudah termasuk? |
| Kondisi dan rating | Spesifikasi, lembar resmi, serta studi | Kondisi apa yang berlaku untuk besaran yang dinyatakan? |
| Penataan dan akses | Gambar panel sesuai konfigurasi | Apa kebutuhan ruang, identitas, dan akses pada usulan? |
| Opsi dan dokumentasi | Daftar pasokan dan register submittal | Bukti dan perlengkapan apa yang diterima? |

Berikan kolom status dan pemilik jawaban pada tabel yang dipakai pengadaan. Gunakan rujukan yang dapat dicari, misalnya nomor halaman, tag atau identitas dokumen. Jika satu pertanyaan melibatkan perancang dan pemasok, catat siapa memberi kebutuhan dan siapa memberi bukti model.

![Deretan kabinet LVMDP Simetri dilihat dari depan](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog LVMDP Simetri sebagai konteks panel distribusi. Kelas dan konfigurasi pemutus ditelusuri melalui kode, gambar dan lembar data.*

## Cocokkan rating perangkat dengan kondisi yang ditetapkan

Tulis tegangan, besaran dan satuan sebagaimana dinyatakan pada dokumen resmi. Lalu periksa apakah data merujuk pada kondisi yang sama dengan pertanyaan tender. Untuk kombinasi pemutus yang perlu dievaluasi, minta bukti koordinasi sesuai pasangan serta konfigurasi yang disebut.

Pada contoh hipotetis, dua perangkat diajukan untuk posisi berbeda dengan satuan arus yang sama. Peninjau mengidentifikasi arus nominal, data pemutusan dan kondisi berlakunya sebelum mencatat status. Dengan memisahkan kolom, keputusan dapat ditelusuri saat seseorang membuka lembar produk dan diagram beberapa minggu kemudian.

Periksa persyaratan rakitan pada berkas yang sesuai dengan tag panel. Jika penawaran hanya menyajikan identitas dan data pemutus, catat bagian mana yang sudah bisa dinilai dan mintalah bukti terpisah untuk rakitan yang perlu diperiksa. Nomor keputusan dapat mengikat keduanya tanpa mencampur objek yang dibuktikan.

## Tanyakan opsi pemasangan dan fungsi tambahan

Bila penawaran mencantumkan pilihan pemasangan, minta dokumen menunjukkan opsi mana yang diajukan dan bagaimana posisi itu digambarkan pada rakitan. Periksa rujukan ruang, dokumen akses, dan bagian yang harus disampaikan kepada pengguna akhir. Kebutuhan pekerjaan lokasi ditetapkan dari gambar serta instruksi yang berlaku untuk konfigurasi tersebut.

Tanyakan fungsi tambahan yang diminta dalam spesifikasi, misalnya status yang perlu diteruskan ke sistem pemantauan atau dokumen yang harus tersedia bagi penguji. Berikan daftar fungsi yang sama kepada peserta tender. Minta pemasok menunjukkan perangkat dan aksesori yang memasok setiap fungsi beserta pihak yang mengerjakan bagian di luar panel.

Pada contoh hipotetis, ringkasan penawaran menulis satu pemutus lengkap, sementara daftar sinyal belum menunjukkan cara statusnya ditangani. Tim pengadaan meminta rujukan dari lembar perangkat, daftar aksesori dan gambar antarmuka. Bukti dikaitkan ke tag sehingga penawaran serta register submittal dapat ditinjau bersama.

## Periksa usulan penggantian dengan dasar yang sama

Misalkan satu pemutus aktual berubah setelah pemasok meninjau jadwal. Catat model semula, kode usulan, alasan, dan dokumen yang mengikat tag. Perancang meninjau fungsi, data kelistrikan, bukti koordinasi dan kebutuhan penataan sebelum keputusan diambil.

Untuk setiap perubahan, minta pemasok menyatakan dokumen mana yang diperbarui dan apakah pekerjaan lain ikut terpengaruh. Jika data aksesori muncul pada satu lembar tetapi belum ada pada gambar, tandai keduanya yang perlu diselaraskan. Gunakan satu nomor perubahan agar pemeriksa dapat membuka jawaban teknis dan dampak lingkup lewat rujukan yang sama.

Dalam skenario hipotetis lain, pemasok mempertahankan tulisan ACB tetapi menawarkan varian berbeda. Pengadaan meminta rujukan bukti baru karena tulisan kelas belum memberi identitas konfigurasi. Keputusan akhir dapat mencantumkan model yang dipilih, syarat yang diterima dan dokumen yang akan dipakai pada penerimaan.

## Tutup penilaian melalui rujukan tag

Sebelum menerbitkan persetujuan, pilih satu tag dan telusuri sampai lembar data, gambar penataan serta daftar pasokan. Minta satu pembaca baru menunjukkan kode dan menjelaskan pekerjaan atau aksesori apa yang tercakup. Jika jawaban hanya tersedia dalam notulen, masukkan rujukan yang mengikat pada dokumen yang akan diteruskan.

Buat ringkasan untuk setiap posisi yang mencantumkan kelas, identitas perangkat, bukti dan status tindakan. Tetapkan siapa yang meninjau ulang jika model, kondisi sistem atau konfigurasi rakitan berubah. [Beranda Simetri](/) memberi orientasi katalog sebelum pembaca membuka dokumen teknis dari perangkat yang diajukan.

## Bedakan pengenalan kelas dari status pemenuhan

Pada satu contoh hipotetis, dua peserta menawarkan keluarga pemutus dari kelas yang sama, tetapi uraian rincinya memakai dasar berbeda. Satu peserta menyertakan beberapa aksesori sebagai standar, sementara peserta lain memerlukan pilihan dalam daftar terpisah. Mintalah rincian per posisi agar evaluasi fungsi dan lingkup tidak mengandalkan singkatan pada penawaran.

Bila suatu kebutuhan masih belum disediakan perancang, beri status yang bisa diteruskan ke rapat berikutnya. Nyatakan data yang ditunggu, siapa yang menutupnya, dan dokumen mana yang akan berubah saat jawaban diterima. Setelah keputusan keluar, bandingkan jawaban pemasok pada kode dan kondisi yang telah dipastikan.

Pada saat serah dokumen, catat pemutus mana yang sudah dinilai untuk kebutuhan proyek dan model mana yang masih berstatus usulan. Simpan rujukan yang bisa dibuka oleh orang yang akan memeriksa barang. Dengan demikian, keputusan tentang kelas perangkat tetap terkait pada model dan bukti yang disepakati.

## Cocokkan berkas teknis dan baris harga pada satu contoh

Dalam contoh hipotetis, panel utama memiliki satu posisi yang meminta perangkat dengan fungsi pemantauan, sementara dua posisi lain hanya memerlukan fungsi yang sudah dijelaskan pada gambar. Penawaran memuat satu jumlah total untuk semua pemutus. Mintalah pemasok menunjukkan kode, unit trip, opsi dan perlengkapan untuk tiap posisi agar pembaca dapat melihat baris mana yang menjawab kebutuhan tambahan.

Jika kode yang sama muncul pada dua posisi, periksa apakah satu set opsi berlaku untuk keduanya. Sebagian dokumen dapat memakai kode yang hanya menunjuk perangkat utama dan menulis perlengkapan di lembar lain. Buat padanan antara kode, tag serta lampiran pasokan supaya pengadaan dapat memasukkan lingkup dengan benar.

Pada pemeriksaan akhir, minta orang yang menilai harga menyebut posisi yang dirujuk penawaran dan bukti bagi setiap tambahan. Jika mereka menemukan aksesori yang belum jelas, kembalikan pertanyaan ke matriks fungsi. Tulis apakah jawabannya mengubah jumlah, mengubah konfigurasi, atau hanya memperjelas dokumen.

## Persiapkan tinjauan ulang saat kondisi proyek berubah

Bila desain ruang diperbarui setelah penawaran keluar, catat perubahan dimensi dan batas pekerjaan yang perlu diperiksa terhadap gambar rakitan. Tim kemudian meminta pemasok mengidentifikasi bagian mana dari penawaran dan bukti model yang tetap dapat digunakan. Rujukan tersebut harus mengikuti revisi gambar yang diterbitkan proyek.

Dalam contoh hipotetis, satu perangkat telah disetujui sebagai kandidat pada gambar awal, tetapi daftar aksesori baru memasukkan permintaan tambahan dari pemilik fasilitas. Pengadaan meminta pengaruhnya terhadap harga dan jadwal, sementara penanggung jawab desain memeriksa gambar dan fungsi. Catatan keputusan menunjukkan siapa menutup pertanyaan sebelum konfigurasi akhir diserahkan.

Terakhir, beri tanggal pada versi daftar yang akan diteruskan ke tim penerimaan. Bila satu jenis perangkat masih bergantung pada rilis dokumen, tulis kondisi yang dibutuhkan serta pemiliknya. Pemeriksa dapat membandingkan barang dan dokumen tanpa melacak percakapan lama selama tender.

Jika konfigurasi disetujui bersyarat, cantumkan berkas yang akan menutup syarat dan tanggal peninjauan. Kirim keputusan tersebut bersama daftar perangkat kepada pihak yang mengelola tahap berikutnya.
