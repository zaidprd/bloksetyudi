---
title: "Form 3b vs 4b pada BlokSeT: Apa yang Harus Terlihat di Gambar?"
description: "Bedakan pemisahan busbar, unit fungsional, dan terminal agar penilaian Form 3b atau 4b tidak berhenti pada foto kabinet."
slug: form-3b-vs-4b-panel-blokset
cover: /img/blokset-konstruksi.webp
coverAlt: "Detail konstruksi kabinet BlokSeT pada katalog Simetri"
coverCaption: "Foto katalog untuk konteks. Bukti konfigurasi dan mutu unit diperiksa pada dokumen proyek."
status: draf
---

Cara tercepat membedakan Form 3b dan Form 4b pada dokumen tender adalah menelusuri **terminal eksternal** satu feeder. Form 3b memisahkan terminal dan penghantar eksternal dari busbar, tetapi tidak menuntut pemisahan terminal antarfungsi seperti Form 4. Pada Form 4b, terminal eksternal dipisahkan antarunit dan berada di luar kompartemen unit fungsional terkait. Ini uraian batas pemisahan menurut [Gambar E36 panduan Schneider Electric, hlm. PDF 149](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=149), bukan pernyataan bahwa semua BlokSeT memakai susunan tersebut. Lihat [panduan utama BlokSeT](/apa-itu-panel-blokset).

![Kabinet BlokSeT tipe D dalam foto katalog Simetri](/img/blokset-d-simetri.webp)

*Foto katalog untuk konteks, bukan bukti susunan, rating, atau hasil pemeriksaan unit proyek.*

## Tentukan objek yang sedang dipisahkan

Busbar adalah jalur distribusi bersama; unit fungsional menjalankan suatu fungsi rangkaian; terminal eksternal adalah titik sambung untuk penghantar luar. Pada diagram yang dirujuk Schneider, subtipe Form 3 dan Form 4 dibaca melalui relasi pemisahan antara bagian tersebut. Pintu luar panel, jumlah kabinet, atau letak label tidak cukup untuk menyimpulkan form.

Gunakan gambar potongan atau detail yang menghubungkan tag feeder dengan unit fungsional dan terminalnya. Pada dokumen yang terlalu umum, minta legenda yang menjelaskan batas fisik, bagian terminal, serta rincian yang berubah antarfeeder atau antarseksi. Jangan menganggap satu detail tipikal otomatis berlaku di seluruh lineup.

| Pemeriksaan pada gambar | Form 3b | Form 4b |
| --- | --- | --- |
| Terminal dan penghantar eksternal terhadap busbar | Dipisahkan | Jangan hilangkan persyaratan pemisahan terhadap busbar |
| Terminal milik unit berbeda | Pemisahan antarterminal tidak dituntut seperti Form 4 | Perlihatkan batas terminal masing-masing unit |
| Letak terminal terhadap kompartemen unit yang dilayaninya | Gambar harus menunjukkan susunan yang ditawarkan | Terminal berada di luar kompartemen unit fungsional yang terkait |

## Contoh hipotetis: uraian spesifikasi belum terlihat pada potongan

Pembeli meminta Form 4b pada panel utama. GA hanya menunjukkan dimensi, pintu, dan arah masuk kabel. Detail pemasok memperlihatkan dua feeder, tetapi tidak menandai batas antara terminalnya. Reviewer tidak mengubah temuan menjadi “tidak sesuai” hanya karena gambar masih kurang lengkap. Ia meminta potongan beridentitas yang memperlihatkan terminal masing-masing feeder dan letaknya terhadap unit terkait, lalu menahan persetujuan klausul itu hingga bukti tersedia.

Jika gambar berikutnya menunjukkan kondisi berbeda untuk satu seksi, reviewer memetakan seksi itu secara terpisah. Ia tidak mengisi “Form 4b seluruh panel” dari detail satu feeder. Konfirmasi harus merujuk gambar dan konfigurasi yang akhirnya disetujui.

## Jangan gunakan angka form untuk klaim lain

Form menjelaskan batas pemisahan internal, bukan jaminan kinerja terhadap busur internal, nilai IP, atau izin memberi akses saat bertegangan. Persyaratan tersebut perlu dibahas terpisah dengan bukti dan prosedur proyek yang berlaku. Perhatikan edisi standar dan acuan kontrak, terutama jika spesifikasi menyebut turunan nasional atau keterangan tambahan.

Catat form yang diminta, lokasi detail pada lembar yang diterima, cakupan seksi dan status keputusan. Dokumentasi umum menjelaskan definisinya. Klaim konfigurasi proyek tetap memerlukan gambar resmi atau foto asli yang benar-benar membuktikan susunan yang dimaksud.

## Cara menelusuri satu feeder pada gambar

Mulai dari nomor feeder yang sama pada SLD dan daftar peralatan, lalu cari unit fungsionalnya pada gambar tampak. Cari penjelasan yang menempatkan busbar, unit, terminal dan jalur kabel pada potongan yang relevan. Saat satu detail kurang jelas, minta perancang menjelaskan dengan legenda atau potongan tambahan sebelum persetujuan.

Ulangi pada beberapa feeder yang ukuran dan pengaturannya berbeda. Satu gambar contoh berguna, tetapi gambar panel aktual diperlukan untuk memahami seperti apa penerapannya pada kabinet yang dipesan. Bila satu lineup memiliki seksi dengan kebutuhan berbeda, tuliskan apa yang berlaku untuk setiap seksi.

## Form dan kebutuhan lain dalam spesifikasi

Tingkat IP menjelaskan kondisi proteksi yang berbeda dari hubungan antarkompartemen. Kebutuhan kinerja saat gangguan internal juga punya dokumen dan kriteria sendiri. Jangan mengambil kesimpulan tentang salah satunya dari angka form saja. Perencana harus membaca persyaratan yang diminta dan dokumen yang diajukan secara terpisah.

Periksa apakah pengaturan terminal masih memungkinkan akses dan ruang kabel yang dibutuhkan proyek. Pertanyaan yang berguna antara lain apakah jalur kabel masuk dari atas atau bawah, di sisi mana kabel berakhir, dan apakah kondisi ruang teknis memungkinkan pendekatan sesuai gambar. Hal ini sebaiknya dibahas sebelum ukuran kabinet dan jalur kabel final disepakati.

| Yang tertulis di proyek    | Yang harus diperlihatkan pemasok                                                          |
|----------------------------|-------------------------------------------------------------------------------------------|
| Form 4b pada panel utama   | Potongan yang menunjukkan ruang terminal setiap feeder dan letaknya terhadap unit terkait |
| Kabel masuk dari bawah     | Gambar jalur kabel dan area terminal pada konfigurasi yang ditawarkan                     |
| Ukuran ruang terbatas      | Dimensi lineup, posisi pintu atau penutup, dan akses yang diperlukan                      |
| Ada konfigurasi alternatif | Daftar perbedaan dan dokumen yang direvisi jika alternatif diterima                       |

## Contoh redaksi klarifikasi

> Mohon tunjukkan posisi terminal penghantar eksternal untuk feeder yang tercantum pada SLD. Lampirkan gambar dengan penanda bagian busbar, unit fungsional, dan ruang terminal. Cantumkan bagian mana dari penawaran yang masih menunggu penyesuaian setelah data kabel final.

Untuk evaluasi internal, simpan gambar hasil klarifikasi bersama revisi tender. Jika pemasok mengganti susunan karena data kabel atau dimensi berubah, minta penilaian ulang atas pemisahan yang diminta. Nomor form yang tersalin dari halaman depan penawaran tidak cukup untuk menelusuri perubahan tersebut.

Bila kabinet yang dinilai juga memuat kapasitor bank, pisahkan kebutuhan fungsi dan data faktor daya dari pembahasan form. [Panduan BlokSeT tipe Dc](/panel-blokset-tipe-dc) memberi konteks data khusus untuk bagian kompensasi daya reaktif.

## Periksa konsistensi gambar untuk setiap seksi yang berbeda

Catat satu atau beberapa feeder yang mewakili setiap bentuk fisik yang berbeda di lineup. Pilih berdasarkan dokumen, misalnya feeder dengan posisi terminal berbeda atau seksi yang baru berubah setelah klarifikasi. Ini bukan metode sampling untuk menyatakan kepatuhan seluruh rakitan. Gunakan contoh untuk menguji apakah gambar menyediakan cara menelusuri setiap tipe seksi; minta bukti lingkup penuh yang berlaku untuk konfigurasi pesanan.

Gunakan satu ID untuk setiap pertanyaan. Contohnya: F-03 meminta posisi ruang terminal pada seksi distribusi, revisi potongan yang menjawabnya, dan tanda pemisah antarunit pada gambar. Jika pemasok menjawab dengan gambar milik seksi lain, pertahankan pertanyaan terbuka. Jika konfigurasi memang sama, minta pemetaan tertulis dari dokumen acuan ke seksi yang sedang diperiksa; jangan menyamakan ukuran pintu dengan kesamaan konfigurasi.

| Kondisi dokumen | Catatan evaluasi | Penutupan yang dapat diperiksa |
| --- | --- | --- |
| Label Form 4b tertulis, potongan terminal tidak ada | Klaim ada; bentuk internal belum terlihat | Potongan pada revisi yang berlaku dengan penanda bagian terkait |
| Gambar hanya menunjukkan satu jenis feeder | Lingkup belum menjelaskan variasi seksi | Daftar seksi yang dicakup dan rujukan bila bentuknya berbeda |
| Pemasok menawar ulang karena dimensi berubah | Revisi sebelumnya tidak cukup | Perbandingan kondisi lama dan baru serta penilaian perubahan |
| Gambar relasi terminal ada, persyaratan lain belum dijawab | Bukti ini menjawab pemisahan saja | Tutup item form terpisah dari item IP, gangguan internal, dan akses |

## Jangan pakai persetujuan satu dokumen untuk dokumen lain

Dalam contoh hipotetis, tim menerima gambar dengan penanda terminal tetapi belum mendapat keterangan apakah ruang di luar kabinet mencukupi setelah peralatan lain ditempatkan. Pertanyaan pertama masih bisa dievaluasi dari gambar pemisahan internal. Pertanyaan kedua perlu gambar koordinasi lokasi yang menyebut semua peralatan. Satu catatan “gambar disetujui” tidak boleh menutup keduanya bila hanya salah satu yang diperiksa.

Setelah pilihan disetujui, simpan daftar seksi, potongan yang relevan, serta jawaban klarifikasi dalam paket submittal. Bila gambar akhir berbeda, bandingkan revisi terhadap ruang lingkup yang sudah ditelaah sebelum mengubah catatan penerimaan. Jangan menempel ilustrasi rujukan sebagai bukti terpasang; bukti harus berasal dari gambar yang berlaku atau dokumen sah untuk konfigurasi aktual.

Lihat [beranda Simetri](/).

## Uji gambar dengan dua feeder yang berdampingan

Pilih dua feeder yang menempati seksi sama. Pada salinan peninjauan, catat identitas unit masing-masing, lokasi busbar dan lokasi terminal eksternal. Minta pemasok menunjukkan potongan yang memperlihatkan batas fisik di setiap lokasi. Lakukan penelusuran kedua dari terminal ke unit yang dilayani untuk memastikan gambar memakai identitas yang sama dengan daftar feeder.

Dalam contoh hipotetis, gambar tampak depan menempatkan dua unit dalam ruang yang berbeda. Potongan samping menunjukkan terminal di area kabel, tetapi tidak cukup jelas untuk mengetahui pemisahan antar terminal yang terkait dengan kedua unit. Penelaah meminta detail terminal dengan identitas feeder dan rujukan pemisahan. Ia mencatat bahwa gambar awal membantu mengenali susunan dan detail tambahan dibutuhkan untuk mengevaluasi klaim Form 4b.

Bila gambar pemasok menunjukkan dua opsi, minta penamaan terpisah dan tunjuk tuntutan kontrak yang dijawab setiap opsi. Jika salah satu hanya diajukan sebagai alternatif, simpan keputusan yang menjelaskan syarat penilaiannya. Ketika opsi dikoreksi, mintalah denah dan potongan yang merujuk susunan sepadan agar status tidak berubah hanya karena nama opsi sudah diganti.

## Periksa titik di mana gambar dan ruang bertemu

Pada pembahasan kabel masuk, minta penampang yang menunjukkan arah penghantar eksternal sesuai konfigurasi yang diajukan. Cocokkan posisi yang digambar dengan kondisi ruang pada dokumen koordinasi. Jika perubahan lokasi masuk membuat penyedia memilih detail lain, minta bukti bahwa bentuk pemisahan yang dinyatakan tetap berlaku untuk pilihan akhir.

Dalam contoh hipotetis, rencana awal masuk kabel dari bawah berubah setelah pemeriksaan denah. Pemasok mengusulkan susunan baru dengan terminal di lokasi lain. Tim meminta potongan yang sudah diperbarui dan meminta penanggung jawab menilai apakah bukti awal masih mencakupnya. Status pada daftar teknis mengikuti hasil pemeriksaan revisi itu.

Simpan identitas gambar bersama keputusan setiap seksi. Sebelum meneruskan ke penerimaan, minta penelaah membuka satu baris matriks dan menunjuk detail terminalnya. Jika penjelasan tentang batas pemisahan belum bisa ditelusuri, catat pertanyaan yang menunggu jawaban dan hindari memakai foto luar kabinet untuk menutupnya.
