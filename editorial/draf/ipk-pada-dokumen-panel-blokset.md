---
title: "Arti Ipk pada Dokumen Panel BlokSeT"
description: "Baca Ipk sebagai nilai puncak pada dokumen rakitan panel, lalu cocokkan objek, konfigurasi, dan hasil studi sebelum menerima penawaran."
slug: ipk-pada-dokumen-panel-blokset
cover: /img/blokset-d-simetri.webp
coverAlt: "Kabinet BlokSeT tipe D dengan pintu terbuka"
coverCaption: "Foto katalog Tipe D sebagai konteks rakitan panel. Nilai Ipk untuk BlokSeT Lean dirujuk dari tabel pabrikan."
status: draf
---

Ipk pada dokumen rakitan panel menyatakan nilai puncak arus yang dapat ditahan dalam kondisi yang dinyatakan. Saat meninjau penawaran, cari objek yang dirujuk di sebelah angka itu dan cocokkan dengan nilai puncak yang relevan dari studi proyek. Jika penawaran atau studi hanya menulis angka dalam kA tanpa menyebut puncak atau RMS, mintalah penjelasan sebelum mengambil keputusan.

Brosur Schneider Electric *BlokSeT Lean* 998-22875352, halaman PDF 16, memberi contoh cara nilai itu ditulis. Pada tabel rakitan Lean, baris busbar utama horizontal dan busbar distribusi vertikal mencantumkan Icw hingga 100 kA RMS selama 1 detik, dengan arus puncak Ipk hingga 220 kA. Keduanya adalah batas katalog pada baris yang disebut, sehingga kecocokan konfigurasi yang ditawarkan perlu dikonfirmasi. [Dokumentasi BlokSeT Schneider Electric](https://www.se.com/id/id/product-range/820-blokset/).

Baca [panduan utama BlokSeT](/apa-itu-panel-blokset) untuk konteks keluarga produk dan [panduan panel listrik](/panel-listrik) jika berkas pengadaan mencakup beberapa jenis rakitan. Pembahasan ini berfokus pada peninjauan bukti Ipk pada satu objek rakitan, termasuk bagaimana data tersebut dibedakan dari keterangan pemutus dan kolom lain pada studi.

## Baca angka bersama simbol dan lokasi pada tabel

Mulai dengan menemukan judul dokumen, edisi, dan baris tempat nilai muncul. Salin simbol, satuan, jenis nilai, serta objeknya ke lembar evaluasi. Angka yang tampil tanpa nama objek belum memberi cukup informasi untuk memutuskan apakah bukti tersebut mendukung konfigurasi panel yang sedang dinilai.

Dalam brosur Lean, nilai puncak yang dicantumkan memiliki konteks dua baris busbar dan terkait dengan tabel data kelistrikan model tersebut. Ketika pemasok menuliskan 220 kA pada penawaran Lean, mintalah referensi ke objek dan dasar data untuk susunan yang diajukan. Bukti yang dirujuk perlu menunjukkan batas berlakunya terhadap keputusan proyek.

Catat kata seperti hingga ketika menyalin angka katalog. Kata itu menunjukkan nilai batas yang ditampilkan dokumen dan memerlukan penjelasan lebih lanjut pada penawaran yang menyebut tag tertentu. Minta pemasok menuliskan nilai yang diajukan untuk tag itu bersama rujukan konfigurasi serta dokumen yang mendukungnya.

Jika angka muncul pada brosur dan lembar penawaran, pertahankan dua rujukan terpisah. Berkas katalog memberi konteks produk dan lembar penawaran menyatakan apa yang diklaim untuk pengadaan. Evaluator dapat menelusuri hubungan keduanya tanpa mengasumsikan bahwa semua opsi memakai nilai yang sama.

## Pisahkan kA puncak dan kA RMS pada lembar evaluasi

Siapkan kolom khusus untuk jenis besaran. Pada contoh tabel Lean, Icw ditulis sebagai RMS dengan durasi satu detik dan Ipk ditulis sebagai puncak. Pemisahan kolom mencegah angka dibandingkan hanya karena keduanya memakai satuan kA.

Pada kasus hipotetis, penawaran memuat 100 kA RMS pada satu baris dan 220 kA puncak pada baris lain. Studi proyek juga mencantumkan dua besaran, tetapi ringkasan tender hanya menyalin satu angka tanpa penanda. Mintalah perancang mengidentifikasi keluaran studi yang digunakan untuk tiap baris sebelum memberikan status pemenuhan.

Jika perancang belum menerbitkan nilai untuk titik yang dibahas, catat status kebutuhan masih terbuka. Sebutkan titik, jenis besaran dan versi studi yang dibutuhkan. Dengan demikian pemasok bisa memahami pertanyaan teknis sementara evaluator menyimpan keputusan sampai ada data yang dapat diperiksa.

Pada rapat tender, minta satu peninjau membaca baris tanpa bantuan penyusun tabel. Ia harus dapat menyebut objek, besaran, dan alasan membandingkannya dengan data proyek. Jika masih ada pertanyaan tentang sumber angka atau jenis arus, perjelas kolom sebelum angka dipakai dalam keputusan.

## Gunakan matriks yang memisahkan objek dan sumber

Tabel ini merupakan contoh pemeriksaan dokumen. Untuk proyek aktual, isi nilai, lokasi, model dan kondisi berdasarkan data yang disetujui.

| Baris | Objek | Besaran yang dicari | Bukti yang diperiksa |
| --- | --- | --- | --- |
| Kebutuhan pada titik LV-A | Titik pada sistem proyek | Arus gangguan puncak untuk skenario yang ditetapkan | Studi yang disahkan dan rujukan titik |
| Bukti rakitan | Bagian rakitan yang ditawarkan | Ipk dalam kA puncak | Dokumen yang mencakup konfigurasi tersebut |
| Pemeriksaan durasi | Rakitan atau bagian yang relevan | Icw dalam kA RMS beserta waktu | Rujukan pembuktian dan batas kondisi |
| Pemeriksaan pemutus | Model perangkat yang ditawarkan | Parameter perangkat sesuai kebutuhan proyek | Lembar data resmi untuk model dan kondisi |
| Keputusan | Tag penawaran yang ditinjau | Kesesuaian objek dan besaran | Catatan evaluasi beserta rujukan |

Tambahkan satu kolom untuk status bukti. Jika angka puncak ada pada dokumen tetapi cakupan model belum jelas, tulis kondisi tersebut secara eksplisit. Jangan mengisi status pemenuhan sampai rujukan konfigurasi dapat ditemukan oleh peninjau lain.

![Deretan kabinet LVMDP Simetri dengan pintu tertutup](/img/Panel-LVMDP-Simetri.webp)

*Foto katalog LVMDP Simetri untuk konteks rakitan. Nilai puncak dan kondisi untuk konfigurasi tertentu diperiksa pada dokumen teknis.*

## Telusuri hubungan dengan data pemutus

Bila lembar perangkat juga menyebut angka dalam satuan kA, simpan di baris terpisah dan tulis objek serta simbolnya. Minta pemberi penawaran menunjukkan parameter yang mereka gunakan untuk menilai pemutus dan parameter yang membuktikan rakitan. Pembagian ini membantu evaluator melihat bagian mana dari bukti yang masih kurang.

Dalam contoh hipotetis, sebuah ringkasan menyebut rating hubung singkat tetapi lampirannya hanya berisi lembar untuk satu pemutus. Peninjau mencatat bahwa lampiran dapat dipakai untuk memeriksa perangkat yang diidentifikasi, serta membuka tindakan terpisah untuk meminta bukti rakitan. Pertanyaan tersebut menyebut tag, objek, dan besaran puncak yang perlu dinyatakan.

Jika seorang peserta menawarkan pengganti model, mintalah ia menyebut data yang berubah dan rujukan konfigurasi baru. Perancang dapat memeriksa pengaruh perubahan terhadap paket yang sedang dievaluasi. Simpan kondisi sebelum dan sesudah sehingga keputusan yang sudah dibuat tidak otomatis diterapkan pada penawaran yang berbeda.

## Pastikan skenario studi dan titik pembanding cocok

Catat titik studi yang dirujuk pada diagram, nomor revisi, dan kondisi sumber yang dipakai. Jika proyek mempunyai beberapa keadaan operasi, minta penanggung jawab studi menentukan kasus mana yang berlaku untuk pemeriksaan serta alasan pemilihannya. Berikan data tersebut kepada evaluator dan pemasok melalui dokumen yang sama.

Pada contoh hipotetis, ringkasan studi mencantumkan titik LV-A dan LV-B di halaman yang sama. Pemasok memakai nilai yang diambil dari baris LV-B untuk menjelaskan LV-A. Peninjau meminta padanan dari diagram, identitas titik serta koreksi pada bukti yang digunakan untuk menghindari keputusan yang merujuk titik berbeda.

Periksa juga tanggal ketika studi ditinjau dan kondisi yang akan memerlukan pemeriksaan ulang. Perubahan sumber atau bagian penataan dapat membuat evaluator perlu kembali ke data proyek dan dokumen konfigurasi. Catat siapa yang memutuskan kebutuhan pemeriksaan ulang serta cara menyampaikan keputusan pada peserta tender.

## Ajukan pertanyaan yang bisa dijawab secara tertulis

Satu permintaan klarifikasi dapat menyebut tag, nilai yang tertulis, sumber angka dan jenis bukti yang masih dibutuhkan. Misalnya, minta pemasok mengidentifikasi nilai Ipk untuk bagian rakitan yang diajukan dan menunjukkan halaman yang menghubungkannya dengan penataan yang ditawarkan. Sertakan versi penawaran agar jawaban dapat digunakan oleh tim pengadaan.

Jika dokumen pendukung memuat beberapa pilihan, minta perusahaan menunjukkan kondisi yang berlaku untuk tiap bagian yang dinilai. Apabila rujukannya hanya materi pemasaran tingkat keluarga, simpan rujukan tersebut dan mintalah penjelasan tambahan untuk konfigurasi proyek. Beri tenggat penutupan berkaitan dengan tahap evaluasi yang membutuhkan keputusan.

Setelah jawaban tiba, tulis keputusan per baris dan simpan rujukan yang akan dimasukkan pada berkas persetujuan. Bila data studi masih menunggu, tetapkan orang yang akan memasukkan angka yang benar dan mengulang penilaian. Keputusan menjadi lebih mudah ditelusuri karena jejaknya mencakup kedua sisi perbandingan.

## Teruskan bukti ke pemeriksa tahap berikutnya

Sebelum menutup evaluasi, minta satu orang membuka dokumen dari tag penawaran menuju bukti rakitan dan studi. Ia perlu dapat menjelaskan mana nilai puncak, mana nilai RMS dan durasi, serta mengapa titik yang dipakai sesuai. Simpan revisi yang menjadi dasar dan tandai dokumen yang menggantikan bukti sebelumnya.

Jika pembahasan berlanjut pada submittal, beri catatan tentang kondisi yang perlu ditinjau lagi saat tata letak atau daftar material ditetapkan. Berikan pertanyaan kepada penanggung jawab dengan rujukan yang sudah ada agar proyek tidak kehilangan konteks. [Beranda Simetri](/) menyediakan orientasi sebelum pembaca membuka dokumen model dan tag yang diperiksa.

## Tinjau dua penawaran yang menyajikan bukti berbeda

Dalam contoh hipotetis, perusahaan A menyerahkan tabel keluarga produk dan menyebut bahwa bukti detail akan tersedia pada submittal. Perusahaan B menyertakan lembar konfigurasi awal yang menyebut tag rakitan dan rujukan laporan. Tim perlu menentukan bukti minimum yang harus tersedia pada penawaran, serta syarat yang dapat ditutup pada tahap berikut berdasarkan ketentuan tender.

Gunakan baris evaluasi yang sama untuk keduanya. Catat dokumen yang sudah dapat diperiksa, hubungan dokumen itu dengan konfigurasi, dan informasi yang masih diminta. Jika salah satu penawaran memuat angka lebih besar tetapi tidak jelas cakupan konfigurasinya, pertanyaan pertama tetap mengenai identitas serta kondisi bukti.

Apabila aturan proyek mengizinkan pembuktian rinci saat submittal, tulis persyaratan terkait pada keputusan pengadaan. Jelaskan dokumen yang harus diserahkan, siapa yang meninjau, serta kegiatan yang menunggu persetujuan. Syarat tersebut perlu dapat dibaca kembali ketika desain mulai berkembang dan pemasok mengajukan versi gambar berikutnya.

Mintalah satu peninjau menyebut bukti mana yang akan membuat status berubah. Bisa jadi tim masih memerlukan nomor dokumen untuk konfigurasi yang ditawarkan, atau hasil studi yang mengidentifikasi titik dan kondisi puncak. Dengan menetapkan bukti yang diminta, evaluator dapat menilai jawaban berikut tanpa menyusun ulang dasar perbandingan.

## Periksa perubahan yang bisa membuat bukti lama perlu ditinjau ulang

Dalam satu contoh hipotetis, pemasok mengganti susunan yang ditawarkan setelah ruang panel diperbarui. Mereka mempertahankan angka Ipk pada lembar komersial tetapi mengganti rujukan gambar. Mintalah pemasok menunjukkan hubungan konfigurasi baru dengan bukti dan menyebut dokumen yang menjadi dasar nilai pada tag yang sama.

Perbarui lembar evaluasi dengan nomor revisi lama dan baru serta alasan perubahan. Jika perubahan menyentuh bagian yang tercantum pada bukti, penanggung jawab teknis perlu menyatakan apakah dokumen lama masih berlaku. Simpan keputusan pada rujukan yang dapat dilihat orang yang menerima submittal.

Dalam contoh berbeda, studi proyek diperbarui karena asumsi sumber berubah. Tunjuk pihak yang akan menilai perubahan terhadap titik yang relevan dan beri nomor rujukan kepada pemasok. Catat besaran yang harus dibandingkan dan versi kebutuhan yang digunakan ketika revisi penawaran diterima.

Saat merilis keputusan baru, periksa lagi baris Ipk bersama data Icw yang dirujuk dan parameter pemutus pada bagian masing-masing. Mintalah peninjau menunjukkan perubahan yang benar-benar terjadi. Dengan cara ini, revisi pada satu angka tidak otomatis mengubah keputusan tentang angka lain tanpa penjelasan.

## Susun ringkasan agar pembaca dapat mengulang penilaian

Ringkasan sebaiknya menyebut tag, objek yang dinilai, kondisi dari studi, dan bukti dari pemasok. Jika keputusan masih bersyarat, tambahkan siapa yang memberikan data serta tanggal saat tahapan berikut membutuhkan jawaban. Letakkan data titik studi dan bukti konfigurasi pada kolom terpisah agar rujukan tidak tertukar.

Periksa satu angka dengan cara membaca ringkasan tanpa membuka dokumen lain terlebih dahulu. Pembaca seharusnya dapat mengidentifikasi keadaan operasi yang sedang dinilai dan menemukan nomor halaman untuk bukti puncak. Bila informasi tidak ada, lengkapi ringkasan sebelum menyerahkannya kepada pengadaan dan tim yang memeriksa submittal.

Akhiri dengan mencatat kapan penilaian dapat dianggap selesai dan kapan harus dibuka lagi. Gunakan tag dan revisi yang sama pada keputusan serta lampiran penawaran. Beri nama peran yang akan memeriksa ulang jika ada perubahan hasil studi atau konfigurasi.
