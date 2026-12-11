---
title: "Meninjau Selektivitas Proteksi Distribusi Bertingkat"
description: "Periksa pasangan pemutus, batas selektivitas, kondisi sumber, dan bukti koordinasi pada distribusi bertingkat sebelum menyetujui submittal."
slug: selektivitas-proteksi-distribusi-bertingkat
cover: /img/Panel-LVMDP-Simetri.webp
coverAlt: "Deret kabinet panel LVMDP Simetri dari depan"
coverCaption: "Foto katalog LVMDP Simetri untuk konteks distribusi bertingkat. Selektivitas dinilai melalui dokumen koordinasi."
status: draf
---

Tinjau selektivitas proteksi distribusi bertingkat dengan mencocokkan pasangan pemutus di hulu dan hilir, titik gangguan yang dinilai, serta kondisi penggunaan bukti koordinasi. Mulai dari beban atau cabang yang perlu dipertahankan ketika terjadi gangguan di cabang lain. Jika rujukan hanya menyebut keluarga produk, minta keterangan tentang pasangan model dan kondisi yang benar-benar dievaluasi.

Schneider Electric menjelaskan prinsip selektivitas pada *Electrical Installation Guide 2018*, halaman PDF 298, Gambar H48 dan H49. Dalam hubungan dua perangkat proteksi, prinsipnya adalah perangkat terdekat di sisi hulu gangguan membuka dan perangkat lain yang tidak berada pada posisi tersebut tetap menyalurkan daya. Gambar H49 membedakan selektivitas total dan parsial dengan memperlihatkan batas selektivitas. [Panduan instalasi listrik Schneider Electric](https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/).

Dalam konteks penawaran panel, [panduan utama BlokSeT](/apa-itu-panel-blokset) memberi orientasi keluarga rakitan. [Panduan panel listrik](/panel-listrik) membantu tim membedakan fungsi distribusi sebelum melihat diagram. Artikel ini membahas bukti koordinasi yang perlu dibaca bersama, dari pasangan perangkat hingga kondisi yang menjadi dasar keputusan.

## Mulai dari cabang yang konsekuensi gangguannya perlu dipahami

Ambil satu cabang pada diagram dan tanyakan fungsi apa yang berisiko ikut berhenti jika perangkat di tingkat atas membuka. Tulis nama beban pada cabang yang dinilai dan beban yang berada pada cabang lain dengan sumber bersama. Pemilik fasilitas dapat memberi konteks tentang konsekuensi operasional yang harus dibahas dalam studi.

Pada proyek hipotetis, ruang pengemasan dan ruang pencatatan barang mendapat suplai melalui panel distribusi yang sama. Tim ingin menilai apakah gangguan pada cabang pengemasan dapat ditangani pada tingkat yang menjaga ruang pencatatan tetap menerima daya. Penanggung jawab desain terlebih dahulu menentukan titik gangguan dan jalur serta perangkat yang akan dinilai.

Telusuri tiap tingkat distribusi yang relevan dan catat referensi gambar. Satu jalur dapat memiliki pemutus pada panel utama, pemutus pada panel area, dan pelindung cabang lain di tingkat berikutnya. Dokumentasikan pasangan mana yang dicakup oleh masing-masing dokumen agar keputusan untuk satu pasangan tidak dibaca sebagai keputusan untuk seluruh jalur.

Jika diagram atau daftar perangkat berubah, pertahankan rujukan lama ketika menelaah pertanyaan yang dibuat sebelumnya. Buat padanan untuk posisi yang berganti tag dan mintalah penanggung jawab desain mengidentifikasi jalur yang tetap menjadi objek kajian. Langkah ini mengurangi risiko memeriksa model yang benar pada cabang yang berbeda.

## Baca selektivitas total dan parsial sesuai pasangan

Pada Gambar H49, Schneider menggambarkan selektivitas total untuk pasangan yang diperiksa hingga kapasitas pemutusan pemutus hilir, dan selektivitas parsial hingga batas yang dinyatakan. Ketika meninjau proyek, cocokkan kemampuan pasangan dengan kasus gangguan pada titik yang relevan. Panduan itu juga menjelaskan bahwa beberapa kondisi suplai harus diperiksa apabila instalasi dapat dilayani oleh sumber yang berbeda.

Dalam contoh hipotetis, peserta tender menyatakan selektivitas tersedia untuk satu pasangan, tetapi jawabannya tidak menyebut apakah dinyatakan total atau sampai batas tertentu. Minta mereka menunjukkan tabel, catatan metode, dan istilah yang dipakai oleh pabrikan. Berikan rujukan itu kepada evaluator bersama versi studi yang digunakan.

Jika dokumen menggunakan simbol untuk menunjukkan keterbatasan, buka legenda terlebih dahulu. Simpan arti tanda, unit, dan kondisi pada lembar kerja. Jangan mengisi batas dari tabel lain hanya karena nama perangkatnya mirip atau karena dua tabel memakai angka dalam satuan kA.

Bila kondisi pada proyek belum ditetapkan, tulis secara eksplisit bahwa keputusan masih menunggu. Sebut titik, sumber yang akan dinilai, dan pihak yang akan melengkapi data. Penanggung jawab pengadaan kemudian bisa membedakan permintaan kelengkapan bukti dari keputusan menerima suatu konfigurasi.

## Buat daftar periksa per pasangan dan kondisi

Tabel berikut memakai skenario hipotetis. Identitas, dokumen dan peran di dalamnya perlu diganti dengan ketetapan proyek.

| Pemeriksaan | Data yang dicari | Bukti yang digunakan | Pertanyaan sebelum dinyatakan lengkap |
| --- | --- | --- | --- |
| Posisi dalam diagram | Pemutus hulu, pemutus hilir, titik gangguan | Diagram dengan revisi dan tag | Apakah keduanya berada pada jalur yang sama? |
| Identitas perangkat | Model dan konfigurasi yang dinilai | Daftar perangkat serta lembar resmi | Apakah identitas sesuai dengan tabel koordinasi? |
| Kondisi suplai | Sumber, tegangan dan keadaan operasi | Studi dan diagram proyek | Kondisi mana yang dinilai? |
| Batas selektivitas | Cakupan total atau parsial yang dinyatakan | Tabel atau hasil studi yang sesuai | Apakah nilai dan legenda sudah dibaca bersama? |
| Penutupan | Status per pasangan dan per kondisi | Catatan evaluasi dan revisi bukti | Siapa yang mengesahkan dan kapan diperiksa lagi? |

Simpan satu baris terpisah bila kondisi suplai berbeda. Gunakan sebutan yang konsisten untuk skenario dan tag, supaya evaluator dapat menghadapkan hasil yang setara satu sama lain. Bila keputusan merujuk satu versi grafik atau tabel, tulis nomor dokumen serta bagian yang berlaku.

![Kabinet BlokSeT tipe D dengan pintu terbuka pada foto katalog](/img/blokset-d-simetri.webp)

*Foto katalog BlokSeT tipe D untuk konteks rakitan distribusi. Bukti koordinasi pemutus tetap mengikuti model dan kondisi yang dinilai pada proyek.*

## Cocokkan identitas perangkat dengan lembar bukti

Salin model pemutus dan identitas unit proteksi atau konfigurasi yang disebut pada penawaran. Cocokkan arah hulu dan hilir dengan format tabel yang digunakan. Bila tabel merujuk varian atau kondisi tertentu, minta pemberi penawaran menunjukkan bahwa perangkat yang diajukan sesuai dengan kolom dan baris itu.

Pada proyek hipotetis, order komponen diusulkan berubah karena revisi pemasok. Salah satu model yang diganti masih memiliki nama keluarga yang sama, sementara rujukan bukti lama memuat identitas yang lebih spesifik. Tim mencatat perubahan dan meminta evaluator mengonfirmasi apakah perlu pemeriksaan ulang pada pasangan yang terpengaruh.

Minta penanggung jawab menjelaskan hubungan antara asumsi studi dan penawaran apabila terdapat perbedaan. Bisa jadi satu dokumen masih memakai rancangan awal dan satu lagi sudah melihat kondisi operasi yang baru. Masukkan kedua revisi ke catatan sehingga pembaca dapat menemukan sumber selisih tanpa menebak alasan pergantian.

## Jaga keputusan per pasangan ketika sumber berubah

Pada contoh hipotetis, proyek beroperasi dengan suplai normal dan memiliki skenario suplai cadangan. Peninjau mengambil satu jalur, mengidentifikasi peralatan yang relevan pada masing-masing keadaan, lalu meminta penanggung jawab studi menunjukkan hasil yang digunakan. Jika satu keadaan belum dinilai, catat sebagai pekerjaan terbuka dan sebutkan rujukan yang perlu disiapkan.

Periksa apakah daftar bukti menyatakan cakupan untuk semua jalur yang diklaim dalam penawaran. Satu pasangan pada panel utama mungkin telah dibuktikan, sedangkan pasangan yang terhubung ke panel area masih menunggu data. Beri status yang dapat dibaca per pasangan agar hasil dari satu tingkat tidak terpakai untuk menutup tingkat lainnya.

Ketika dokumen baru diterbitkan, mintalah evaluator menunjukkan kondisi dan pasangan yang hasilnya berubah. Simpan alasan pemeriksaan ulang bersama dokumen yang diperbarui. Jika hasil sebelumnya masih berlaku untuk sebagian pasangan, cantumkan batas itu secara jelas pada register.

## Bawa keputusan ke submittal dan pembuktian akhir

Saat submittal masuk, jadikan keputusan tender sebagai daftar rujukan per pasangan. Jika ada perubahan model, konfigurasi atau keadaan operasi yang dinilai, tunjukkan keputusan mana yang perlu dibuka kembali. Minta pemasok memperbarui bukti yang relevan sebelum tim memakai daftar perangkat untuk tahap berikutnya.

Dalam contoh hipotetis, dokumen awal menunjukkan dua tingkat pemutus tetapi daftar proyek kemudian menambah panel area di antaranya. Evaluator menelusuri urutan baru dan mengidentifikasi pasangan tambahan yang memerlukan dukungan. Mereka menyimpan bukti lama untuk memahami riwayat sambil menetapkan catatan baru bagi susunan aktual.

Sebelum rapat penutupan, minta seorang peninjau membaca diagram lalu menunjukkan lokasi bukti untuk pasangan yang sedang dibahas. Ia sebaiknya dapat menemukan model, skenario, hasil yang dinyatakan, dan batas kondisinya. Jika satu rujukan hilang, beri pemilik untuk melengkapinya sebelum keputusan dipakai sebagai bukti proyek.

[Beranda Simetri](/) memberi konteks katalog saat tim meninjau keluarga peralatan. Untuk keputusan selektivitas, siapkan diagram, studi dan bukti yang menamai pasangan serta kondisi yang dinilai. Bawa ketiganya ke rapat dan catat tindakan yang harus selesai sebelum status tiap jalur ditutup.

## Selesaikan satu contoh perubahan secara tertelusur

Misalkan pada proyek hipotetis kontraktor meminta pemutus baru untuk cabang pengemasan setelah gambar awal dibahas. Pengelola submittal mencatat identitas lama, model usulan, alasan perubahan dan titik yang terpengaruh. Penanggung jawab studi lalu menerima permintaan untuk melihat akibat terhadap pasangan hulu dan hilir yang terkait.

Periksa pula apakah perubahan memengaruhi dokumen yang sudah digunakan pengadaan serta tim penerimaan. Bila model yang diterima berbeda dari daftar awal, mintalah revisi penawaran dan bukti koordinasi yang dapat ditemukan dengan satu nomor perubahan. Pemeriksa dapat menilai perubahan tanpa kehilangan rujukan keputusan awal.

Ketika proses ditutup, simpan hasil yang menunjukkan posisi pasangan, dokumen yang telah diganti dan tanggal persetujuan. Pastikan rujukan diagram dan tabel masih dapat ditemukan dari catatan yang diserahkan pada tim operasi. Jika skenario suplai berubah di kemudian hari, mereka dapat menunjukkan keputusan mana yang perlu diperiksa kembali.

## Uji dampak pada cabang yang berbagi satu sumber

Pada contoh hipotetis, panel area melayani ruang pengepakan, ruang pencatatan, dan alat bantu gedung. Pemilik fasilitas ingin menjaga pencatatan ketika gangguan terjadi di pengepakan. Pada lembar periksa, tim menamai cabang yang mengalami gangguan, cabang yang diharapkan tetap tersedia, dan perangkat hulu yang mereka miliki bersama.

Buat satu rujukan silang dari daftar fungsi ke pasangan pemutus pada diagram. Jika daftar fungsi hanya menyebut ruang tanpa tag perangkat, minta pemilik instalasi menunjukkan panel dan feeder yang benar. Dengan informasi itu, penanggung jawab studi dapat menerangkan apa yang diperiksa dan bagaimana hasilnya akan digunakan dalam keputusan proyek.

Tinjau pula kasus yang terjadi antara dua tingkat proteksi. Jika titik yang diperiksa berada pada bagian lain dari diagram, daftar pasangan dan cabang yang terdampak dapat berbeda. Jangan menyatukan semua titik di satu baris, karena peninjau berikutnya perlu tahu posisi yang menjadi dasar setiap hasil.

Pada pembahasan penawaran, mintalah setiap peserta menanggapi skenario yang sama. Jika salah satu peserta memberikan hasil untuk cabang lain, arahkan klarifikasi ke tag yang dinilai. Ketika pembuktian belum dapat dilakukan, catat dokumen yang diperlukan sebelum jawaban dipakai untuk menilai kemampuan penawaran.

## Simpan syarat yang menentukan kapan bukti berlaku

Gunakan satu kolom untuk kondisi seperti tegangan, model, dan konfigurasi proteksi yang disebut dokumen. Detail itu perlu dicatat karena bukti yang baik harus dapat dipadankan dengan perangkat yang akan diserahkan. Bila tidak ada angka yang diambil dari contoh, sebut jenis data dan rujukan yang menjadi dasar keputusan.

Buat contoh penutupan satu baris untuk membantu tim yang belum terlibat sejak tender. Dalam contoh hipotetis, peninjau mencatat bahwa satu pasangan sudah dinilai pada kondisi normal, sedangkan kondisi cadangan memerlukan hasil tambahan. Penandaan ini memungkinkan pengadaan mengetahui bagian yang selesai tanpa menghapus kebutuhan penilaian kedua.

Sebelum berkas diarsipkan, minta tim proyek memastikan halaman tabel dan skenario studi dapat dibuka dari catatan keputusan. Berikan pemilik untuk dokumen yang harus diperbarui bila tipe pemutus berubah. Pada pemeriksaan berikut, orang yang ditugaskan dapat menelusuri objek yang sama dan mengetahui apakah bukti awal masih sesuai.

Gunakan versi register yang sama ketika hasil diteruskan ke pembeli dan penanggung jawab operasi. Untuk setiap pekerjaan terbuka, tulis kapan jawabannya diperlukan dan dokumen yang harus diperiksa ulang. Pertahankan nomor rujukan bukti agar keputusan dapat ditemukan kembali pada saat serah terima.
