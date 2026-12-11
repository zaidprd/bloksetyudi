---
title: "Contoh Alur Distribusi Listrik Gedung Bertingkat"
description: "Telusuri satu feeder dari panel utama hingga beban lantai, lalu cocokkan jalur, lokasi, tanggung jawab, dan revisi dokumen."
slug: alur-distribusi-gedung-bertingkat
cover: /img/Panel-LVMDP-Simetri.webp
coverAlt: "Deret kabinet LVMDP Simetri dengan pintu tertutup"
coverCaption: "Foto katalog LVMDP Simetri. Contoh jalur gedung dalam artikel ini bersifat hipotetis."
status: draf
---

Untuk memeriksa alur distribusi listrik gedung bertingkat, pilih satu kelompok beban pada satu lantai dan telusuri sumbernya sampai ke panel utama. Cocokkan jalur pada diagram satu garis, posisi panel pada denah, serta pembagian pekerjaan pada dokumen paket. Jika penelusuran berhenti pada tag yang ambigu atau rujukan ruang yang sudah berubah, tetapkan siapa yang perlu memperbaikinya sebelum dokumen digunakan di lapangan.

Panduan Schneider Electric *Electrical Installation Guide 2018* memasukkan jumlah lantai sebagai salah satu karakteristik arsitektur bangunan pada halaman PDF 100. Bagian E 2.1 pada halaman PDF 143 menjelaskan pembagian pasokan masuk ke sirkuit keluar melalui panel distribusi dan contoh panel subdistribusi serta distribusi akhir. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Gunakan [panduan panel listrik](/panel-listrik) untuk konteks fungsi panel dan [panduan utama BlokSeT](/apa-itu-panel-blokset) jika penawaran mencantumkan sistem BlokSeT. Contoh ini berfokus pada cara memeriksa satu jalur lintas lantai. Nama perangkat dan susunan sumber mengikuti desain yang disetujui untuk masing-masing proyek.

## Pilih satu lantai dan satu kelompok beban

Pada gedung hipotetis enam lantai, tim ingin memeriksa pasokan ke ruang layanan lantai empat. Mulailah dengan nama beban atau tag panel pada daftar lantai, misalnya PL-04 untuk panel yang melayani kelompok lampu dan stopkontak. Tulis lembar serta revisi yang digunakan agar pihak lain dapat mengulang jejak yang sama.

Temukan PL-04 pada diagram satu garis dan ikuti rujukan kembali ke panel sumber. Dalam contoh ini, panel lantai menerima pasokan dari satu panel distribusi zona yang tercantum pada lembar lain. Catat rujukan kedua lembar sebelum menelusuri pasokan ke panel utama.

Jika daftar lantai menyebut satu panel tetapi diagram menunjukkan beberapa tujuan, buka jadwal peralatan yang berlaku. Nama ruang mungkin sama untuk beban umum dan beban yang dikelola paket terpisah. Beri satu baris untuk setiap tujuan yang mempunyai tag dan pemilik berbeda.

Mintalah penyusun gambar menjelaskan setiap nama tujuan yang tidak cocok. Jangan menerka lokasi dari angka yang tampak seperti nomor lantai. Pada paket yang berkembang, penamaan lama bisa tetap tercetak sambil lokasi atau tanggung jawabnya sudah diganti oleh keputusan revisi.

## Cocokkan jalur listrik dengan posisi di bangunan

Setelah sumber dan tujuan diketahui, cari ruang panel sumber dan ruang panel tujuan pada denah. Tandai jalur vertikal yang dimaksud, lantai yang dilalui, serta rujukan lembar yang memperlihatkan jalur mendatar menuju lokasi akhir. Untuk bagian yang belum ditetapkan, simpan status terbuka dan minta pemilik gambar menyebut data yang diperlukan.

Pada contoh hipotetis, diagram memperlihatkan PL-04 terhubung ke panel zona, tetapi denah terbaru memindahkan ruang panel lantai ke ujung lorong. Rujukan elektrik masih bisa tetap sama, sementara rute yang perlu dikoordinasikan berubah. Periksa apakah gambar jalur, daftar pekerjaan dan batas pemasangan telah diperbarui bersama.

Periksa pula apakah jalur yang digambar merujuk ruang yang sama pada semua disiplin. Bangunan yang masih berkembang dapat memiliki perubahan penamaan ruang, penutupan jalur sementara, atau penataan ulang peralatan. Hubungkan keputusan ke lembar koordinasi dan minta pengelola ruang mengonfirmasi versi yang bisa dipakai.

Jika jalur melewati ruang bersama, tanyakan siapa yang mengelola koordinasi pada titik pertemuan dengan paket lain. Beri nomor pada antarmuka yang membutuhkan jawaban dan sebutkan dokumen yang mengatur kewajiban. Tujuannya supaya pemasok, pelaksana, dan pengelola gedung memahami di mana cakupan masing-masing dimulai.

## Buat lembar jejak satu jalur

Tabel ini memakai contoh hipotetis. Kode dan nama ruang di dalamnya rekaan dan perlu diganti dengan rujukan yang sah pada proyek.

| Titik jejak | Contoh identitas | Dokumen pembanding | Pertanyaan penutupan |
| --- | --- | --- | --- |
| Panel utama | LV-A | SLD utama dan jadwal panel | Apakah rujukan keluar ke zona sama pada kedua dokumen? |
| Panel zona | PZ-A | Diagram zona dan daftar feeder | Baris mana yang menuju lantai empat? |
| Jalur vertikal | Rute V-1 | Denah dan potongan terkait | Apakah rujukan ruang dan lantai konsisten? |
| Panel lantai | PL-04 | Gambar lantai dan jadwal panel | Apakah lokasi sesuai dengan revisi ruang terkini? |
| Beban akhir | Kelompok layanan empat | Daftar beban dan batas paket | Siapa yang mengonfirmasi kelompok yang dilayani? |

Tambahkan kolom revisi, penanggung jawab dan status jika tabel akan diedarkan. Untuk setiap selisih, simpan dua rujukan yang tidak cocok dan satu pertanyaan yang bisa dijawab. Setelah memperoleh jawaban, tulis dokumen yang berubah dan tanggal ketika versi terbaru mulai dipakai.

![Kabinet BlokSeT tipe D dengan pintu terbuka](/img/blokset-d-simetri.webp)

*Foto katalog kabinet BlokSeT tipe D. Rute antar panel pada contoh ditetapkan melalui dokumen desain dan koordinasi gedung.*

## Telusuri titik peralihan antarpaket

Bagi satu jalur ke dalam bagian yang dapat diperiksa secara kontraktual. Contohnya, panel utama disediakan pemasok panel, jalur di luar panel berada dalam paket instalasi, dan satu kelompok perangkat akhir berada dalam paket penyewa. Di setiap peralihan, sebut tag, dokumen yang mengatur, serta siapa yang menyerahkan dan menerima pekerjaan.

Dalam contoh hipotetis, paket panel zona menyebut keluaran menuju lantai empat, sedangkan paket instalasi menggunakan nama ruang lama untuk jalur tersebut. Pengelola paket membuat daftar padanan dan meminta kedua pihak mengonfirmasi bahwa mereka membaca tujuan yang sama. Bila posisi berubah, minta mereka juga menyebut pengaruhnya pada lingkup dan dokumen penerimaan.

Untuk satu item yang dicantumkan oleh dua paket, bedakan kegiatan yang dimaksud sebelum meminta angka atau persetujuan baru. Satu pihak bisa menyediakan benda tertentu, sementara pihak lain mengurus penempatan atau pekerjaan sesudahnya. Tulis uraian per kegiatan dan rujukan penerimaan agar batasnya dapat diperiksa.

Ketika satu area dikerjakan bertahap, catat kondisi kesiapan yang harus dipenuhi oleh masing-masing pemilik. Rujuk dokumen jadwal, gambar ruang dan hasil koordinasi yang diperlukan untuk mengecek tahap tersebut. Dengan begitu, orang yang menggunakan jejak distribusi dapat mengetahui siapa yang mengonfirmasi bahwa tahapan terkait siap.

## Tangani tujuan yang berubah setelah denah dirilis

Pada contoh hipotetis, kelompok beban layanan di lantai empat semula dikelola pihak bangunan dan kemudian dialihkan ke paket penyewa. Diagram masih memakai nama kelompok awal, tetapi daftar tanggung jawab sudah berubah. Minta pemilik desain menilai apakah yang berubah hanya penamaan dan pengelolaan atau juga sumber serta batas pekerjaan.

Catat status sebelum dan sesudah perubahan per tag. Bila sumber tetap sama, beri rujukan yang menunjukkan kesinambungan diagram dan dokumen baru. Bila satu kelompok dipisah, minta penanggung jawab mengeluarkan acuan yang jelas untuk penawaran dan memberi tahu pihak yang memakai daftar panel.

Periksa perubahan dari dua arah, yaitu dari panel sumber ke beban akhir dan dari daftar lantai kembali ke sumber. Cara ini dapat menemukan baris yang masih merujuk nama lama walaupun gambar utama sudah diperbarui. Simpan padanan lama dan baru sehingga pertanyaan atas dokumen tender dapat dijawab saat berkas lama dibuka kembali.

## Gunakan satu penelusuran untuk menguji kesiapan serah dokumen

Pilih satu orang yang belum mengikuti rapat desain dan beri mereka daftar lantai, diagram, serta denah yang disetujui. Minta mereka mencari dari mana PL-04 mendapat pasokan dan di mana posisi fisiknya. Jika ada pemutusan jejak karena akses file, rujukan hilang, atau beda revisi, simpan temuan tersebut pada daftar penutupan.

Ulangi uji untuk satu beban dengan batas paket berbeda. Peninjau perlu bisa menemukan pihak yang menerima pekerjaan dan dokumen yang menunjukkan kondisi serah. Jika daftar tanggung jawab masih memakai nama ruangan lama, minta pemilik dokumen menambahkan padanan yang sama dengan gambar yang disetujui.

Pada penutupan, tulis satu baris ringkas yang menyebut sumber, panel zona, jalur vertikal, panel lantai serta kelompok beban. Lampirkan dokumen yang diperlukan agar jejak dapat diulang. [Beranda Simetri](/) menyediakan konteks katalog saat anggota tim perlu mengenali produk sebelum kembali ke dokumen proyek.

## Periksa ulang pada dua kondisi bangunan

Untuk contoh hipotetis, lantai empat dibangun dalam dua tahap. Tahap awal menyediakan ruang panel dan sebagian layanan, sementara tahap berikutnya menambah kelompok penyewa. Tuliskan tag dan lingkup yang menjadi bagian setiap tahap agar jalur yang sedang digunakan tidak tertukar dengan alokasi yang masih dalam rencana.

Saat tahap berubah, minta pengelola gambar menunjukkan dokumen mana yang diperbarui dan apakah lokasi panel, tujuan feeder atau pemilik paket ikut berubah. Jika sebagian informasi masih menunggu desain penyewa, beri status serta tanggal peninjauan berikutnya. Simpan keputusan tahap awal sebagai rujukan ketika daftar kebutuhan tambahan muncul.

Mintalah tim yang menerima gedung mencoba mengikuti jejak untuk satu panel yang sudah diserahkan dan satu kelompok yang masih direncanakan. Peninjau harus dapat menjelaskan perbedaan status keduanya dengan merujuk bukti yang tersedia. Jika dokumen tampak menyamakan kedua kondisi, perbaiki uraian sebelum daftar digunakan untuk pekerjaan berikutnya.

Bila proyek melakukan serah area secara bertahap, hubungkan berita acara ke identitas ruang, tag panel, dan daftar beban yang sudah diperiksa. Tulis siapa yang memegang arsip dan siapa yang dapat menetapkan perubahan bila pengelolaan ruang berganti. Pada rapat sesudah serah, daftar tersebut dapat dipakai untuk memeriksa apakah rencana perluasan masih memakai posisi dan rujukan yang benar.

Simpan satu salinan dari contoh penelusuran yang lengkap sebagai bahan orientasi untuk tim baru. Cantumkan tanggal pemeriksaan dan keadaan bangunan pada tanggal tersebut. Saat gambar berubah, peninjau dapat membandingkan contoh dengan data baru dan mengetahui bagian mana yang harus ditelusuri lagi.

## Periksa percabangan sebelum menyimpulkan jalurnya sama

Pada contoh hipotetis lain, panel zona tercantum pada dua lembar karena melayani beberapa lantai. Tabel panel mencantumkan nama zona yang sama untuk seluruh gedung, sementara gambar lantai mengidentifikasi feeder menurut tujuan. Gunakan identitas panel sumber dan tag feeder sebagai sepasang rujukan ketika membedakan cabang yang harus ditelusuri.

Minta pihak yang memeriksa jalur menunjukkan letak percabangan pada diagram dan identitas tujuan pada denah. Jika panel tujuan dapat ditemukan tetapi lembar peralihannya belum diterbitkan, simpan catatan sementara dan tunjuk pemilik jawaban. Setelah lembar itu tersedia, cocokkan kembali rujukan sehingga informasi dari beberapa lantai dapat disatukan.

Pilih juga satu tujuan yang berada di lantai berbeda untuk menguji daftar padanan. Jika angka tag berkaitan dengan urutan pembelian dan sama sekali tidak menunjukkan lantai, jelaskan aturan penamaan di daftar. Dengan keterangan singkat tersebut, pembaca dapat menelusuri dua tujuan tanpa mengandalkan kesamaan angka atau singkatan.

## Simpan jejak ketika gambar lokasi berubah

Dalam contoh proyek, jalur lintas lantai ditinjau saat pemilik ruang mengubah penggunaan satu area bersama. Pengelola koordinasi menunjukkan lembar yang berubah, meminta konfirmasi atas titik peralihan, dan mengirimkan revisi kepada kontraktor yang mengelola panel lantai. Catat apakah perubahan menyentuh posisi, jalur, batas paket atau waktu pekerjaan.

Setelah revisi disepakati, beri tanggal pada jejak yang dipakai untuk penawaran dan pada jejak yang menjadi dasar pekerjaan. Pertahankan hubungan antara kedua versi agar keputusan penyesuaian dapat diperiksa ketika ada perubahan harga atau jadwal. Pada rapat serah dokumen, minta penerima mengambil satu tag terdampak dan menunjukkan gambar yang berlaku.

Tutup setiap pertanyaan lintas pihak dengan satu rujukan yang bisa diberikan ke pemilik paket. Jika gambar lanjutan masih diperlukan, baca lagi statusnya sebelum kelompok pekerjaan terkait mulai. Daftar pemeriksaan yang ringkas menjaga perubahan lokasi tetap dapat ditelusuri sampai sumber dan tujuan.
