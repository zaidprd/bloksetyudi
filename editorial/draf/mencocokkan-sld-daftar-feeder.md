---
title: "Cara Mencocokkan SLD dan Daftar Feeder Panel"
description: "Rekonsiliasi tag, asal, tujuan, dan status feeder antara diagram satu garis dan daftar feeder sebelum dokumen panel BlokSeT dilepas."
slug: mencocokkan-sld-daftar-feeder
cover: /img/blokset-d-simetri.webp
coverAlt: "Kabinet BlokSeT tipe D dengan pintu terbuka"
coverCaption: "Foto katalog BlokSeT tipe D. Tag dan tujuan feeder ditelusuri pada dokumen proyek."
status: draf
---

Cocokkan diagram satu garis atau SLD dengan daftar feeder panel BlokSeT dari dua arah. Mulai dari setiap jalur yang digambar, cari tag dan tujuan pada daftar, lalu kembali dari setiap baris daftar ke lembar diagram. Jika ada selisih, catat kedua revisi dan minta penerbit dokumen menetapkan acuan sebelum daftar dipakai untuk menentukan lingkup atau melepas gambar penataan.

Brosur *BlokSeT Lean* 998-22875352, halaman 12, menempatkan diagram satu garis dalam contoh dokumen desain dan dokumen switchboard. Dokumen proyek perlu menetapkan versi dan ketelitian daftar yang dipakai untuk setiap tahap peninjauan. [Dokumentasi BlokSeT dari Schneider Electric](https://www.se.com/id/id/product-range/820-blokset/).

Panduan ini berfokus pada pembuktian kecocokan antardokumen per tag. Gunakan [panduan utama BlokSeT](/apa-itu-panel-blokset) ketika perlu mengenali keluarga panel dan [panduan panel listrik](/panel-listrik) untuk konteks fungsi perangkat yang muncul pada diagram.

## Ambil dua dokumen dari tahap yang sama

Catat nomor lembar, revisi, tanggal, dan status penerbitan diagram. Lakukan hal yang sama pada daftar feeder. Jika keduanya memakai skema revisi berbeda, minta penerbit mengidentifikasi dokumen yang berlaku bersama melalui catatan distribusi atau keputusan proyek.

Pemeriksaan dapat dimulai saat salah satu berkas masih dalam pembahasan, asalkan kesimpulannya diberi kondisi. Tulis perbedaan mana yang bisa diselesaikan dengan data yang sudah ada dan perbedaan mana yang menunggu keputusan desain. Pertahankan acuan sementara pada lampiran agar pembaca tahu versi yang dipakai saat menilai selisih.

Pada contoh hipotetis, daftar feeder menerima satu tag tambahan sesudah diagram diterbitkan dan sebelum gambar berikutnya siap. Catat nomor tag dan asal instruksi. Permintaan klarifikasi perlu menjelaskan apakah baris boleh dipakai sebagai dasar penawaran sementara serta kapan diagram yang memasukkannya akan terbit.

Tentukan juga bagian dokumen yang berada di luar pemeriksaan saat ini. Jika proyek memiliki beberapa panel pada jadwal yang sama, beri batas tag yang ditinjau dan lembar sumbernya. Dengan begitu, perbedaan yang terlihat pada tahap berikut bisa dijelaskan oleh cakupan dokumen dan keputusan sebelumnya.

## Mulai dari asal, identitas dan tujuan

Ambil satu tag panel sumber pada diagram. Telusuri baris jalur dari sumber ke tujuan yang tertulis, lalu periksa tag feeder, nama beban atau panel tujuan, dan catatan yang menyertai. Masukkan nomor lembar atau koordinat yang memungkinkan pemeriksa lain menemukan jalur itu dengan cepat.

Ketika nama tujuan dan tag memiliki format berbeda, pastikan daftar masih mengacu pada objek proyek yang sama. Sebagai contoh hipotetis, diagram menyebut LP-A dan daftar menulis Panel Lampu A dengan lokasi lantai yang sama. Tanyakan apakah ada daftar padanan penamaan yang sudah disetujui dan catat rujukannya pada tabel rekonsiliasi.

Jika diagram merujuk lembar lain, ikuti rujukannya sebelum mengubah status baris. Satu jalur dapat memiliki kode rujukan gambar dan nama tujuan yang didefinisikan di tempat lain. Bukti kecocokan harus menyebut lembar asal dan lembar lanjutan apabila keduanya diperlukan untuk menelusuri tag.

Jangan mengandalkan urutan baris ketika mencocokkan. Dua kelompok sama-sama berisi enam feeder tetapi bisa memuat objek berbeda akibat penomoran yang berubah. Gunakan tag dan sumber sebagai pasangan pencarian, lalu periksa jumlah sebagai kontrol tambahan setelah pemetaan per tag selesai.

## Susun tabel rekonsiliasi yang bisa diperiksa ulang

Contoh hipotetis berikut menggunakan tag dan lembar fiktif. Isilah rujukan aktual pada proyek dan simpan jawaban dari pihak yang berwenang pada kolom tindak lanjut.

| Tag | Rujukan diagram | Rujukan daftar feeder | Hasil dan tindakan |
| --- | --- | --- | --- |
| F-01 | LV-A, lembar E-01 | LV-A, baris 5 | Tujuan LP-A cocok, simpan revisi yang ditinjau |
| F-02 | LV-A, lembar E-01 | LV-A, baris 6 | Tujuan berbeda, minta penerbit menentukan nama yang berlaku |
| F-03 | LV-A, rujuk E-02 | LV-A, baris 7 | Ikuti lembar rujukan untuk mengonfirmasi penerima |
| F-04 | Belum ditemukan | LV-A, baris 8 | Minta konfirmasi penambahan atau perbaikan daftar |
| F-05 | LV-A, lembar E-02 | Belum ditemukan | Periksa status cadangan dan lingkup penyediaan |

Tambahkan kolom tanggal, pemilik perbaikan dan status. Pemilik gambar dapat menutup rujukan yang hilang, sementara pemilik daftar menyesuaikan uraian setelah keputusan resmi diterima. Jika tindakan memerlukan jawaban dari dua pihak, simpan satu masalah dengan dua keluaran yang harus dilengkapi.

![Deretan kabinet LVMDP Simetri tampak depan](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog LVMDP untuk konteks deret kabinet. Kecocokan feeder dibuktikan melalui tag dan rujukan gambar serta daftar yang berlaku.*

## Lakukan pemeriksaan balik dari seluruh baris daftar

Urutkan daftar menurut panel sumber, lalu cari padanan diagram untuk setiap baris. Fokus awal pada baris yang belum punya nomor lembar dan baris dengan tag ganda. Jika tag yang sama dapat digunakan pada beberapa panel, tanyakan cara proyek membedakannya dan gunakan identitas sumber saat membuat catatan.

Pada contoh hipotetis, dua panel berbeda sama-sama mempunyai F-01. Pecahkan kesamaan itu dengan menulis LV-A/F-01 dan LV-B/F-01 pada lembar kerja. Jika nomor resmi proyek menggunakan bentuk berbeda, catat padanannya tanpa mengganti kode yang muncul pada dokumen sumber.

Setelah pemeriksaan balik, bandingkan jumlah per kelompok dan jelaskan pengecualian. Satu baris daftar bisa mencakup beberapa cabang apabila desain dan daftar memakai tingkat rincian berbeda. Dalam keadaan itu minta penerbit memastikan hubungan antara satu baris dan beberapa rujukan gambar, termasuk arti jumlah yang dipakai untuk pemeriksaan paket.

## Perlakukan cadangan sesuai uraian proyek

Buat catatan tentang cara daftar membedakan posisi yang dialokasikan dan feeder yang memang akan disediakan. Cocokkan istilah dengan diagram dan lingkup tertulis. Bila statusnya belum diketahui, minta penjelasan sebelum daftar dikirim kepada pemasok atau digunakan sebagai dasar perubahan harga.

Contoh hipotetisnya, SLD menulis satu posisi cadangan sedangkan daftar menyebut satu feeder cadangan dengan uraian komponen. Tim proyek perlu meminta penjelasan apakah keduanya menunjuk ruang yang sama dan apa yang harus diserahkan pada tahap pembelian. Uraian yang disepakati kemudian disalin ke berkas yang akan dinilai pemasok.

Periksa perbedaan yang muncul karena suatu feeder dimasukkan dalam fase berikut. Status fase perlu ditulis pada daftar dan rujukan gambar agar jumlah fase awal tidak bercampur dengan rencana tambahan. Mintalah penerbit menyatakan apakah bagian fase berikut masuk sebagai antisipasi atau sebagai lingkup yang harus dihargai sekarang.

## Pisahkan selisih identitas dari selisih teknis

Jika tag cocok tetapi data berbeda, tulis nama data, nilai, satuan, dan kondisi yang dibaca dari masing-masing sumber. Mintalah evaluator menetapkan dokumen yang berlaku serta menilai pengaruh pada gambar, daftar komponen atau penawaran. Simpan nilai lama dan baru di catatan perubahan agar keputusan dapat ditelusuri.

Bila nama tujuan berbeda tapi identitas peralatan ternyata sama, dokumentasikan padanan atau minta konsistensi nama. Penutupan tetap memerlukan dokumen yang dapat dipakai orang yang belum mengikuti pembahasan. Jika identitas tujuan sebenarnya berubah, minta pemilik rancangan menilai pengaruhnya ke pekerjaan paket yang menerima feeder.

Dalam contoh hipotetis, baris F-02 muncul pada dua dokumen dengan tujuan berbeda setelah nomor ruangan diperbarui. Tim menelusuri nomor ruangan, mengecek daftar panel dan meminta penerbit memastikan keduanya mengacu pada panel yang sama. Jawaban ditautkan ke kedua berkas sebelum baris dinyatakan bersih.

## Sampaikan perubahan ke pihak yang memakai daftar

Saat daftar diperbarui, teruskan perbedaan yang berdampak pada pemasok, pengadaan, pengelola gambar ruang atau instalator. Beri nomor revisi dan daftar tag yang terpengaruh. Untuk pertanyaan harga atau lingkup, minta pihak yang menilai mengutip revisi tersebut agar jawabannya bisa dikaitkan dengan perubahan.

Pada contoh hipotetis, satu tag tambahan sudah digambar dengan jelas tetapi belum diterima pemasok yang menyiapkan gambar penataan. Manajer paket meminta pemasok menunjukkan lembar hasil dan posisi yang akan dikaitkan dengan tag baru. Gambar lama tetap tercatat sebagai dasar sebelum perubahan agar selisih versi dapat dijelaskan.

Jika berkas dipakai untuk inspeksi atau penerimaan, minta pihak yang bertugas memeriksa bahwa referensi pada daftar label menunjuk ke tag yang sama. Tujuannya agar satu feeder dapat ditelusuri dari diagram ke daftar dan ke dokumen yang akan dipakai saat barang diperiksa. Simpan penelusuran untuk tag yang berubah dan tag yang tidak berubah sebagai contoh audit.

## Tutup pemeriksaan melalui keputusan per tag

Pada akhir rapat, nyatakan daftar yang sudah cocok, baris yang memerlukan klarifikasi dan perubahan yang harus diterbitkan kembali. Untuk setiap isu terbuka, tulis siapa yang menjawab, dokumen yang akan diperbarui dan kapan review dilakukan. Orang yang menyiapkan penawaran atau gambar bisa melihat dasar yang boleh dipakai untuk tahap berikutnya.

Pilih satu tag yang sebelumnya bermasalah dan telusuri lagi dari sumber hingga tujuan sampai kedua dokumen menunjukkan hasil yang disepakati. Berikan hasil penelusuran kepada pemakai daftar, terutama jika perubahan mengubah lingkup. [Beranda Simetri](/) menyediakan orientasi katalog sebelum pembaca kembali ke gambar dan daftar proyek yang berlaku.

Periksa sekali lagi apakah berkas yang dikirim sesuai status terakhir pada register. Catat tanggal distribusi dan orang yang menerima revisi, lalu simpan padanan antara daftar lama dan daftar yang dipakai. Ketika terjadi perubahan lanjutan, tim dapat mengulang pemeriksaan terhadap tag yang terpengaruh dan memakai riwayat sebelumnya untuk memastikan keputusan tetap konsisten.

## Periksa satu perubahan lintas lembar dari awal sampai akhir

Dalam contoh hipotetis, sebuah feeder untuk panel area layanan dipindah ke panel sumber lain setelah pembagian ruang berubah. Diagram lama masih menunjukkan sumber pertama dan daftar baru sudah memakai sumber kedua. Beri satu nomor masalah yang merujuk kedua sumber, lalu minta penerbit menjelaskan diagram mana yang akan direvisi dan kapan kedua versi bisa dipakai bersama.

Catat pengaruhnya melalui daftar pekerjaan yang sudah memakai tag tersebut. Pemasok panel sumber pertama mungkin sedang menyiapkan daftar komponen, sementara tim yang mengelola panel sumber kedua belum menerima instruksi. Manajer proyek perlu menyampaikan perubahan kepada keduanya dan meminta balasan yang menyebut dokumen serta baris yang terkena.

Jika perubahan ikut mengganti nomor feeder, pertahankan daftar padanan dari tag lama ke tag baru. Lengkapi padanan dengan nomor keputusan, tanggal mulai berlaku, dan rujukan dokumen yang menunjukkan perpindahan. Dengan begitu, pertanyaan dari lembar penawaran lama dapat ditelusuri tanpa menganggap satu jalur dihitung dua kali.

Setelah dokumen terkoreksi, ulangi pemeriksaan dua arah pada panel sumber lama dan baru. Periksa bahwa tag yang dipindah tidak lagi dianggap bagian dari lingkup lama dan dapat ditemukan pada tujuan yang disepakati. Simpan catatan jumlah per sumber agar evaluasi paket bisa menguji perubahan secara terpisah dari pemeriksaan seluruh daftar.

## Gunakan hasil rekonsiliasi saat dokumen berubah lagi

Minta penerbit revisi menyertakan daftar tag yang berubah, termasuk penambahan, penghapusan, dan perpindahan. Petakan setiap perubahan ke status lama dan status baru. Jika satu tag hilang karena penggantian nama, catat padanannya sebelum menarik kesimpulan tentang pengurangan lingkup.

Ketika penerima dokumen berada di beberapa paket, tetapkan siapa yang menerima salinan untuk koordinasi dan siapa yang menerima versi resmi untuk tindakan. Simpan catatan distribusi dengan nomor revisi yang jelas. Cek satu paket yang menjawab klarifikasi untuk memastikan mereka mengutip versi baru dan menyebut semua tag yang dirujuk.

Terakhir, catat kapan pemeriksaan berikut akan dilakukan, misalnya sebelum penerbitan gambar penataan atau setelah perubahan daftar beban. Beri penanggung jawab untuk memeriksa ulang tag yang terbuka. Dengan demikian rekonsiliasi berlanjut saat desain berkembang dan tetap menghasilkan daftar keputusan yang bisa ditelusuri.
