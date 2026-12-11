---
title: "Perbedaan ATS, AMF, dan Sinkronisasi Genset"
description: "Bedakan perpindahan sumber oleh ATS, permintaan start dari fungsi AMF, dan sinkronisasi sebelum operasi paralel genset."
slug: perbedaan-ats-amf-sinkronisasi-genset
cover: /img/panel-kontrol-genset-simetri.webp
coverAlt: "Kabinet kontrol genset Simetri pada foto katalog"
coverCaption: "Foto katalog panel kontrol genset. Fungsi yang tersedia mengikuti konfigurasi penawaran dan dokumen proyek."
status: draf
---

ATS atau *automatic transfer switch* menjalankan perpindahan suplai beban antara sumber yang direncanakan. AMF atau *automatic mains failure* berkaitan dengan pemantauan kegagalan sumber utama dan permintaan agar genset mulai beroperasi menurut urutan yang ditetapkan. Sinkronisasi mempersiapkan sumber AC untuk disambungkan ketika rancangan mensyaratkan operasi paralel. Dalam penawaran panel, tiap fungsi perlu dihubungkan dengan perangkat dan skenario yang akan dibuktikan.

Schneider Electric menunjukkan contoh ATS yang memindahkan beban dengan sumber yang tidak diparalelkan dalam *Electrical Installation Guide 2018*, halaman PDF 116. Manual TransferPacT DOCA0214EN menunjukkan contoh keluaran permintaan start genset dari modul perangkat transfer. Kedua dokumen memberi contoh bagaimana perpindahan daya dan permintaan start dapat dikoordinasikan dalam satu rancangan. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/) · [Manual TransferPacT](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0214EN).

Artikel ini membantu pengadaan dan tim operasi membaca skenario proyek dan menelusuri fungsi yang ditawarkan. Untuk konteks panel sumber dan distribusi, buka [panduan panel listrik](/panel-listrik) dan [panduan utama BlokSeT](/apa-itu-panel-blokset).

## ATS menentukan perpindahan suplai ke beban

Saat membaca penawaran, cari sumber yang dipilih oleh sistem transfer dan beban yang menerima suplai. Tunjukkan titik transfer pada diagram satu garis serta sebut keadaan yang harus didukung. Minta vendor menjelaskan perilaku tiap skenario sesuai spesifikasi, termasuk data yang dipakai untuk memastikan sumber tersedia.

Dalam contoh hipotetis, sebuah gedung menempatkan sistem transfer untuk sekelompok beban yang memerlukan sumber cadangan. Sumber normal dan genset menuju titik transfer yang sama. Tim memeriksa tag pada gambar dan mencatat bahwa kelompok beban lain berada di luar skenario yang akan dinilai oleh pengadaan.

Tanyakan jenis transisi yang dipersyaratkan. Jika dokumen menyebut operasi paralel pada suatu keadaan, minta penanggung jawab desain menjelaskan cara dan batas operasi pada skenario itu. Gambar contoh ATS pada panduan Schneider memberi konteks transfer tanpa paralel. Untuk rancangan lain, evaluasi perlu mengacu pada persyaratan proyek dan dokumen perangkat.

## AMF menunjukkan hubungan antara kondisi sumber dan permintaan start

Cari pihak yang memantau kondisi sumber normal, perangkat yang mengeluarkan permintaan start, dan perangkat yang menerima permintaan itu. Dokumentasikan arti status yang menunjukkan genset sudah siap untuk dipertimbangkan sebagai sumber. Pada manual TransferPacT, Schneider Electric menjelaskan contoh keluaran yang memberi permintaan start ke unit genset. [Manual TransferPacT](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0214EN).

Dalam contoh hipotetis, alarm tentang sumber normal diterima oleh pengendali. Permintaan start diteruskan kepada sistem genset dan informasi keadaan unit kembali ke panel. Tim menulis identitas tiap penyedia sinyal serta keterangan yang membedakan permintaan yang telah dikirim dan keadaan yang sudah diterima oleh pengendali.

Tanyakan apakah cakupan penawaran menggabungkan fungsi pemantauan dan start dengan perangkat transfer. Jika penyedia membagi fungsi antar panel, minta daftar antarmuka dan pihak yang bertanggung jawab. Bentuk paket dapat berbeda, sementara urutan yang diuji tetap mengikuti narasi proyek.

## Sinkronisasi perlu dikaitkan dengan sumber yang diparalelkan

Ketika proyek meminta operasi paralel, tunjuk kedua sisi yang akan dihubungkan pada diagram. Nyatakan apakah skenarionya menyangkut beberapa genset atau hubungan yang juga melibatkan sumber lain. Minta penanggung jawab desain menunjukkan kondisi, proteksi, dan persetujuan yang berlaku untuk skenario tersebut.

*Electrical Installation Guide 2018* halaman PDF 69 membahas contoh beberapa genset pada sistem tegangan menengah yang bekerja paralel. Schneider Electric membedakan tugas sinkronisasi dan penyambungan dari pembagian daya aktif dan reaktif setelah sumber bekerja bersama. Contoh tersebut menerangkan perbedaan fungsi. Persyaratan rakitan dan sistem aktual harus diperiksa sesuai dokumen proyek. [Electrical Installation Guide Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Dalam contoh hipotetis, satu fasilitas meminta dua genset bekerja bersama untuk kelompok beban tertentu. Tim menulis kebutuhan sinkronisasi dan kebutuhan pembagian beban sebagai baris yang bisa diperiksa. Mereka lalu meminta penyedia menunjukkan peralatan serta bukti yang menangani masing-masing fungsi.

![Kabinet distribusi utama Simetri pada foto katalog](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog panel distribusi utama Simetri. Hubungan panel distribusi, transfer, dan pengendali genset ditetapkan dalam diagram proyek.*

## Petakan fungsi ke satu skenario yang dapat ditinjau

Pilih keadaan operasi yang mudah dikenali, seperti hilangnya sumber normal. Dari narasi, catat peristiwa pemicu, sumber yang tersedia, respons yang diharapkan dan bukti kondisi akhir. Periksa apakah tiap langkah menyebut perangkat yang bertanggung jawab atau data yang diperlukan untuk melanjutkan.

Pada contoh hipotetis, pemilik fasilitas memasukkan skenario ketika sumber normal hilang dan unit cadangan tersedia setelah menerima permintaan start. Tim memisahkan ketentuan mengenai permintaan start dari pembuktian perpindahan suplai. Mereka kemudian menilai siapa yang bertanggung jawab atas setiap keluaran serta bagaimana status akan dicatat.

Jika skenario berikutnya menyangkut beberapa sumber beroperasi bersama, beri identitas yang berbeda pada daftar pengujian. Catat batas operasi yang ditetapkan untuk keadaan tersebut. Pemisahan skenario memudahkan penelaah melihat fungsi yang dibutuhkan pada kondisi operasi yang benar.

## Gunakan tabel untuk memeriksa lingkup vendor

Susun satu tabel yang dapat dibaca oleh penyedia panel, pemasok genset, dan integrator. Masukkan identitas sumber dan panel sesuai diagram. Cantumkan dokumen yang akan memperlihatkan fungsi, lalu periksa siapa yang akan membuktikannya.

| Fungsi | Pertanyaan untuk penawaran | Bukti yang diminta |
| --- | --- | --- |
| Transfer sumber | Sumber mana yang dipilih untuk kelompok beban? | Diagram dan deskripsi skenario transfer |
| AMF | Siapa yang memantau kondisi sumber dan memberi permintaan start? | Urutan operasi dan daftar antarmuka |
| Kesiapan genset | Sinyal apa yang menunjukkan unit siap? | Definisi status dan pemetaan perangkat |
| Sinkronisasi | Sumber mana yang perlu disiapkan untuk paralel? | Diagram dan narasi operasi paralel |
| Pembagian beban | Perilaku apa yang dibutuhkan sesudah operasi paralel? | Deskripsi fungsi dan rencana penerimaan |

Jika penyedia memberi istilah singkat tanpa uraian, tunjuk satu keadaan operasi dan minta penjelasan respons yang dijanjikan. Minta nomor gambar dan dokumen yang akan diperbarui. Ringkasan harga dapat dinilai kembali ketika lingkup teknis sudah jelas.

## Kaitkan bukti penerimaan dengan tiap fungsi

Jelaskan kebutuhan pemeriksaan di pabrik dan di lokasi sesuai kontrak. Minta masing-masing penyedia menyebut kondisi uji yang dicakup, bukti yang akan diserahkan, serta kerja sama yang diperlukan dari pihak lain. Jangan menetapkan sendiri ambang pengaturan atau prosedur dari contoh katalog untuk rancangan yang belum disetujui.

Dalam contoh hipotetis, satu penyedia menguji status permintaan start pada panelnya tetapi pemeriksaan dengan unit genset aktual baru dapat dilakukan di lokasi. Tim mencatat batas tahap pemeriksaan serta pihak yang menjadi penanggung jawab integrasi. Ketika hasil diterima, keduanya diperiksa terhadap skenario yang sama pada dokumen tender.

Jika suatu fungsi memerlukan data dari pemantauan gedung, minta daftar kondisi yang harus diperlihatkan serta rujukan sistem yang akan membacanya. Periksa apakah paket yang dinilai memasukkan pekerjaan integrasi atau hanya menyediakan antarmuka. Untuk kategori panel lainnya, buka [beranda Simetri](/).

## Baca kondisi ketika sumber normal kembali tersedia

Tambahkan keadaan pemulihan sumber normal ke narasi. Nyatakan sumber mana yang sedang memasok beban, bagaimana keadaan sumber normal dibuktikan, dan fungsi yang diminta setelah kondisi itu dikonfirmasi. Pastikan istilah yang dipakai pada narasi juga muncul pada daftar sinyal dan penawaran.

Dalam contoh hipotetis, sebuah fasilitas ingin memisahkan skenario perpindahan awal dan skenario kembali ke sumber normal. Tim operasi meminta kedua keadaan memiliki bukti sendiri. Tim pengadaan kemudian menanyakan siapa yang bertanggung jawab atas pengendalian unit setelah perubahan suplai dan bagaimana kondisi akhir dicatat pada laporan pemeriksaan.

Apabila dokumen hanya menyebut transfer otomatis tanpa arah yang dimaksud, minta penyedia menjelaskan skenario yang dijawab dalam harga. Catat apakah penjelasan berlaku untuk perpindahan ke genset, perpindahan kembali, atau keduanya. Jika pengguna ingin keadaan tertentu bergantung pada keputusan operator, rujuk persyaratan itu dalam daftar pemeriksaan.

## Bedakan kebutuhan layanan saat satu unit tidak tersedia

Periksa apa yang diharapkan ketika salah satu sumber belum siap atau ketika satu genset tidak masuk lingkup operasi untuk periode tertentu. Gunakan daftar keadaan yang disetujui oleh penanggung jawab teknis. Tujuannya adalah memastikan vendor memahami fungsi yang diminta tanpa menyimpulkan sendiri tindakan yang harus dilakukan pada kondisi tersebut.

Dalam contoh hipotetis, pengelola fasilitas merencanakan inspeksi satu genset pada saat operasi normal. Pengadaan menanyakan apakah skenario terkait perlu tercakup dalam narasi dan bukti penerimaan panel. Setelah persyaratan ditetapkan, penyedia memberi tanggapan yang menunjukkan bagian fungsi dan informasi keadaan unit yang akan ditangani.

Jika fasilitas menambah unit pada tahap berikutnya, pisahkan skenario untuk susunan awal dan susunan yang direncanakan. Beri identitas masing-masing unit pada diagram dan catat peralatan yang baru bersifat opsi. Langkah tersebut membantu pembeli memahami apakah harga yang diberikan mencakup operasi yang diperlukan sekarang atau juga persiapan untuk perluasan.

## Rekonsiliasi istilah antara pengendali dan laporan

Gunakan satu daftar pemetaan untuk istilah yang terlihat pada gambar, pengendali, dan sistem pemantauan. Periksa arti status seperti sumber tersedia, unit aktif, atau suplai tersambung menurut dokumen proyek dan manual perangkat. Identitas yang serasi membantu penyedia dan pengelola membahas bukti yang sama ketika fungsi ditinjau.

Dalam contoh hipotetis, layar panel menampilkan pemberitahuan bahwa suatu permintaan start telah dikirim. Pada laporan operasi, label yang lebih pendek dapat dibaca sebagai konfirmasi unit sudah berjalan. Tim meminta pemasok menuliskan definisi tiap status, asal informasinya, serta label yang akan digunakan pada tampilan dan catatan penerimaan.

Jika pengelola menginginkan laporan historis, tulis kejadian yang perlu dicatat dan siapa yang akan mengekspor data. Minta rujukan waktu yang dapat dibandingkan dengan catatan dari perangkat lain. Periksa juga apakah kebutuhan penyimpanan atau tampilan tersebut telah masuk lingkup paket atau perlu ditangani integrator.

## Tinjau dokumen ketika satu panel mencakup beberapa fungsi

Ada konfigurasi yang menempatkan lebih dari satu fungsi pada paket pengendalian yang sama. Dalam penelaahan, ikuti diagram dan daftar perangkat untuk melihat cakupan aktual yang ditawarkan. Simpan deskripsi fungsi dan tanggung jawab per skenario agar istilah pada judul paket tidak menggantikan pemeriksaan terhadap dokumen rinci.

Pada contoh hipotetis, penawaran menyebut panel ATS dan AMF dalam satu judul. Konsultan meminta daftar respons yang ditawarkan untuk keadaan sumber gagal, termasuk identitas asal permintaan start dan cara memverifikasi perpindahan suplai. Dengan demikian, daftar kegiatan pengujian dapat mencakup fungsi yang benar-benar diminta.

Jika vendor menambahkan opsi sinkronisasi dalam penawaran yang sama, minta penjelasan sumber dan operasi yang tercakup. Pastikan skenario itu memang ada pada spesifikasi. Jika masih menjadi usulan, simpan statusnya secara eksplisit dan beri rujukan kepada pihak yang berhak menilai konsekuensinya bagi desain dan pekerjaan di lokasi.

## Simpan pengujian dalam register skenario

Minta setiap skenario penerimaan memiliki pengenal, kondisi awal dan kriteria hasil yang disetujui. Sebut juga dokumen yang akan dipakai untuk merekam bukti dan siapa yang menerimanya. Catatan ini memudahkan penelaah menemukan hubungan antara persyaratan transfer, start, dan operasi paralel ketika semua fungsi dibahas dalam satu kontrak.

Dalam contoh hipotetis, sebuah berita acara menulis bahwa sistem gabungan telah diperiksa, sementara register tender berisi beberapa skenario berbeda. Tim meminta rujukan yang menunjukkan skenario mana yang telah dicakup dan bukti di mana hasilnya tersimpan. Mereka menandai pekerjaan yang masih menunggu pelaksanaan pada kondisi fasilitas yang telah disepakati.

Sebelum menutup evaluasi, ambil satu skenario dan minta rekan menelusuri dokumen dari diagram hingga hasil yang akan diserahkan. Jika tanggung jawab masih tidak jelas, catat pihak yang harus menjawab dan tanggal peninjauannya. Simpan perubahan bersama revisi penawaran agar pembeli dan penanggung jawab operasi mempunyai dasar yang sama.

Jika beberapa skenario memakai perangkat yang sama, catat kondisi yang membedakan masing-masing pada register. Pada pemeriksaan berikutnya, minta penyedia menautkan hasil untuk setiap keadaan ke pengenal skenario dan versi narasi yang diperiksa. Dokumen akhir kemudian dapat menunjukkan cakupan sebenarnya dari pekerjaan yang diterima dan dipakai sebagai rujukan ketika rancangan atau urutan operasi diperbarui.
Simpan persetujuan revisinya.
