---
title: "Cara Memetakan Suplai Kontrol MCC di Tender"
description: "Peta suplai kontrol MCC dari sumber daya, jenis tegangan, model penerima, batas paket, dan bukti yang diminta dalam tender."
slug: memetakan-suplai-kontrol-mcc
cover: /img/blokset-mf.webp
coverAlt: "Kabinet kendali motor BlokSeT Mf tampak depan pada foto katalog"
coverCaption: "Foto katalog BlokSeT Mf untuk konteks MCC. Rangkaian dan tegangan kontrol mengikuti dokumen model dan proyek."
status: draf
---

Petakan suplai kontrol MCC dengan menelusuri sumber, jenis tegangan, perangkat penerima, dan bagian yang menjadi tanggung jawab setiap paket. Tulis kondisi yang berlaku pada dokumen tender dan minta pemasok menyebut rujukan model untuk setiap kebutuhan. Jika belum jelas siapa menyediakan sumber atau kapan fungsi kendali harus tersedia, catat pertanyaan tersebut sebelum penawaran dihitung.

Panduan pemasangan Schneider Electric *TeSys T LTMR Motor Management Controller*, DOCA0128EN-02, halaman PDF 29, mencantumkan varian suplai kontrol 24 V DC atau 100–240 V AC untuk model yang dibahas. Perbedaan itu menunjukkan perlunya mengikat informasi tegangan ke kode perangkat. Data tersebut perlu dibaca sebagai karakteristik contoh TeSys T LTMR, sementara pilihan MCC aktual mengikuti desain dan lembar model. [Panduan pemasangan TeSys T LTMR dari Schneider Electric](https://download.schneider-electric.com/files?p_Doc_Ref=DOCA0128EN).

Buka [panduan utama BlokSeT](/apa-itu-panel-blokset) dan [panduan panel listrik](/panel-listrik) untuk memahami konteks rakitan. Artikel ini membantu tim menyusun masukan dan bukti pengadaan, mulai dari identitas suplai sampai cara meneruskan keputusan ke submittal.

## Temukan sumber dan perangkat penerima pada gambar

Mulai dari gambar proyek yang memberi rujukan sumber untuk rangkaian kontrol. Catat tag sumber, lokasi yang ditunjuk, dan gambar yang memperlihatkan perangkat penerima. Tetapkan apakah sumber berasal dari dalam paket MCC atau disediakan dari paket lain, lalu tulis dokumen yang mengatur peralihan tersebut.

Dalam contoh hipotetis, pengadaan hanya menerima satu kalimat yang menyebut suplai kontrol tersedia. Pengelola panel mengira sumber masih harus disediakan oleh instalator, sementara instalator membaca bahwa pekerjaan tersebut sudah termasuk pada pemasok panel. Tim meminta gambar dan batas pekerjaan yang disepakati sebelum memilih harga.

Periksa titik peralihan secara eksplisit. Jika pengadaan mencakup perangkat penerima tetapi sumber di luar paket, tulis siapa yang menyediakan sumber, siapa yang menyiapkan sambungan sesuai rancangan, dan pihak yang memeriksa kesesuaian. Dengan rujukan tersebut, pembaca mengetahui pekerjaan yang harus tersedia sebelum uji fungsi.

Jika satu sumber digunakan beberapa kelompok, catat kelompok serta kondisi yang ditetapkan proyek. Minta penanggung jawab teknis menentukan kebutuhan yang akan dinilai dan versi gambar yang dipakai. Jangan mengambil asumsi dari satu kabinet untuk seluruh deret tanpa jawaban dari pemilik desain.

## Catat jenis tegangan dan kode perangkat pada baris yang sama

Tulis nilai nominal, jenis AC atau DC, serta informasi lain yang dinyatakan dokumen perangkat. Rujuk kode yang diajukan pada bagian penawaran. Bila keluarga model memiliki lebih dari satu versi, mintalah pemasok menandai model yang digunakan untuk setiap tag.

Pada contoh hipotetis, lembar daftar tidak menulis jenis tegangan sementara penawaran menyebut satu kode perangkat. Tim pengadaan meminta penanggung jawab desain membuka rujukan suplai dan meminta pemasok mengonfirmasi kode yang cocok. Hasil klarifikasi perlu menyebut nilai serta jenisnya sebelum dimasukkan pada gambar dan daftar material.

Periksa apakah data itu merujuk suplai perangkat, sinyal masukan, atau bagian lain dari dokumen. Panduan LTMR menempatkan informasi suplai dan pembahasan masukan pada bagian berbeda. Beri identitas untuk tiap data agar pernyataan dari satu kolom tidak dipakai menggantikan informasi lain.

Apabila rujukan hanya mencantumkan rentang untuk keluarga perangkat, minta penjelasan mengenai varian yang akan dipesan. Simpan catatan model, kondisi dan halaman yang relevan. Ini membantu pemeriksa membedakan model yang dipilih dari contoh lain pada daftar.

## Pakai matriks untuk membuka pertanyaan tender

Contoh berikut menggunakan tag hipotetis. Nilai rancangan, pengaturan dan pekerjaan aktual perlu disetujui oleh penanggung jawab proyek.

| Butir | Pertanyaan yang perlu dijawab | Bukti yang dicari | Pemilik jawaban |
| --- | --- | --- | --- |
| Sumber kontrol | Dari paket mana sumber disediakan? | Diagram dan batas pasokan | Konsultan dan pengelola paket |
| Perangkat penerima | Model serta jenis tegangan apa yang diajukan? | Daftar kode dan lembar pabrikan | Pemasok MCC |
| Antarmuka | Di mana tanggung jawab tiap pihak bertemu? | Gambar dan daftar lingkup | Pemasok dan instalator |
| Ketersediaan | Kapan suplai harus tersedia untuk fungsi tertentu? | Uraian kebutuhan serta jadwal | Pemilik proses |
| Bukti | Hasil apa yang perlu ditunjukkan pada penerimaan? | Dokumen pengujian yang disetujui | Pemeriksa proyek |

Tambahkan kolom revisi gambar, status, dan tindakan berikutnya. Jika satu sumber masih menunggu konfirmasi tetapi bentuk penerima telah ditentukan, simpan kedua status itu. Lembar pengadaan dapat menunjukkan bagian yang sudah bisa dinilai dan apa yang harus ditutup sebelum persetujuan.

![Kabinet BlokSeT tipe Mw dengan beberapa unit terlihat](/img/blokset-mw.webp)

*Foto katalog BlokSeT Mw untuk konteks kendali motor. Identitas suplai kontrol dan perangkat harus dibaca pada gambar dan dokumen model.*

## Jadikan kondisi ketersediaan sebagai kebutuhan terpisah

Minta pemilik fungsi menyatakan kapan perangkat kontrol harus bisa digunakan dan apa yang terjadi jika informasi tentang ketersediaan masih terbatas. Dokumen desain perlu menyebut keadaan yang hendak dicakup, terutama bila kondisi berbeda antara pemeriksaan di pabrik dan integrasi di lokasi. Tetapkan pihak yang menentukan kegiatan yang menunggu persetujuan.

Pada proyek hipotetis, alat kendali sudah dibeli tetapi paket penyedia sumber baru siap pada tahap berikutnya. Pengelola proyek perlu menyatakan apa yang dapat diperiksa pada tahap pertama dan kegiatan yang memerlukan kesiapan bersama. Catat kedua status tersebut sebelum pemasok memperbarui jadwal penerimaan.

Jika satu aktivitas mengandalkan ketersediaan sumber dari paket lain, letakkan rujukan prasyarat pada jadwal dan register. Tunjuk penanggung jawab yang dapat mengesahkan kesiapan serta dokumen yang dipakai. Setelah waktunya berubah, pengelola dapat menemukan kelompok yang harus ditinjau kembali.

## Lacak perubahan kode atau sumber setelah tender

Dalam contoh hipotetis, pemasok mengubah varian pada salah satu perangkat kontrol ketika daftar pekerjaan diperbarui. Minta mereka menunjukkan kode lama dan baru serta perubahan yang perlu dinilai pada sumber dan gambar. Mintalah pengelola desain mengonfirmasi dokumen yang berlaku sebelum konfigurasi disetujui.

Apabila penawaran baru menggeser batas sumber ke pihak lain, tulis perubahan pada matriks peralihan. Pihak yang mengambil pekerjaan perlu mengetahui data dan dokumen yang harus diberikan, serta kapan kesiapan akan diperiksa. Catat nilai lingkup dan tanggung jawab yang sudah diterima supaya pengguna paket dapat melihat perbedaan dari versi awal.

[Beranda Simetri](/) menyediakan konteks keluarga panel sebelum pembaca membuka model dan gambar proyek. Untuk penutupan, pilih satu tag penerima dan telusuri sampai sumber, bukti model, serta pihak yang menerima hasil. Jika satu bagian belum dapat ditemukan, beri tanggung jawab dan tenggat pada daftar pengadaan.

## Pisahkan suplai kontrol dan pasokan utama pada dokumen

Tujuan kedua jalur perlu diketahui dari diagram dan uraian fungsi. Beri identitas masing-masing pada daftar sehingga peninjau dapat menemukan pasokan utama dan sumber untuk perangkat kontrol yang sedang dibahas. Jika gambar memakai lembar berbeda, tulis padanan nomor lembar dan tag yang relevan.

Dalam skenario hipotetis, gambar penawaran menampilkan incoming utama, tetapi tidak menunjukkan bagian mana yang menyediakan suplai kontrol untuk unit tertentu. Pengadaan meminta gambar yang mencantumkan batas paket, lalu meminta daftar model yang dipasangkan dengan sumber tersebut. Tim teknis dapat melihat informasi yang mengikat setiap perangkat setelah dokumen diselaraskan.

Periksa juga apakah sumber yang akan disediakan terkait dengan paket yang dipesan melalui kontrak berbeda. Pengelola proyek sebaiknya dapat menyatakan di mana tugas pengadaan, pemasangan dan penerimaan masing-masing dimulai. Gunakan catatan peralihan untuk menyelesaikan persoalan sebelum kegiatan dilanjutkan.

## Minta rincian penawaran ketika sumber merupakan opsi

Pada contoh hipotetis, pemasok memberi harga paket dasar tanpa sumber kontrol dan harga tambahan jika sumber perlu disediakan di dalam paket. Tim pembelian meminta penjelasan tentang syarat masing-masing alternatif, data penerima dan kerja yang berpindah. Bandingkan kedua opsi setelah lingkup dasar proyek ditetapkan.

Jika jawaban menentukan perlengkapan tambahan, mintalah pemasok menunjukkan lembar data dan posisi yang akan dirujuk pada gambar. Pengelola kontrak mencatat apakah perangkat atau pekerjaan itu sudah menjadi bagian harga. Gunakan catatan tersebut saat menyusun lampiran PO atau meminta penawaran revisi.

Temukan pula kebutuhan dari sisi perakit dan integrator. Bila satu pihak harus menyediakan data supaya pihak lain bisa memeriksa kecocokan, beri identitas dokumen yang akan dipertukarkan. Catat tenggat yang selaras dengan jadwal agar penawaran tidak mengandalkan kondisi yang belum akan tersedia.

## Periksa rancangan saat ada lebih dari satu kelompok kontrol

Dalam ilustrasi hipotetis, satu MCC melayani dua bagian fasilitas yang dibangun pada tanggal berbeda. Penyusun proyek dapat mencatat sumber dan perangkat yang akan dinilai untuk tahap pertama serta bagian yang menunggu persetujuan tahap berikutnya. Minta pemasok menyatakan keadaan yang dipakai sebagai dasar kapasitas dan batas pekerjaan pada setiap tahap.

Bila sumber yang sama dirujuk beberapa kelompok, periksa bahwa daftar kebutuhan tetap dapat ditelusuri per tag. Jelaskan dokumen yang menunjukkan siapa menggunakan sumber dan kondisi apa yang harus dinilai. Jika satu kelompok ditambah, minta penanggung jawab menetapkan efek perubahan yang perlu ditinjau secara resmi.

Pada peninjauan akhir, periksa dua baris dari kelompok berbeda. Minta pembaca mencari model dan rujukan sumber yang akan digunakan pada kondisi masing-masing. Jika identitas belum jelas, masukkan pertanyaan pada register dan sebut siapa yang akan memberi data final.

## Susun bukti penerimaan bersama pihak yang memasok dan menerima

Mintalah tim menentukan informasi yang diperiksa pada penerimaan. Ini bisa mencakup dokumen suplai dan model, peralihan antarpaket yang sudah dikonfirmasi, serta hasil yang dibutuhkan sebelum fungsi kendali dianggap siap. Penanggung jawab pemeriksaan menetapkan cara dan kondisi pembuktian sesuai desain serta instruksi yang berlaku.

Dalam proyek hipotetis, daftar material menyebut model tertentu tetapi gambar setelah revisi belum menunjukkan sumber yang menjadi tanggung jawab pihak lain. Tim submittal menerima data model sebagai satu bagian dan membuka tindakan untuk penyelarasan gambar. Saat data disahkan, mereka memeriksa kembali hubungan sumber dengan pemasok, instalator dan pemeriksa.

Bila pengujian bersama tertunda, tulis kondisi yang sudah diketahui dan prasyarat yang masih menunggu. Hindari menyimpulkan bahwa semua hasil sudah lengkap hanya dari nama perangkat pada daftar barang. Simpan bukti yang tersedia dan cantumkan pihak yang akan menutup pekerjaan setelah paket terkait siap.

## Serahkan satu ringkasan yang bisa dibuka ketika proyek berubah

Tulis sumber, jenis tegangan, perangkat penerima dan rujukan gambar pada ringkasan per kelompok. Tunjuk pihak yang menyetujui perubahan jika model, ruang atau fase pemasangan diperbarui. Simpan ringkasan bersama daftar penawaran supaya pemilik paket berikutnya dapat mengulangi penelusuran.

Uji daftar dengan meminta seorang penerima mencari satu tag dari dokumen alat sampai penetapan sumber. Jika ia dapat menemukan identitas dan batas pasokan tetapi belum tahu kondisi penerimaan, tambahkan nomor dokumen dan status yang tepat. Tutup pekerjaan setelah catatan yang dibutuhkan tersedia bagi orang yang akan memeriksa hasil.

Saat ringkasan dibagikan, tulis tanggal dasar yang dipakai dan siapa yang memegang dokumen berikutnya. Bila ada asumsi yang belum ditetapkan proyek, sebutkan pemilik jawabannya dan data yang harus dilengkapi. Dengan begitu daftar dapat dipakai saat tender dan ditinjau ulang ketika desain dibuat lebih rinci.

Sebelum meminta penawaran akhir, pastikan perubahan dari versi lama dapat ditemukan pada tag, gambar dan daftar perangkat. Jika perubahan berasal dari satu paket lain, minta mereka menyebut tanggal saat data mulai berlaku. Catatan itu membantu evaluator memeriksa apakah jawaban pemasok telah menggunakan sumber yang tepat dan apakah tahapan penerimaan berada pada dasar yang sama. Teruskan keputusan tersebut kepada pihak yang memeriksa submittal.
