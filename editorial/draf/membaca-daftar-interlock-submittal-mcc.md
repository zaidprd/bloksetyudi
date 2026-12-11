---
title: "Cara Membaca Daftar Interlock pada Submittal MCC"
description: "Nilai daftar interlock MCC dari kondisi pemicu, tindakan yang dibatasi, pihak yang bertanggung jawab, serta bukti penerimaan per tag."
slug: membaca-daftar-interlock-submittal-mcc
cover: /img/blokset-mf.webp
coverAlt: "Kabinet BlokSeT Mf dengan deret pintu unit kendali"
coverCaption: "Foto katalog BlokSeT Mf untuk konteks MCC. Daftar interlock dibaca bersama dokumen kendali yang berlaku."
status: draf
---

Baca daftar interlock MCC dari kondisi yang memengaruhi satu tindakan, lalu cocokkan tag, sumber informasi, dampak yang dinyatakan, dan bukti yang perlu diperiksa. Minta daftar tersebut merujuk gambar serta dokumen fungsi yang berlaku. Jika satu tindakan dibatasi melalui perangkat atau paket tertentu, tuliskan siapa yang menyiapkan bukti dan kapan hasil dapat diterima.

Panduan Schneider Electric *TeSys T LTMR Motor Management Controller Installation Guide*, DOCA0128EN-02, halaman PDF 79 dan 87, memperlihatkan contoh interlock pada diagram konfigurasi yang berbeda. Contoh tersebut menegaskan pentingnya membaca kondisi dan rujukan untuk perangkat yang benar. Keputusan proyek tetap harus mengikuti rancangan dan prosedur yang disetujui. [Panduan pemasangan TeSys T LTMR dari Schneider Electric](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0128EN).

Untuk konteks peralatan, kunjungi [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik). Pembahasan ini membantu pembaca menilai keterlacakan dokumen. Pemilihan rancangan, prosedur pengujian dan penetapan fungsi keselamatan merupakan tanggung jawab pihak berwenang untuk proyek.

## Mulai dari satu kondisi dan satu tindakan

Temukan satu baris pada daftar yang menyebut peralatan terkait dan keadaan yang dinilai. Tulis tindakan yang dapat dibatasi serta siapa yang menentukan keadaan itu. Gunakan tag dari gambar dan daftar motor agar pembaca dapat menemukan perangkat yang sama pada dokumen lain.

Pada contoh hipotetis, dokumen menyebut bahwa permintaan operasi dari satu sistem perlu mengikuti keadaan yang dilaporkan paket lain. Pengelola MCC meminta pemilik fungsi menjelaskan kondisi yang berlaku, sementara integrator menunjukkan sumber status yang akan dipakai. Catat tanggung jawab keduanya dan rujukan yang menjadi dasar pemeriksaan.

Jika satu baris hanya berisi singkatan atau nama perangkat, minta uraian yang dapat diperiksa. Pembaca perlu tahu akibat yang ditentukan pada tindakan yang dimaksud. Minta pemilik dokumen menyebut siapa yang menyetujui dan di mana keputusan tersebut akan terlihat pada bukti penerimaan.

## Cocokkan fungsi yang ditulis dengan gambar dan daftar I/O

Cari dokumen rujukan yang menunjukkan hubungan antara kondisi, tindakan, dan peralatan yang memprosesnya. Diagram atau uraian fungsi dapat merujuk lembar berbeda dari daftar I/O. Simpan keduanya bersama tag agar peninjau dapat membaca arti kondisi dan sumber datanya secara berurutan.

Dalam proyek hipotetis, daftar interlock memakai satu nama status, sedangkan daftar I/O menggunakan istilah lain untuk titik yang dirujuk. Peninjau meminta padanan dengan nomor gambar dan versi yang tepat. Setelah kedua pemilik dokumen mengonfirmasi, daftar perubahan menyebut istilah yang dipakai pemeriksa.

Jika salah satu keadaan masih menunggu dokumen, beri status yang menunjukkan bagian yang terbuka. Minta pemilik paket menyebut rujukan yang akan diterbitkan dan tahap ketika jawaban harus lengkap. Status tersebut dapat diteruskan bersama gambar agar pekerjaan yang memakai data itu mengetahui batas acuan.

## Gunakan matriks peninjauan satu baris per kondisi

Contoh tabel berikut menggunakan identitas hipotetis dan berfokus pada bukti dokumen. Isi keadaan dan tindakan aktual berdasarkan rancangan serta persetujuan proyek.

| Baris | Yang perlu disebut | Rujukan yang diperiksa | Penanggung jawab |
| --- | --- | --- | --- |
| M-01 / kondisi A | Keadaan dan sumber status | Uraian fungsi serta daftar I/O | Pemilik fungsi |
| M-01 / tindakan | Tindakan yang dipengaruhi kondisi | Gambar dan dokumen desain yang disetujui | Pengelola MCC |
| M-02 / antarmuka | Paket asal dan penerima informasi | Dokumen peralihan tanggung jawab | Integrator dan penyedia paket |
| M-02 / penerimaan | Keluaran yang akan diamati | Rencana pengujian proyek | Pemeriksa yang ditunjuk |
| Semua tag terkait | Revisi serta status keputusan | Register submittal | Pengelola dokumen |

Tambahkan data pemeriksa, tanggal dan status pada setiap baris. Untuk klaim yang masih menunggu gambar atau penetapan fungsi, sebut tindakan yang harus dilakukan serta siapa yang menutupnya. Bila satu rujukan mencakup beberapa kondisi, tunjuk bagian yang digunakan untuk setiap baris.

![Kabinet BlokSeT Mw pada foto katalog dengan beberapa bagian depan terlihat](/img/blokset-mw.webp)

*Foto katalog BlokSeT Mw untuk konteks unit kendali motor. Cakupan dan cara kerja interlock ditelusuri pada gambar serta dokumen konfigurasi yang benar.*

## Periksa peralihan apabila tanggung jawab tersebar

Jika kondisi berasal dari sistem di luar panel, minta dokumen yang menunjukkan siapa menyediakan informasi dan siapa menerimanya. Tulis tindakan yang menjadi tanggung jawab tiap paket serta hasil yang perlu ditunjukkan. Jika satu pemilik belum menyetujui batasnya, simpan status terbuka.

Dalam contoh hipotetis, pengelola panel beranggapan kondisi berasal dari paket mesin, sementara paket mesin menunggu definisi dari integrator. Peninjau membuat satu catatan dengan kedua nama pihak lalu meminta dokumen yang mengikat peralihan. Setelah diterima, ia menambahkan nomor revisi pada daftar interlock.

Periksa pula siapa yang menentukan perilaku ketika informasi yang diperlukan belum tersedia. Gunakan dokumen serta penilaian yang disetujui oleh proyek. Ringkas pertanyaan dan rujukan pada matriks agar kondisi tersebut ikut terlihat pada saat dokumen ditinjau kembali.

## Tinjau hasil yang akan diperiksa pada penerimaan

Minta penanggung jawab pengujian menunjukkan keluaran yang perlu diamati dan referensi yang menentukan hasil yang diharapkan. Untuk setiap keadaan, pertahankan tag, rujukan perangkat dan versi daftar. Bila hasil memerlukan sistem lain yang belum siap, catat prasyarat serta kegiatan yang menunggu.

Dalam contoh hipotetis, pemeriksaan awal hanya dapat meninjau gambar dan penamaan titik karena sistem kedua belum tersedia. Pengelola daftar memberi status untuk tinjauan dokumen dan kegiatan pembuktian berikutnya secara terpisah. Tim penerima dapat melihat apa yang sudah dibuktikan dan kapan hasil gabungan akan diperoleh.

Sebelum serah, minta satu pembaca menelusuri kondisi dari dokumen kebutuhan ke gambar dan bukti yang disepakati. Jika ada perbedaan istilah, minta pemilik dokumen membuat padanan. [Beranda Simetri](/) memberi konteks katalog sebelum pembaca membuka konfigurasi aktual dan dokumen teknis proyek.

## Tandai kondisi awal yang diasumsikan dokumen

Satu baris dapat bergantung pada cara peralatan sedang digunakan atau siapa yang mengendalikan proses. Tanyakan dokumen mana yang mendefinisikan keadaan awal dan siapa yang menetapkannya. Jika gambar merujuk beberapa keadaan, minta pemilik fungsi menunjukkan bagian yang berlaku untuk baris yang dinilai.

Dalam contoh hipotetis, satu kebutuhan berlaku ketika fasilitas memakai ruang kendali, sementara dokumen yang lain sedang membahas pelaksanaan pemeriksaan lokal. Kedua dokumen memakai tag motor yang sama. Evaluator memeriksa rujukan untuk memahami keadaan yang dinilai dan meminta perancang menulis syarat yang belum tercantum.

Beri satu kolom untuk kondisi awal pada register. Catat apakah keadaan sudah ditentukan atau masih membutuhkan keputusan proyek, serta versi yang menjadi acuan. Dengan cara itu, peninjau dapat melihat mengapa satu hasil dicatat dan apa yang perlu diperiksa bila keadaan berubah.

## Bedakan fungsi operasi, proteksi, dan persyaratan keselamatan

Saat membaca spesifikasi, tanyakan tugas yang diberikan pada setiap fungsi dan siapa yang bertanggung jawab atas keputusan tersebut. Interlock yang disebut dalam urutan operasi perlu memiliki rujukan perilaku yang disetujui. Persyaratan proteksi atau keselamatan perlu diidentifikasi pada dokumen yang tepat dengan penanggung jawab teknis serta bukti yang ditetapkan untuk ruang lingkupnya.

Pada contoh hipotetis, satu penawaran menulis interlock lengkap, tetapi lampiran tidak mengaitkan klaim dengan kebutuhan kontrak. Pengadaan meminta pemilik desain mengidentifikasi masing-masing fungsi, lalu meminta jawaban pemasok sesuai gambar dan model yang ditawarkan. Jangan menutup klaim keseluruhan hanya karena satu kondisi dapat ditemukan pada diagram.

Jika daftar mempunyai kondisi dengan tujuan berbeda, pisahkan baris dan rujukan pemeriksaannya. Catat apakah satu jawaban hanya menjelaskan satu fungsi operasi atau memang memberi bukti untuk syarat yang lebih luas. Keputusan terkait keselamatan perlu dirujuk kepada pihak berwenang dan proses yang telah ditetapkan proyek.

## Pahami batas contoh yang ditampilkan pabrikan

Gambar dalam panduan perangkat dapat membantu pembaca mengenali bahwa fungsi terkait konfigurasi tertentu. Catat dokumen, revisi dan jenis diagram sebelum memakainya untuk menafsirkan penawaran. Untuk satu proyek, pemasok perlu menunjukkan gambar aktual serta bagaimana fitur model itu digunakan dalam batas desain yang telah disetujui.

Sebagai contoh hipotetis, peserta menyertakan dua lembar dari satu panduan, tetapi belum menyebut konfigurasi yang digunakan pada MCC yang diajukan. Evaluator meminta identitas model, mode yang diperiksa dan padanan ke daftar I/O. Setelah informasi tersedia, ia memeriksa apakah klaim pada penawaran dapat ditemukan pada gambar dan daftar proyek.

Jangan mengambil satu catatan dari diagram referensi untuk menyimpulkan pengaturan pada konfigurasi lain. Minta pemasok menunjukkan rujukan yang tepat dan sebut kondisi yang peninjau perlukan untuk memahaminya. Jika rujukan belum cukup, tetapkan pihak yang dapat memberi jawaban sebelum status teknis ditutup.

## Tinjau efek perubahan tanpa mengaburkan keputusan awal

Pada proyek hipotetis, salah satu unit diganti setelah gambar awal disetujui. Pengelola submittal mencatat model lama dan baru serta kondisi yang menggunakan perangkat tersebut. Penanggung jawab fungsi kemudian menentukan bukti yang perlu diperbarui supaya tinjauan tidak memakai asumsi yang sudah berubah.

Jika perubahan menyentuh sistem luar panel, minta pemilik kedua paket menyebut daftar dan gambar yang harus diperbarui. Integrator dapat mengonfirmasi identitas titik, sementara pemasok panel perlu memberi data yang berlaku untuk konfigurasi. Tulis tanggal jawaban dan pihak yang menerima agar perubahan dapat ditelusuri sebelum pengujian.

Pada rapat penutupan, ambil satu kondisi yang berubah dan telusuri dari keputusan awal sampai hasil yang baru. Pertahankan alasan perubahan dan identitas gambar yang digantikan. Dengan informasi tersebut, pemeriksa dapat memahami apakah baris yang belum berubah masih merujuk bukti yang berlaku.

## Serahkan matriks bersama catatan hasil dan batasnya

Siapkan indeks yang menghubungkan fungsi, daftar I/O, gambar, rencana pemeriksaan, dan keputusan yang disetujui. Jika satu lampiran hanya mencakup sebagian konfigurasi, beri keterangan tentang bagian yang dinilai. Tunjuk peran yang menyimpan berkas dan yang akan menanggapi apabila ada revisi setelah serah.

Dalam contoh hipotetis, pemeriksa akhir menemukan bahwa dokumen hasil masih memakai tag dari versi pertama, sementara gambar yang diterima memakai tag baru. Ajukan permintaan padanan dengan nomor revisi dan tanda pihak yang menyetujui. Setelah padanan tersedia, penerima dapat membuka satu baris dan menemukan kondisi, tindakan dan bukti yang benar.

Tulis keadaan yang belum dapat diverifikasi pada tahap sekarang. Untuk setiap butir, sebut data atau kesiapan yang masih diperlukan dan siapa yang akan menjadwalkan pemeriksaan. Catatan tersebut memungkinkan orang yang menerima berkas memahami perbedaan antara hasil yang sudah tersedia dan pekerjaan yang menunggu keputusan.

Sebelum menutup daftar, minta peninjau yang tidak mengikuti rapat awal menunjukkan satu kondisi, tindakan yang akan dipengaruhi, dan keluaran yang perlu dilihat. Jika ia belum bisa menemukan rujukan yang sama dengan penanggung jawab desain, lengkapi dokumen. Simpan tanggal pemeriksaan agar tim dapat membuka kembali keputusan ketika model, kondisi, atau batas paket berubah.

## Tinjau keputusan yang melibatkan beberapa kondisi

Dalam contoh hipotetis, dua keadaan berbeda berkaitan dengan satu tindakan. Minta pemilik desain menjelaskan bagaimana masing-masing keadaan diberi rujukan dan bukti apa yang harus terkait dengan setiap baris. Penerima berkas perlu bisa melihat apakah hasil yang tersedia mencakup keduanya atau baru menjawab salah satu.

Pada rapat penutupan, periksa apakah keputusan menyebut kondisi yang benar dan tag yang dipakai pada gambar final. Jika satu hasil berlaku bagi beberapa tag, beri daftar cakupan yang dapat diperiksa. Catat pula siapa yang mengendalikan koreksi setelah dokumen dibagikan kepada pelaksana dan pengelola operasi.

Beri nomor revisi pada matriks yang diterima bersama daftar gambar final.
