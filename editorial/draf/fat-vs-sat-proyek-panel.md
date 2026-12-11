---
title: "FAT vs SAT pada Proyek Panel Listrik"
description: "Bedakan lingkup FAT di pabrik dan SAT di lokasi. Telusuri bukti rakitan, antarmuka terpasang, serta keputusan penerimaan panel."
slug: fat-vs-sat-proyek-panel
cover: /img/blokset-konstruksi.webp
coverAlt: "Rakitan BlokSeT pada foto katalog Simetri"
coverCaption: "Foto katalog rakitan BlokSeT sebagai konteks perencanaan pemeriksaan panel."
status: draf
---

FAT atau *Factory Acceptance Test* menilai panel di pabrik berdasarkan kondisi dan kriteria yang disepakati. SAT atau *Site Acceptance Test* menilai panel di lokasi, termasuk fungsi yang baru dapat diperiksa setelah pemasangan atau saat sistem yang terhubung tersedia. Tim proyek perlu menetapkan kriteria, keadaan uji dan bukti masing-masing sebelum menentukan apakah satu persyaratan selesai pada FAT, perlu SAT, atau perlu diperiksa pada keduanya.

Sebagai dasar teknis, *Electrical Installation Guide 2018* Schneider Electric memuat kategori verifikasi rutin rakitan pada Gambar E35 dan membahas pemeriksaan instalasi sebelum pengoperasian pada bab A bagian 3. Kedua bagian menunjukkan objek pemeriksaan yang berbeda, yaitu rakitan dan instalasi. Gunakan kontrak serta rencana inspeksi proyek untuk menetapkan cakupan dan kewenangan FAT dan SAT secara spesifik. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Untuk memahami peran rakitan dalam sistem, buka [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik).

## Tentukan keputusan yang didukung tiap tahap

Sebelum FAT, tulis keputusan yang hendak diambil berdasarkan hasil sesi. Proyek dapat meminta peninjauan identitas dan konstruksi rakitan, verifikasi dokumen pabrik, atau demonstrasi fungsi yang dapat diperagakan pada kondisi yang tersedia. Catat pula siapa yang berwenang mengambil keputusan mengenai pengiriman berdasarkan kontrak.

Sebelum SAT, tinjau sasaran lokasi dengan pihak yang menangani instalasi dan operasi. Catat bagaimana panel terpasang, hubungan antarsistem yang perlu diperiksa, dan fungsi yang membutuhkan kondisi aktual. Persetujuan pada akhir tahap mengikuti kewenangan serta kriteria yang telah ditetapkan.

Dalam contoh hipotetis, pembeli menyaksikan respons pengendali terhadap masukan simulasi di pabrik. Setelah pemasangan, pengendali harus memperoleh masukan dari peralatan yang terhubung di gedung. Tim menyimpan bukti simulasi pada FAT dan meminta bukti interaksi aktual sesuai skenario SAT. Pada rekap, keduanya mempunyai pengenal dan kriteria masing-masing.

## Petakan setiap persyaratan ke bukti yang tersedia

Baca spesifikasi per fungsi. Untuk tiap butir, tulis perangkat yang terlibat, kondisi yang diperlukan, dan bukti hasilnya. Pemetaan ini membantu pembeli melihat fungsi yang siap didemonstrasikan dan ketergantungan yang baru terpenuhi setelah pemasangan.

Sebagai contoh hipotetis, satu panel mempunyai tampilan alarm lokal dan fungsi yang meneruskan status ke sistem pengelola gedung. Di pabrik, peserta dapat melihat tampilan lokal dan keluaran yang disepakati pada rencana pemeriksaan. Di lokasi, tim dapat memeriksa apakah status sampai ke sistem tujuan dengan identitas dan makna yang benar, setelah sistem yang terhubung siap.

Jika spesifikasi menyebut kondisi dari beberapa sumber, kelompokkan skenario berdasarkan konfigurasi yang akan diperiksa. Cantumkan kondisi yang direpresentasikan oleh simulasi dan kondisi yang harus tersedia di lapangan. Minta penanggung jawab teknis menyetujui pembagian itu sebelum penyedia menetapkan lingkup harga pemeriksaan.

| Butir | Bukti FAT yang dapat disepakati | Bukti SAT yang dapat disepakati |
| --- | --- | --- |
| Identitas | Tag, seksi, dan revisi rakitan yang diperiksa | Pemetaan identitas pada posisi pemasangan |
| Susunan panel | Gambar dan daftar komponen yang dirujuk | Kecocokan dengan gambar akhir lokasi |
| Status dan kendali | Demonstrasi pada kondisi pabrik yang dicatat | Bukti dari sistem atau peralatan yang terhubung |
| Temuan | Catatan perbaikan dan keputusan pelepasan | Bukti tindak lanjut yang membutuhkan lokasi |
| Penerimaan | Berita acara dan acuan kontrak | Laporan lokasi dan keputusan pihak berwenang |

## Pastikan konfigurasi yang tiba sama dengan konfigurasi yang dinilai

Simpan pemetaan dari tag dan nomor seksi pada laporan FAT ke daftar pengiriman. Ketika peralatan tiba, tim penerimaan dapat menemukan laporan yang tepat untuk setiap bagian. Catat pula perubahan yang disetujui setelah sesi pabrik dan tanyakan bagian bukti mana yang masih berlaku.

Dalam contoh hipotetis, satu panel tiba dalam tiga seksi dan salah satu dokumen pengiriman memakai kode internal pabrik. Tim menemukan kode tersebut pada pemetaan yang dilampirkan bersama laporan inspeksi. Mereka mencatat identitas seksi pada denah lokasi dan meneruskan referensi yang sama ke lembar SAT.

Bila sebuah komponen diganti setelah FAT, minta catatan identitas, alasan, dan gambar revisinya. Penanggung jawab teknis menentukan apakah perubahan memengaruhi hasil yang sudah diterima atau membutuhkan bukti tambahan. Perubahan itu perlu terlihat sebelum tim memakai laporan pabrik sebagai rujukan di lokasi.

![Kabinet distribusi utama Simetri pada foto katalog](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog kabinet distribusi utama Simetri. Bukti FAT dan SAT harus mengidentifikasi rakitan dan keadaan proyek yang benar-benar diperiksa.*

## Catat prasyarat lokasi dengan penanggung jawabnya

Susun daftar kesiapan untuk SAT bersama kontraktor instalasi, pemasok panel, dan pihak yang menerima hasil. Cantumkan dokumen akhir yang harus tersedia, peralatan yang harus sudah terhubung, dan persetujuan yang dibutuhkan. Prosedur pelaksanaan dan keselamatan mengikuti ketentuan proyek serta penanggung jawab yang berwenang.

Dalam contoh hipotetis, pemasangan panel telah selesai menurut jadwal, tetapi pemetaan data dari integrator belum diserahkan. Tim menyepakati bagian yang dapat ditinjau saat itu dan mencatat skenario yang menunggu antarmuka. Register menunjukkan kapan bukti lanjutan akan ditinjau dan pihak yang harus menyediakan data untuk menghindari kunjungan ulang yang belum siap.

Periksa apakah kondisi yang digunakan sebagai dasar uji telah tercapai pada hari pelaksanaan. Jika proyek menggunakan fasilitas sementara atau salah satu sistem belum tersedia, beri keterangan tentang pengaruh kondisi itu terhadap bukti. Minta persetujuan tertulis untuk setiap penyesuaian cakupan sesuai kontrak.

## Perlakukan temuan sebagai catatan yang mengikuti konfigurasi

Catat temuan dengan identitas panel, uraian keadaan, rujukan kriteria, dan bukti yang diminta untuk menutupnya. Jika ada perbaikan setelah FAT, tentukan apakah penutupan dapat diverifikasi melalui dokumen, pemeriksaan ulang di pabrik, atau pemeriksaan di lokasi. Dasarkan keputusan pada persyaratan dan kewenangan proyek.

Pada contoh hipotetis, label dua sirkuit perlu dikoreksi berdasarkan gambar yang disetujui. Penyedia mengirim revisi daftar label dan dokumentasi hasil. Tim menautkan bukti itu ke temuan FAT dan menetapkan pemeriksaan penerimaan barang yang relevan apabila kontrak mengharuskannya.

Jika temuan terkait fungsi di lapangan, buat tautan dari laporan lokasi kembali ke persyaratan awal. Tulis tindakan, tanggal, dan bukti penutupan yang masih ditunggu. Hindari menyisipkan status penerimaan pada berita acara tanpa identitas butir yang dimaksud, karena pembaca berikutnya perlu mengetahui syarat yang telah dinilai.

## Bandingkan hasil tanpa kehilangan kondisi pengujian

Cantumkan versi gambar, versi konfigurasi pengendali jika relevan, serta kondisi awal yang dicatat oleh tim. Ketika hasil FAT dan SAT berbeda, identifikasi perbedaan keadaan atau data sebelum menyimpulkan penyebabnya. Penelaah kemudian dapat memutuskan apakah perlu meminta bukti tambahan atau memeriksa kembali dokumen.

Dalam contoh hipotetis, alarm ditampilkan dengan nama yang sesuai pada panel di pabrik. Di lokasi, sistem gedung menampilkan nama berbeda untuk status yang sama. Tim menelusuri pemetaan dan catatan konfigurasi dari kedua tahap, lalu meminta pihak yang berwenang memastikan apakah hanya label yang berbeda atau perilaku fungsi juga perlu diperiksa ulang.

Bila skenario diperiksa ulang setelah perbaikan, simpan hasil terdahulu dan hasil baru bersama nomor temuan. Gunakan tanggal dan identitas pihak yang menerima hasil. Dokumen dapat menunjukkan alasan perubahan status tanpa menghapus jejak bagaimana masalah diketahui dan diselesaikan.

## Susun paket penerimaan yang bisa dibaca tim berikutnya

Gabungkan rencana inspeksi yang disetujui, hasil FAT, daftar pengiriman, pemetaan identitas ke lokasi, hasil SAT dan daftar temuan. Beri rujukan silang ke gambar akhir dan keputusan yang memengaruhi lingkup. Jika beberapa kontraktor terlibat, catat pemilik setiap dokumen sehingga pengelola dapat meminta klarifikasi pada pihak yang tepat.

Dalam contoh hipotetis, pemasok memberi laporan pemeriksaan rakitan, kontraktor instalasi menyerahkan gambar akhir, dan integrator menyerahkan hasil pembacaan status. Koordinator membuat satu daftar untuk menunjukkan fungsi yang dicakup masing-masing laporan. Saat laporan ditinjau, pembaca dapat menunjukkan bukti pabrik dan bukti lokasi tanpa mengandalkan penjelasan lisan.

Periksa apakah berita acara menggunakan istilah penerimaan secara spesifik. Sebut tahap dan unit yang dimaksud, serta syarat yang masih terbuka apabila ada. Jika izin pengiriman, penerimaan instalasi, dan penutupan administrasi memakai persetujuan berbeda, setiap persetujuan perlu rujukan yang dapat ditemukan.

## Uji keterlacakan satu skenario sebelum rapat ditutup

Pilih satu persyaratan yang memerlukan bukti di kedua tahap. Mulai dari spesifikasi, lalu ikuti hasil FAT, identitas panel yang dikirim, gambar lokasi, dan hasil SAT. Jika salah satu rujukan hilang, tulis pertanyaan yang menyebut dokumen dan kondisi yang masih dibutuhkan.

Pada contoh hipotetis, pembeli dapat menemukan hasil simulasi dan laporan integrasi, tetapi kedua berkas menyebut nama skenario berbeda. Mereka meminta pemetaan dengan revisi narasi operasi yang dipakai. Setelah rujukan diperbarui, pengelola dapat melihat kelanjutan pemeriksaan sejak pabrik sampai panel digunakan di lokasi.

Jika perubahan fasilitas diperkirakan setelah serah terima, beri catatan tentang konfigurasi dan keadaan yang dicakup hasil sebelumnya. Saat proyek bertambah, penanggung jawab dapat mencari bukti asal dan menentukan bagian yang masih relevan. Simpan nama dokumen, tanggal, dan pihak yang mengelola paket supaya proses itu tidak bergantung pada orang yang hadir saat pengujian.

Untuk informasi kategori panel dan navigasi situs, buka [beranda Simetri](/).

## Sepakati waktu pemeriksaan berdasarkan kesiapan antarmuka

Saat menyusun jadwal, minta setiap pemasok menyebut data atau peralatan yang harus tersedia agar fungsi yang dijanjikan dapat diperiksa. Jadwal FAT dapat dikaitkan dengan kesiapan rakitan dan dokumen, sedangkan jadwal SAT perlu mengikuti kesiapan instalasi serta peralatan terkait. Tuliskan syarat masuk untuk tiap sesi dalam rencana proyek.

Dalam contoh hipotetis, tanggal SAT bertepatan dengan pemasangan perangkat pemantauan. Tim meninjau daftar skenario dan menemukan bahwa pemeriksaan identitas panel dapat dilakukan lebih awal, sedangkan pengujian aliran data memerlukan perangkat pemantauan yang siap. Koordinator mengatur sesi sesuai cakupan yang telah disetujui dan memberi nomor berbeda pada catatan hasilnya. Kedua laporan lalu dirujuk pada berita acara yang sama.

Untuk pekerjaan bertahap, beri identitas area atau kelompok peralatan pada setiap keputusan. Satu laporan dapat mencakup sebuah lantai sementara lantai lain baru menerima barang. Minta pengelola pemeriksaan menyimpan daftar cakupan dan dokumen yang berlaku untuk tiap bagian, sehingga pembaca tidak memperluas arti penerimaan ke area yang belum diperiksa.

## Periksa tanggung jawab ketika hasil melibatkan beberapa paket

Jika pemeriksaan membutuhkan panel dan perangkat dari paket berbeda, tunjuk pihak yang memimpin skenario dan pihak yang memberikan masukan pendukung. Tentukan siapa yang mencatat hasil dan siapa yang berwenang memutuskan apabila kondisi uji berbeda dari rencana. Buat daftar yang dapat dibuka oleh peserta dari kedua paket.

Dalam contoh hipotetis, pemasok panel menyediakan kontak status dan integrator memetakan status ke laporan gedung. Lembar FAT dan SAT memakai satu identitas fungsi, tetapi masing-masing mencatat batas pemeriksaan yang dilakukan. Ketika satu status belum tampil, pengelola dapat menelusuri laporan pabrik dan hasil lokasi untuk menyusun pertanyaan teknis kepada pihak yang sesuai.

Sebelum paket ditutup, minta setiap pihak mengonfirmasi dokumen yang telah diterima dan pertanyaan yang masih terbuka. Catat perubahan waktu penyerahan serta kondisi yang diperlukan untuk memeriksa ulang bukti. Dengan demikian, laporan yang disimpan bersama gambar akhir dapat dipakai kembali ketika panel atau antarmukanya dimodifikasi oleh tim lain.

Lampirkan daftar peserta dan peran mereka pada berita acara setiap sesi. Jika penelaah hasil berbeda dari saksi, cantumkan tanggal telaah dan dokumen yang menjadi dasar persetujuannya.
