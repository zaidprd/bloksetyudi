---
title: "Verifikasi Desain vs Verifikasi Rutin IEC 61439: Bukti Mana yang Diminta?"
description: "Tentukan kapan membaca verifikasi desain, kapan meminta laporan rutin per rakitan, dan apa yang tidak otomatis dibuktikan oleh FAT."
slug: verifikasi-desain-rutin-iec-61439
cover: /img/blokset-konstruksi.webp
coverAlt: "Detail konstruksi kabinet BlokSeT pada katalog Simetri"
coverCaption: "Foto katalog untuk konteks. Bukti konfigurasi dan mutu unit diperiksa pada dokumen proyek."
status: draf
---

Verifikasi desain menjawab **apakah desain rakitan yang dinilai memenuhi karakteristik yang disyaratkan**. Verifikasi rutin menjawab **apakah rakitan individual yang dibuat telah diperiksa sesuai persyaratan yang berlaku**. Untuk persetujuan panel, dua bukti itu harus bisa ditelusuri ke konfigurasi dan unit yang relevan; laporan yang satu tidak menggantikan yang lain.

[Electrical Installation Guide Schneider Electric, hlm. PDF 146](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=146) menjelaskan peran pemilik desain awal dan pembuat rakitan; [Fig. E35, hlm. PDF 148](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=148) memperlihatkan kategori verifikasi rutin. Gunakan panduan itu sebagai penjelasan teknis, lalu cocokkan edisi standar yang dirujuk oleh kontrak dan dokumen proyek. Untuk konteks sistem panel, lihat [panduan utama BlokSeT](/apa-itu-panel-blokset).

![Kabinet BlokSeT tipe D dalam foto katalog Simetri](/img/blokset-d-simetri.webp)

*Foto katalog untuk konteks, bukan bukti susunan, rating, atau hasil pemeriksaan unit proyek.*

## Cocokkan desain dengan konfigurasi yang akan dibuat

Daftar rancangan yang dirujuk harus menyebut objek dan karakteristik yang sedang dinilai. Minta pemasok menunjukkan bagaimana konfigurasi penawaran tercakup dalam bukti: dokumen acuan, identitas versi, batas berlaku dan perubahan terhadap konfigurasi yang dirujuk. Dokumen desain umum hanya membantu sebagai titik awal sampai kaitan dengan konfigurasi ditunjukkan.

Cara pembuktian dapat berbeda menurut karakteristik dan edisi standar. Jangan menganggap semua karakteristik memakai satu metode pembuktian yang sama atau bahwa sebuah foto konstruksi menggantikan dokumen verifikasi desain.

## Cocokkan laporan dengan unit yang sudah dibuat

Gunakan tag atau nomor unit, versi gambar pekerjaan, dan identitas laporan untuk memastikan laporan rutin benar-benar mencakup barang yang akan diterima. Jika laporan memakai nomor internal pabrik, minta pemetaan ke tag proyek dan daftar unit. Bila laporan memuat pengecualian, lihat apakah sudah ditutup atau masih perlu penanggung jawab dan tindak lanjut.

| Pertanyaan | Bukti yang dicari | Jika bukti belum cocok |
| --- | --- | --- |
| Konfigurasi apa yang dicakup? | Rujukan verifikasi desain dan batas penerapan | Minta pemetaan konfigurasi dan daftar deviasi |
| Unit mana yang sudah diperiksa? | Laporan rutin yang dapat ditelusuri ke unit | Minta penanda unit atau pemetaan ke dokumen |
| Apa yang disaksikan pembeli? | Agenda dan laporan FAT sesuai lingkup yang disepakati | Pisahkan pemeriksaan standar dan kriteria tambahan pembeli |
| Apa yang berubah? | Daftar perubahan dan penilaian cakupan bukti | Tahan persetujuan untuk poin yang terpengaruh |

## Contoh hipotetis: satu komponen berubah

Pemasok mengajukan penggantian pemutus setelah gambar awal disetujui. Bukti desain sebelumnya merujuk konfigurasi dengan pemutus terdahulu. Tim mencatat identitas model yang berubah dan meminta pemilik desain menunjukkan apakah karakteristik rakitan yang terpengaruh masih tercakup. Tim tidak menyimpulkan “setara” hanya karena arus nominal tercantum sama.

Saat barang selesai, hasil pemeriksaan rutin mengacu pada unit aktual dan revisi final. FAT boleh mencakup pemeriksaan yang disaksikan pembeli, tetapi tanda tangan berita acara FAT tidak membuktikan bahwa semua karakteristik desain tercakup jika dokumen dasarnya belum tersedia. Tutup setiap klaim berdasarkan bukti yang menjawabnya, tanpa mencampur persetujuan desain dengan penerimaan unit.

## Pisahkan keputusan pada tiga titik proyek

Sebelum PO, minta pembuat rakitan menguraikan bukti desain yang akan berlaku pada konfigurasi penawaran dan laporkan karakteristik yang belum tercakup. Sebelum pembuatan, bandingkan konfigurasi yang disetujui dengan lingkup bukti yang dipetakan. Menjelang penerimaan, periksa bukti rutin per unit yang selesai, daftar perubahan, dan berita acara kegiatan yang memang dijadwalkan untuk disaksikan. Setiap titik menjawab pertanyaan berbeda dan perlu penanggung jawabnya sendiri.

Pemilik spesifikasi sebaiknya menyatakan jenis bukti, identitas objek yang harus dapat ditelusuri, dan kapan penjelasan tertulis diperlukan. Pemasok menunjukkan dokumen yang berlaku; penelaah memeriksa kecocokannya dengan kontrak. Petugas pengadaan mencatat jejak keputusan, bukan memilih sendiri metode pembuktian atau menentukan kapan desain memenuhi persyaratan.

## Catat lingkup bukti desain per karakteristik

Jangan memakai pernyataan umum tentang satu keluarga panel untuk menutup seluruh baris penilaian. Minta register yang menghubungkan permintaan proyek dengan bukti yang dikutip, misalnya titik pencocokan dimensi, konfigurasi, jenis rakitan, dan batas berlaku yang dinyatakan. Salin kondisi yang disebut pada sumber. Bila kondisi proyek berbeda, minta pemilik desain menjelaskan keberlakuan bukti atau dokumen tambahan yang diperlukan.

[Daftar kategori verifikasi desain Schneider, Gambar E34](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=147) menunjukkan mengapa metode pembuktian tidak sama untuk semua karakteristik. Jangan memakai satu tabel katalog seolah-olah merupakan ringkasan verifikasi yang berlaku untuk semua varian. Ingat juga perbedaan antara rujukan untuk perangkat dan rujukan untuk rakitan: perangkat di dalam panel tidak otomatis membuktikan karakteristik panel lengkap.

| Baris register | Contoh isi yang berguna | Jika tidak dapat ditelusuri |
| --- | --- | --- |
| Persyaratan | Kutipan pasal proyek, karakteristik, dan tag yang terkena | Tanyakan kriteria yang dipakai dan pada unit mana |
| Rujukan desain | Nomor dokumen, revisi, bagian dan syarat berlaku | Minta pemasok menunjuk lampiran yang benar-benar digunakan |
| Perubahan | Komponen atau susunan yang diubah dan revisi terkait | Minta alasan pemilihan dan penilaian dampak dari pihak berwenang |
| Penerimaan unit | Daftar tag, identitas rakitan dan nomor laporan rutin | Minta pemetaan laporan ke unit sebelum menutup baris |
| Penyaksian pembeli | Lingkup agenda, temuan yang ditutup, dan keputusan tertulis | Jangan isi status lengkap hanya dari tanda tangan kehadiran |

## Jadikan bukti rutin dapat diambil kembali

Dalam paket penerimaan, minta bukti lengkap yang menunjukkan identitas rakitan, versi dokumen serta status pemeriksaan yang relevan. Gunakan daftar tag yang sama pada packing list dan dokumen serah terima. Jika pabrik menggunakan nomor internal, pemetaannya perlu disertakan agar penerima tidak bergantung pada orang yang menghadiri sesi penyaksian.

Bila ada temuan terbuka, bedakan status “dicatat”, “ditindaklanjuti”, “bukti penutupan diterima”, dan “disetujui pihak berwenang”. Dengan begitu, dokumen tidak terlihat lengkap hanya karena daftar temuan sudah memiliki nomor. Jika satu laporan mencakup beberapa unit, mintalah penjelasan cakupan untuk tiap unit; judul dokumen saja tidak menunjukkan objek mana yang benar-benar diperiksa.

## Contoh hipotetis kedua: rakitan produksi berbeda dari gambar awal

Pada proyek fiktif, gambar sampul penawaran menyebut satu lineup sementara di sesi penerimaan tertera dua kelompok pengiriman. Pada kelompok pertama, satu bagian mengikuti gambar awal dan bagian lain mengikuti revisi yang dikeluarkan setelah klarifikasi. Berkas laporan rutin menggunakan nomor internal masing-masing kelompok, sedangkan register pemilik memakai tag instalasi.

Tim meminta dua pemetaan. Pertama, pemasok menunjukkan hubungan tiap konfigurasi final dengan dokumen bukti desain yang dirujuk dan menjelaskan status perubahan. Kedua, pabrik memetakan laporan rutin ke rakitan atau seksi yang menjadi cakupannya. Tim tidak menyatakan laporan kosong atau keliru hanya karena ID berbeda; perbedaannya dicatat sampai terdapat bukti tertulis. Persetujuan bagian yang jelas tidak dipakai untuk mengesahkan bagian yang masih terbuka.

Jika pemetaan memperlihatkan ada bukti yang tidak mencakup salah satu bagian, pertanyaan itu dikembalikan kepada pihak berwenang untuk dinilai. Tim tidak mengisi sendiri hasil uji atau mengambil angka dari konfigurasi serupa. Selisih, keputusan dan dokumen pembetulan menjadi bagian dari jejak penerimaan.

## Kaitkan FAT dengan kontrak tanpa mengubah arti bukti

FAT adalah agenda yang disepakati pembeli dan pemasok, bukan sinonim untuk satu jenis verifikasi. Sebagian bukti rutin dapat tersedia ketika pembeli datang. Pihak proyek juga dapat menyepakati pemeriksaan dokumen atau demonstrasi lain yang relevan. Jangan menafsirkan kegiatan yang disaksikan sebagai pengganti karakteristik desain yang tidak pernah ditinjau.

Pada agenda, buat tiga kolom: **bukti desain untuk ditelaah**, **laporan rutin untuk dicocokkan**, dan **kegiatan pembeli untuk disaksikan**. Sebelum mengesahkan berita acara, pastikan keputusan pada setiap kolom punya cakupan dan batas yang jelas. Jika suatu kegiatan belum dapat dilaksanakan atau bukti tidak tersedia, tetapkan tindakan lanjut secara eksplisit.

Lihat [beranda Simetri](/).

## Baca satu baris bukti dari spesifikasi sampai penerimaan

Untuk membuat daftar penilaian, pilih satu persyaratan dan catat karakteristik yang diminta, identitas gambar, dan dokumen verifikasi yang diajukan. Minta penelaah menetapkan apakah dokumen itu berlaku untuk konfigurasi yang dipilih. Lalu tentukan laporan hasil mana yang perlu dicocokkan dengan unit fisik ketika perakitan selesai.

Dalam contoh hipotetis, satu baris spesifikasi meminta bukti untuk tingkat proteksi selungkup. Pemasok membawa ringkasan keluarga kabinet dan gambar konfigurasi yang mempunyai bukaan tambahan. Penelaah meminta dokumen yang menunjukkan apakah konfigurasi dan bukaan tersebut sudah dicakup. Saat rakitan diserahkan, tim mencatat identitas unit dan hasil pemeriksaan yang berlaku melalui laporan yang ditautkan ke persyaratan tersebut.

Untuk baris fungsi kendali, cocokkan dokumen kerja dengan daftar skenario yang sudah disepakati. Catat identitas gambar, keadaan awal, dan bukti hasil. Jika kontrak meminta penyaksian fungsi, tunjuk apakah kegiatan itu termasuk dalam agenda FAT untuk unit tersebut. Penerima dapat membaca hubungan antar bukti dengan mengetahui siapa yang bertanggung jawab dan persetujuan apa yang diminta pada setiap tahap.

## Selaraskan rujukan standar dengan dokumen kontrak

Periksa edisi dan bagian standar yang dirujuk spesifikasi. Tanyakan kepada pihak yang berwenang dokumen apa yang dipakai jika katalog atau ringkasan mengutip versi berbeda. Ketika rujukan berlaku untuk keluarga desain tertentu, catat identitas keluarga serta batas yang dinyatakan pada bukti agar pembaca dapat memeriksa kaitannya dengan konfigurasi proyek.

Pada contoh hipotetis, satu penawaran mencantumkan keterangan standar tanpa menyebut jenis dokumen yang akan diserahkan. Pemasok menambahkan daftar bukti per karakteristik setelah menerima pertanyaan. Tim memeriksa ketersediaan dokumen sebelum persetujuan konfigurasi dan menetapkan jadwal untuk bukti yang baru tersedia setelah rakitan dibuat.

Sebelum rapat penerimaan, minta seorang pembaca mengambil satu tag dan membuka kedua kelompok bukti. Bila referensi berhenti pada halaman sampul atau laporan tidak menunjukkan cakupan unit, tulis dokumen yang perlu dilengkapi. Bawa rujukan itu ke berita acara sehingga hasil dapat dibaca bersama gambar final dan daftar tindakan.
