---
title: "Arus Nominal Panel dan Frame Pemutus"
description: "Bedakan arus nominal rakitan, data busbar, frame pemutus, unit trip, dan setelan saat membaca penawaran panel BlokSeT."
slug: arus-nominal-panel-dan-frame-pemutus
cover: /img/blokset-d-simetri.webp
coverAlt: "Kabinet panel BlokSeT tipe D dengan pintu terbuka"
coverCaption: "Foto katalog Tipe D untuk konteks rakitan. Data frame dan arus rakitan dirujuk dari dokumen model."
status: draf
---

Saat penawaran panel BlokSeT mencantumkan angka ampere, cari nama objek yang dimaksud. Arus nominal rakitan, rating busbar, frame pemutus, rating unit trip dan setelan proteksi perlu ditulis pada baris masing-masing. Jika penawaran hanya menunjukkan angka frame di bagian pemutus, mintalah data nominal rakitan yang diajukan beserta kondisi dan bukti yang mendukungnya.

Pada *Electrical Installation Guide 2018*, halaman PDF 287, Gambar H27 menunjukkan contoh Schneider Compact NSX630N dengan frame 630 A dan unit Micrologic berating 400 A. Gambar yang sama mencantumkan setelan Ir sebesar 360 A untuk contoh tersebut. Angka ini menjelaskan cara membaca dokumen model dan konfigurasi yang disebut, sementara penetapan setelan proyek mengikuti kajian dan persetujuan perancang. [Panduan instalasi listrik Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Brosur Schneider *BlokSeT Lean* 998-22875352 halaman 16 juga menyajikan data busbar utama dan busbar distribusi pada baris terpisah. Gunakan [panduan utama BlokSeT](/apa-itu-panel-blokset) atau [panduan panel listrik](/panel-listrik) bila ingin mengenali konteks keluarga panel sebelum membaca dokumen. Pembahasan di sini membantu tim menelusuri setiap angka ampere ke tag, objek, serta bukti yang tepat. [Dokumentasi BlokSeT Schneider Electric](https://www.se.com/id/id/product-range/820-blokset/).

## Tanyakan arus yang dimaksud pada tiap lembar

Mulai dari diagram dan spesifikasi. Tulis besaran yang diminta pada tag panel, dokumen acuan dan kondisi yang menyertainya. Jika dokumen menulis angka di sebelah nama perangkat tanpa definisi, mintalah pembuat dokumen menunjukkan apakah angka tersebut merujuk kebutuhan titik, arus rakitan, atau salah satu parameter pemutus.

Pada contoh hipotetis, BOQ menyebut arus pada baris panel, sementara penawaran hanya mengulang angka pada kode pemutus utama. Pembaca perlu mencari pernyataan tentang rakitan yang diajukan. Permintaan klarifikasi dapat menyebut tag panel, baris BOQ, serta jenis bukti yang diminta agar pemasok menjawab objek yang benar.

Lakukan hal yang sama pada busbar utama dan bagian distribusi. Jika tabel memisahkan objek, catat identitas masing-masing dan rujuk dokumen konfigurasi yang menunjukkan bagian yang dinilai. Data dari satu baris tidak langsung menjawab kebutuhan pada bagian yang berbeda.

Simpan kondisi yang ditulis di dekat angka. Pada penawaran yang mencakup beberapa pilihan, minta pemasok menjelaskan relevansi setiap nilai bagi konfigurasi yang akan dibuat. Dengan tabel yang menunjukkan objek dan kondisi, tim dapat meninjau penawaran tanpa menebak mana angka ringkasan yang mengikat.

## Baca frame, unit trip dan Ir dari urutan yang sama

Salin kode pemutus dan tag posisinya pada diagram. Cari baris frame, data unit trip, lalu informasi setelan atau rencana yang akan diperiksa. Jika dokumen hanya memberi kode keluarga, mintalah pemasok menunjuk identitas model serta konfigurasi yang benar sebelum data digunakan.

Contoh NSX630N dalam Gambar H27 memungkinkan pembaca melihat tiga angka ampere pada satu gambar. Angka 630 A merujuk kepada frame, 400 A pada unit yang dicontohkan, dan 360 A pada Ir untuk konfigurasi tersebut. Pada proyek, masing-masing angka harus memiliki sumber dan status penilaian, termasuk kondisi serta rujukan dokumen yang menyertainya.

Jika konfigurasi unit trip belum diputuskan pada tahap tender, beri status yang bisa diteruskan ke submittal. Tulis data apa yang perlu diterima, kriteria yang dinilai serta pihak yang mengesahkan keputusan. Dengan demikian frame yang sudah ditawarkan tetap tercatat sambil menunggu dokumen yang diperlukan untuk membahas proteksi.

Dalam contoh hipotetis, dua penawaran mencantumkan frame sama tetapi memiliki uraian unit trip berbeda. Tim meminta kode dan dokumen untuk masing-masing, lalu memeriksa dampaknya terhadap kebutuhan yang dinyatakan perancang. Status pemenuhan mengikuti bukti konfigurasi dan kondisi proyek setelah perbedaan itu diselesaikan.

## Simpan angka pada matriks berdasarkan objek

Tabel berikut memakai dua dokumen yang sudah diperiksa dan beberapa baris untuk verifikasi proyek. Ganti kolom penawaran dengan data yang benar untuk tag yang dinilai.

| Objek | Contoh informasi yang dicari | Rujukan untuk pemeriksaan |
| --- | --- | --- |
| Sistem proyek | Kebutuhan arus pada lokasi yang ditetapkan | Studi, spesifikasi dan revisi diagram |
| Rakitan panel | Arus nominal rakitan yang ditawarkan dan kondisi | Dokumen konfigurasi dan bukti yang berlaku |
| Busbar utama atau distribusi | Rating untuk bagian busbar yang dinamai | Tabel pabrikan dan rujukan konfigurasi |
| Frame pemutus | 630 A pada contoh Compact NSX630N | Electrical Installation Guide, Gambar H27 |
| Unit trip | 400 A pada contoh Micrologic di Gambar H27 | Data unit dan identitas yang dipakai |
| Ir | 360 A pada konfigurasi contoh H27 | Dokumen setelan dan persetujuan desain aktual |

Tambahkan nama penanggung jawab dan status bukti pada tiap baris. Jika satu angka belum dapat dihubungkan ke dokumen, nyatakan bagian yang harus dilengkapi dan siapa yang dapat menjawab. Gunakan format yang sama untuk pemasok berbeda supaya hasil bisa diperiksa secara konsisten.

![Deretan kabinet panel LVMDP Simetri dengan pintu tertutup](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog LVMDP Simetri untuk konteks panel distribusi. Besaran rakitan dan perangkat mengikuti dokumen teknis untuk konfigurasi yang diajukan.*

## Periksa kecocokan informasi antarberkas

Telusuri satu tag dari gambar menuju daftar perangkat dan lembar penawaran. Ketika angka berubah dari satu dokumen ke dokumen lain, cari apakah keduanya menamai objek dan jenis besaran yang sama. Jika berbeda, simpan keduanya pada baris yang tepat dan beri rujukan agar peninjau berikutnya dapat memahami konteks.

Pada contoh hipotetis, ringkasan harga menulis satu angka untuk panel, sedangkan gambar menunjukkan angka lain pada pemutus masuk. Tim membawa kedua revisi kepada evaluator dan meminta pemilik penawaran mengaitkan bukti masing-masing. Evaluator kemudian memutuskan apakah data yang telah ada cukup untuk objek yang diperiksa.

Tanyakan juga apakah kondisi yang dicantumkan pada dokumen sesuai dengan kebutuhan proyek. Panduan Schneider di halaman 287 menyebut suhu sekitar yang dinyatakan pabrikan saat mendefinisikan In pemutus. Jika kondisi pemakaian berbeda, mintalah penanggung jawab teknis merujuk dokumen yang berlaku dan menunjukkan hasil kajian terkait perangkat yang diajukan.

## Tangani asumsi yang berubah sebelum pesanan

Dalam skenario hipotetis, spesifikasi proyek diperbarui sesudah satu pemasok memilih perangkat. Mintalah evaluasi menunjukkan apakah yang berubah adalah kebutuhan sistem, konfigurasi rakitan, unit trip atau persyaratan setelan. Dengan identitas yang jelas, pemasok dapat menerbitkan jawaban yang mengubah baris yang memang terdampak.

Jika pemasok mengajukan kode pengganti, minta mereka menyebut bagian yang sama dan bagian yang berubah dari penawaran awal. Cocokkan usulan terhadap kebutuhan terbaru dengan lembar bukti yang berlaku untuk kode itu. Perbarui matriks dan simpan rujukan revisi agar keputusan dapat dibaca kembali pada tahap submittal.

Pada pembahasan harga, pisahkan pengaruh perubahan perangkat dan pengaruh perubahan lingkup rakitan. Minta peserta memberi rujukan penawaran dan gambar yang menunjukkan apa saja yang ikut berubah. Jika satu pengaruh masih belum dikonfirmasi, beri status dan tenggat sebelum penilaian paket ditutup.

## Tutup pemeriksaan melalui satu jejak bukti

Minta peninjau memilih satu angka dari matriks dan menunjukkan apa yang diwakilinya. Ia perlu bisa menemukan model atau tag, kondisi dan dokumen yang mendukung angka tersebut. Lakukan hal yang sama untuk satu angka penawaran rakitan agar identitasnya tidak bergantung pada data pemutus saja.

Setelah pembahasan selesai, catat keputusan, bukti yang diperiksa serta kondisi yang akan membuka kembali keputusan itu. Serahkan daftar pada orang yang akan memeriksa gambar atau dokumen akhir. [Beranda Simetri](/) menyediakan konteks katalog sebelum pembaca kembali ke model dan dokumen spesifik proyek.

## Uji apakah ringkasan mudah dibaca di rapat tender

Dalam contoh hipotetis, daftar awal mempunyai tiga kolom yang semuanya berjudul arus. Tim mengganti judul kolom agar menyebut frame, unit trip, dan arus rakitan yang diajukan. Mereka juga menambahkan kolom rujukan dan kondisi karena dua angka dicatat tanpa menyebut dokumen modelnya.

Untuk menilai hasil, minta satu orang dari tim pengadaan mengambil angka yang muncul di ringkasan dan menunjukkan tempatnya pada berkas resmi. Bila ia hanya menemukan rating unit trip sementara pertanyaan meminta arus rakitan, catat bukti yang masih dibutuhkan dan siapa yang mengonfirmasinya. Setelah dokumen diperbaiki, lakukan penelusuran singkat dari awal.

Jaga ringkasan tersebut apabila satu dokumen direvisi setelah rapat. Teruskan versi terbaru kepada peninjau teknis dan pengelola submittal, lalu tunjukkan baris yang berubah. Dengan rujukan yang terjaga, keputusan dapat diikuti tanpa membuka percakapan lama untuk menebak arti angka tersebut.

## Tinjau angka yang hanya muncul di catatan katalog

Pada contoh hipotetis, lembar penawaran menyertakan brosur dengan rentang data produk serta gambar singkat yang belum menyebut semua kondisi. Evaluator menandai baris brosur yang relevan dan meminta pemasok menunjukkan bagian rakitan yang tercakup. Jika dokumen berisi nilai maksimum untuk keluarga produk, simpan keterangan itu dan mintalah nilai yang benar-benar ditawarkan.

Bandingkan cara kedua perusahaan menulis data. Salah satu mungkin memberi tabel arus pada lampiran teknis, sedangkan yang lain menaruh nilai pada daftar material. Mintalah masing-masing menghubungkan angka ke tag dan objek sehingga tim bisa menilai keduanya menggunakan definisi yang sama.

Jika bukti rakitan diperoleh setelah gambar lebih rinci tersedia, tulis syarat itu pada register. Beri waktu dan pemilik keputusan untuk memeriksa dokumen tersebut, serta hubungkan hasilnya dengan pekerjaan yang menunggu. Dengan begitu, persetujuan awal dan pemeriksaan akhir dapat dilihat sebagai dua tindakan yang saling terkait.

Periksa kembali apabila publikasi pabrikan direvisi atau kode pada penawaran berubah. Simpan nomor dokumen yang dipakai saat keputusan dan catat bukti yang diajukan sebagai pengganti. Peninjau dapat membuka versi yang benar tanpa mengandalkan judul brosur yang mungkin sama pada beberapa edisi.

## Susun pertanyaan untuk pemasok dan perancang

Pertanyaan untuk perancang dapat meminta penetapan kebutuhan arus bagi satu tag, kondisi operasi yang sedang dinilai, atau kajian yang akan menjadi rujukan. Pertanyaan untuk pemasok dapat meminta kode frame, identitas unit trip, data rakitan, dan kondisi yang berlaku. Pisahkan pertanyaan menurut pihak yang dapat menjawab agar peserta tender tidak diminta menebak maksud desain.

Pada contoh hipotetis, penawaran menampilkan unit baru karena daftar pemutus direvisi. Pengadaan meminta pemasok menandai halaman yang menunjukkan kode serta data unit, lalu meminta perancang meninjau apakah data yang dipakai pada kajian sebelumnya masih berlaku. Hasil kedua pihak dicatat di bawah nomor perubahan yang sama.

Jika penawaran menyebut bahwa setelan akan diselesaikan dalam pekerjaan lanjutan, catat dokumen yang harus tersedia sebelum penilaian tersebut dilakukan. Sebut siapa yang memegang kajian dan siapa yang menyiapkan data model serta konfigurasi. Berikan rujukan pada register agar pertanyaan itu terlihat ketika submittal diterima.

## Periksa keluaran sebelum menyerahkannya kepada tim berikut

Penerima paket perlu menemukan nilai nominal yang benar, pemutus yang dipilih, dan status dokumen proteksi saat ini. Lampirkan daftar yang menghubungkan ketiganya dengan tag serta revisi yang disetujui. Jika ada kesepakatan yang belum tercermin pada lembar harga atau gambar, beri pemilik untuk memperbaruinya sebelum kegiatan terkait.

Gunakan satu contoh hipotetis terakhir untuk menguji hasil penutupan. Ketika pemutus diganti di satu posisi, minta pemeriksa menunjukkan baris frame yang berubah, dokumen unit trip yang relevan, serta status bukti rakitan yang dipakai. Jika ada bagian yang memerlukan pemeriksaan ulang, catat alasannya dan beri nama dokumen yang akan menjadi acuan.

Simpan versi ringkasan yang benar-benar diserahkan kepada penerima dan catat tanggalnya. Bila data pada proyek berubah kemudian, daftar tersebut dapat memberi titik awal untuk menemukan perbedaan dan menetapkan kembali orang yang harus memeriksanya.
