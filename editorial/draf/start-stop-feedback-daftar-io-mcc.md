---
title: "Sinyal Start, Stop, dan Feedback pada Daftar I/O MCC"
description: "Susun baris I/O MCC yang membedakan perintah start dan stop dari konfirmasi, dengan tag, sumber, penerima, serta bukti uji."
slug: start-stop-feedback-daftar-io-mcc
cover: /img/blokset-mf.webp
coverAlt: "Foto katalog kabinet BlokSeT Mf tampak depan"
coverCaption: "Foto katalog BlokSeT Mf untuk konteks MCC. Daftar I/O mengikuti konfigurasi perangkat dan sistem proyek."
status: draf
---

Pada daftar I/O MCC, tulis perintah start dan stop terpisah dari umpan balik atau *feedback* yang dipakai untuk mengonfirmasi kondisi motor. Setiap baris perlu menjelaskan arah sinyal, siapa yang mengirim dan menerima, serta makna hasil yang akan diperiksa. Jika satu kolom menggunakan kata aktif, tetapkan apakah kata itu merujuk pada permintaan, kondisi perangkat, atau hasil yang dilihat oleh operator.

Panduan Schneider Electric *TeSys T LTMR Motor Management Controller Modbus Communication Guide*, DOCA0130EN-03, halaman PDF 47 dan 61, menampilkan status *motor running* dan perintah *motor run forward* sebagai data berbeda pada perangkat yang dibahas. Gunakan sumber ini untuk memahami cara membaca identitas data. Ketersediaan dan integrasi titik pada MCC aktual perlu diperiksa untuk model serta konfigurasi proyek. [Panduan TeSys T LTMR dari Schneider Electric](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0130EN).

Lihat [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik) untuk konteks jenis rakitan. Fokus artikel ini adalah menyusun daftar yang dapat digunakan oleh pemasok, integrator dan pemeriksa. Logika kendali dan prosedur pengujian ditetapkan oleh pihak proyek yang berwenang.

## Tulis arti perintah sebelum menentukan nama titik

Ambil satu motor dari daftar dan tulis dari mana perintah berasal, ke arah mana informasi berjalan, serta keadaan yang diminta. Sebuah permintaan start menerangkan tindakan yang diminta oleh sumber kendali, sedangkan konfirmasi perlu menyebut keadaan yang benar-benar dilaporkan. Gunakan kata yang dapat dipahami oleh orang yang melihat daftar tanpa hadir di rapat desain.

Dalam contoh hipotetis, ruang kendali mengirim permintaan untuk motor M-01. Operator juga membutuhkan informasi bahwa motor sedang berjalan menurut sumber yang disetujui. Tim membuat dua baris dengan arah berbeda dan menautkan keduanya ke tag motor pada gambar.

Saat proyek meminta stop, sebut siapa yang memberikan permintaan dan siapa yang harus menerima hasil. Jika ada beberapa sumber perintah, minta pemilik desain menuliskan keadaan yang dinilai dan referensi yang berlaku. Daftar I/O dapat menyimpan identitas serta fungsi yang sudah disepakati dengan merujuk dokumen desain.

Gunakan satu padanan bila sistem lain menyimpan nama titik dengan format berbeda. Dalam contoh hipotetis, pemasok menyebut perintah berdasarkan nomor unit, sementara integrator memakai nama mesin. Keduanya dapat ditautkan ke tag proyek tanpa mengubah rujukan asli yang dibutuhkan pemeriksa.

## Tentukan arti umpan balik dan sumber yang dipercaya

Mintalah penanggung jawab desain menunjukkan sumber yang memberi konfirmasi berjalan atau berhenti untuk motor yang dinilai. Jelaskan apakah data berasal dari keadaan perangkat, pengamatan pada proses, atau informasi lain yang memang dipilih. Catat arti keluaran dalam daftar agar operator paham keadaan apa yang ditunjukkan.

Panduan TeSys T memberi contoh status yang memiliki definisi pada halaman tertentu. Jika model lain diajukan, minta dokumen resmi yang menerangkan makna datanya. Jangan menganggap kata yang sama pada dua perangkat selalu menyatakan kondisi yang sama tanpa membaca rujukan.

Dalam contoh hipotetis, satu daftar mencatat keluaran dari sistem perintah sebagai berjalan, padahal pengguna membutuhkan konfirmasi dari perangkat. Tim memisahkan dua arti tersebut pada daftar dan meminta pemasok menunjukkan data yang dapat diterima. Operator kemudian menilai apakah hasil yang tersedia menjawab kebutuhan yang disebut dalam dokumen.

Bila sementara waktu data belum tersedia, beri status yang sudah disetujui dan nama pihak yang akan melengkapi. Apabila arti konfirmasi belum ditentukan, minta pemilik fungsi memberi contoh keadaan yang perlu dipahami dan bukti yang akan digunakan untuk menilainya.

## Gunakan tabel I/O per tag

Tabel berikut memberi contoh hipotetis. Untuk proyek aktual, arah dan nama sinyal selalu dibaca dari sudut pandang sistem yang ditetapkan dalam dokumen integrasi.

| Titik contoh | Fungsi | Arah informasi | Bukti yang diminta |
| --- | --- | --- | --- |
| M-01 / start | Permintaan menjalankan motor | Sumber perintah ke paket kendali | Spesifikasi fungsi dan daftar titik |
| M-01 / stop | Permintaan berhenti | Sumber perintah ke paket kendali | Daftar titik dan kondisi yang disetujui |
| M-01 / berjalan | Kondisi berjalan yang didefinisikan | Perangkat atau paket kendali ke penerima | Dokumen model dan hasil pada penerima |
| M-01 / keadaan lain | Informasi tambahan bila disyaratkan | Sumber yang ditetapkan ke penerima | Arti sinyal, identitas dan bukti pengamatan |
| M-01 / data tidak tersedia | Penanda yang diminta proyek | Sistem terkait ke operator | Dokumen integrasi dan kriteria penerimaan |

Tambahkan rujukan diagram, model, kondisi, dan pemeriksa. Beri kolom untuk penamaan pada tiap sistem jika ketiga pihak menggunakan istilah berbeda. Apabila informasi belum lengkap, tulis pertanyaan yang dapat dijawab dan tetapkan tenggat sebelum tahap uji.

![Kabinet BlokSeT tipe Mw dengan bagian unit terlihat pada foto katalog](/img/blokset-mw.webp)

*Foto katalog BlokSeT Mw untuk konteks MCC. Sumber, arah dan arti sinyal ditetapkan melalui dokumen model dan daftar I/O proyek.*

## Periksa arah sinyal dari kedua sisi

Satu perintah dapat tercatat sebagai keluaran bagi sistem yang mengirim dan sebagai masukan bagi sistem yang menerima. Sebut sistem acuan pada awal dokumen agar orang yang membaca istilah masukan atau keluaran mengetahui sudut pandangnya. Pemasok dan integrator perlu mencocokkan baris yang sama di kedua daftar.

Dalam contoh hipotetis, daftar MCC menamai satu titik sebagai masukan, sementara daftar pengendali menyebut keluaran dengan tag yang sama. Pengelola paket meminta kedua pihak menunjukkan asal dan tujuan sinyal. Dengan padanan tersebut, pemeriksa dapat melihat apakah dua istilah menggambarkan hubungan yang konsisten.

Jika data berpindah melalui antarmuka yang disediakan pihak lain, beri rujukan terhadap lingkup pekerjaan. Mintalah masing-masing pihak menunjukkan bagian yang mereka sediakan dan berkas yang membuktikan hasil. Untuk tindakan yang belum ditetapkan pada kontrak, beri pemilik klarifikasi sebelum menyetujui implementasi.

## Simpan bukti penerimaan yang dibutuhkan pembaca

Sebelum tahap pengujian, tetapkan keluaran yang diharapkan untuk setiap baris. Catat sistem yang menerima, uraian yang harus terlihat, dan keadaan yang perlu dibuktikan melalui prosedur proyek. Jika dua titik muncul pada satu kejadian, sertakan identitas masing-masing agar laporan tidak menyatukan hasil.

Dalam contoh hipotetis, pengujian menunjukkan bahwa permintaan diterima tetapi keadaan yang dilaporkan belum sesuai harapan operator. Penanggung jawab mencatat hasil permintaan dan status yang tersedia pada baris terpisah. Tim dapat menyelidiki perbedaan dengan dokumen model serta daftar integrasi yang benar.

Pilih satu titik dan telusuri dari tag motor sampai rujukan penawaran, gambar, serta bukti pada penerima. Jika suatu konfigurasi berubah, minta pihak terkait menunjukkan apakah kriteria yang disetujui tetap berlaku. [Beranda Simetri](/) menyediakan konteks katalog sebelum tim membuka dokumen perangkat dan konfigurasi aktual.

## Uji satu permintaan dan satu hasil pada waktu yang berbeda

Dalam contoh hipotetis, daftar fungsi mengharuskan sistem penerima menunjukkan kapan permintaan diberikan dan kapan keadaan berjalan dilaporkan. Penanggung jawab integrasi menuliskan dua makna itu dengan identitas bersama. Penguji kemudian dapat mencatat bukti untuk setiap keadaan sesuai prosedur yang disetujui, tanpa menyamakan waktunya.

Jika kontrak juga meminta waktu, minta tim menentukan sumber catatan serta informasi yang harus disimpan. Bagi beberapa proyek, daftar penerimaan hanya membutuhkan status pada saat tertentu. Bagi proyek lain, kronologi menjadi keluaran yang dapat diperiksa oleh pengguna. Jelaskan kebutuhan yang berlaku sebelum meminta pemasok menyiapkan jawaban.

Bila posisi suatu titik belum dapat ditelusuri, tulis dokumen yang akan menjelaskannya dan orang yang bisa menjawab. Daftar sementara masih bisa menunjukkan maksud fungsi, dengan penanda bahwa identitas perangkat atau arah antarmuka menunggu keputusan. Setelah bukti tersedia, perbarui kedua daftar yang memakai titik tersebut.

## Periksa keadaan yang mungkin disalahartikan operator

Pada contoh hipotetis, layar operasi memiliki indikator yang diberi nama siap. Pemilik fasilitas perlu menentukan apakah label itu merujuk kepada kesiapan sistem, penerimaan perintah, atau keadaan perangkat yang disebut pada dokumen model. Minta pihak yang mengatur tampilan menghubungkan makna yang disetujui dengan daftar I/O, gambar dan contoh hasil yang akan diperiksa.

Lakukan hal yang sama untuk istilah seperti berhenti, berjalan dan tidak tersedia. Setiap istilah perlu memiliki satu arti yang disepakati pada sistem penerima. Jika informasi berasal dari perangkat berbeda, tulis identitas sumber pada baris agar tim tahu apa yang harus diperiksa ketika mengganti model.

Dalam contoh lain, panel lokal dan layar jarak jauh memberi uraian berbeda untuk keadaan yang sama. Pemilik opsi menyetujui apakah penamaan perlu diseragamkan atau cukup diberi daftar padanan. Catat keputusan tersebut pada dokumentasi integrasi dan tunjuk pihak yang memverifikasi hasil saat paket diterima.

## Lacak perubahan sekali dari dua dokumen

Ketika daftar motor atau identitas model berubah, mulai dari tag yang terdampak. Minta pemasok menunjukkan data yang berubah pada perangkat dan minta integrator memeriksa penamaan, arah, serta kondisi yang dilaporkan. Gunakan satu nomor perubahan untuk membandingkan versi sebelum dan sesudah.

Pada skenario hipotetis, satu unit baru menggunakan rujukan penamaan berbeda dari model awal. Status yang diperlukan tetap sama menurut pemilik operasi, tetapi pemilik paket perlu membuktikan bahwa sumber data versi baru memiliki arti yang cocok. Evaluator menulis hasil pada daftar yang menunjuk model dan dokumen baru.

Jika pembaruan memengaruhi pekerjaan lain, beri tahu orang yang memegang diagram, berita acara dan tampilan. Minta masing-masing mencatat tanggal versi yang diterapkan serta tindakan yang masih harus dilakukan. Perubahan dianggap tertutup ketika rujukan pada seluruh dokumen yang dipakai telah sesuai dengan keputusan proyek.

## Atur serah terima daftar titik dan contoh hasil

Pada bagian akhir dokumen, beri indeks ke daftar motor, identitas perangkat, gambar antarmuka, dan bukti penerimaan. Tulis versi yang dipakai serta pihak yang akan menyetujui perubahan berikut. Pengguna operasi dapat membuka rujukan itu ketika suatu pesan pada layar perlu ditelusuri.

Dalam kasus hipotetis, satu daftar penerimaan mempunyai hasil untuk perintah dan konfirmasi, tetapi hanya satu hasil yang menunjuk tag yang benar. Penanggung jawab meminta padanan dan revisi laporan sebelum menutup pemeriksaan. Setelah jawaban diberikan, penerima dapat melihat bahwa dua informasi merujuk motor yang sama dan mempunyai makna berbeda.

Apabila ada pengujian yang belum dapat dilakukan karena paket lain belum siap, tulis prasyarat dan pemiliknya. Beri status tersendiri untuk hasil yang sudah selesai dan tindakan yang menunggu. Dengan catatan itu, penerima mengetahui kegiatan mana yang harus kembali dinilai saat sistem dapat diperiksa bersama.

Sebelum mengarsipkan berkas, minta peninjau yang baru bergabung menemukan asal satu perintah stop dan sumber satu konfirmasi berjalan. Pastikan mereka bisa menyebut sistem acuan, dokumen yang menjelaskan identitas, dan hasil yang ditunjukkan. Jika pencarian berhenti pada daftar lama, beri rujukan ke versi yang berlaku pada gambar serta bukti penerimaan.

## Pakai daftar yang sama saat penerima data berganti

Jika proyek mengubah tempat tampilan sesudah daftar awal disetujui, simpan sumber dan arti sinyal sebelum mengganti nama titik. Minta pengelola sistem baru mengonfirmasi padanan yang akan dipakai dan bukti yang perlu dicek kembali. Berikan perubahan kepada operator serta penguji melalui rujukan versi yang sama.

Dalam contoh hipotetis, tampilan lama memberi status keseluruhan untuk satu unit, sementara tampilan baru meminta rincian tentang permintaan dan keadaan aktual. Pemilik fungsi menuliskan kebutuhan baru dan memastikan bukti dapat diikuti sampai perangkat yang benar. Jika rujukan belum mendukung salah satu titik, beri status terbuka dan tentukan pihak yang akan memberi jawaban.

Catat tanggal penutupan dan nomor daftar yang diterima. Petugas berikutnya dapat memakai rujukan itu untuk membandingkan makna titik setelah perubahan.
