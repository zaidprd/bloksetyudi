# Review 30 topik Simetri BlokSeT

Baseline 70 berasal dari rekap terdahulu dan manifest antrean, bukan audit ulang. Pemeriksaan batch ini memakai sitemap publik, manifest antrean, serta slug lama yang disimpan aplikasi. ID 01 sudah tayang. ID 11, 24, 36, 41 dan 42 memakai slug lama yang ditahan. Sembilan versi yang lolos disimpan sebagai draf di branch ini.

| ID | Draf lolos | Kata isi | Sumber dan batas bukti |
| ---: | --- | ---: | --- |
| 01 | [Checklist RFQ](draf/checklist-penawaran-panel-blokset.md), revisi slug tayang | 1.500 | Halaman keluarga BlokSeT untuk identitas produk. Fokus RFQ sebelum jawaban vendor, sedangkan ID 02 menilai jawaban. Rating dan lingkup mengikuti konfigurasi penawaran. [Katalog BlokSeT](https://www.se.com/id/id/product-range/820-blokset/) |
| 11 | [Mf vs Mw](draf/blokset-mf-vs-mw-mcc.md), revisi slug lama | 1.503 | FAQ FA332901, penamaan tiga sirkuit, memuat contoh Mf FFF dan Mw2 WWW. Bukti kecocokan unit dan akses servis tetap mengikuti varian serta proyek. [FA332901](https://www.se.com/id/en/faqs/FA332901/) |
| 41 | [Form 3b vs 4b](draf/form-3b-vs-4b-panel-blokset.md), revisi slug lama | 1.164 | Electrical Installation Guide 2018, PDF hlm. 149 Gambar E36, dan IEC 61439-2 edisi 2011, hlm. cetak 18, mendukung perbandingan letak terminal. Bukti bentuk rakitan tetap berasal dari gambar yang diajukan. ID 49 membahas pemisahan secara umum. [Gambar E36](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=149) |
| 42 | [Verifikasi desain dan rutin](draf/verifikasi-desain-rutin-iec-61439.md), revisi slug lama | 1.169 | Electrical Installation Guide 2018, PDF hlm. 146–148, Gambar E33–E35, mendukung peran dan jenis pemeriksaan. Contoh proyek hipotetis. Edisi yang berlaku mengikuti kontrak. ID 81–82 membahas proses penerimaan. [Panduan Schneider](https://download.se.com/files?p_Doc_Ref=Electrical_installation_guide#page=146) |
| 94 | [Inventaris panel](draf/inventaris-panel-fasilitas.md) | 1.517 | Electrical Asset Life Cycle Management IEC, Inputs, untuk identitas nameplate dan lokasi aset. Register sederhana merupakan usulan format kerja. |
| 95 | [Gangguan berulang](draf/catatan-gangguan-berulang-panel.md) | 1.107 | Power Event Analysis IEC, Time Synchronization dan Data Recording and Timestamping, untuk kronologi beberapa sumber. Ketersediaan log dan diagnosis mengikuti perangkat dan investigasi. |
| 96 | [Kapasitas sebelum penambahan mesin](draf/tinjau-kapasitas-panel-sebelum-mesin-baru.md) | 1.090 | Capacity Management IEC, Outputs, untuk perbandingan beban aktual dengan rating atau kapasitas rancangan. Kelayakan mesin tetap memerlukan studi instalasi. |
| 97 | [Monitoring energi tenant](draf/kebutuhan-monitoring-energi-per-tenant.md) | 1.063 | Cost Allocation IEC, Data Processing dan Data Recording and Timestamping, untuk hierarki meter dan waktu data. Tarif dan aturan penagihan mengikuti proyek. |
| 100 | [Rehabilitasi atau penggantian](draf/rehabilitasi-atau-penggantian-panel.md) | 1.505 | EcoFit dan Modernization Selector Guide 998-20475027 versi 2.0 untuk kategori penggantian langsung dan retrofill. Cakupan wilayah, model, dan kecocokan tetap memerlukan konfirmasi. [Selector Guide](https://www.se.com/us/en/download/document/998-20475027/) |

Tautan langsung ke bagian sumber untuk ID 94–97 tercantum pada draf. Hitungan kata mengecualikan metadata, heading, tabel dan keterangan foto. Lima panduan dipertahankan sekitar 1.100–1.200 kata karena materi sudah menjawab keputusan pembaca dalam cakupan sumber yang diperiksa. Foto katalog memberi konteks produk. Verifikasi konfigurasi mengikuti bukti proyek.

## Penggabungan pada peta

| ID | Tujuan dan keputusan |
| ---: | --- |
| 13 | Panduan utama /apa-itu-panel-blokset sudah memetakan fungsi tipe. |
| 14 | ID 11 mencakup fixed dan withdrawable melalui tiga sirkuit serta bukti servis. |
| 17 | ID 79 sudah mencakup arah akses dan koordinasi ruang. Slug lama tercatat tertahan. |
| 23 | ID 22 mencakup posisi normal coupler. Naskah tujuan masih tertahan. |
| 31 | ID 43 mencakup bukti hubung singkat rakitan dan ID 34 mencakup kapasitas pemutusan pada tegangan operasi. Slug lama tercatat tertahan. |
| 55 | ID 16 sudah mencakup keputusan kebutuhan ruang dan persiapan ekspansi. |
| 98 | ID 26 sudah mencakup status fisik serta alokasi feeder. |
| 99 | ID 79 sudah mencakup ruang, akses servis dan rute penempatan. |

Materi ID 14 sudah tercakup pada revisi ID 11. Untuk tujuan di antara 70 artikel terdahulu, penggabungan dicatat sebagai keputusan peta editorial.

## TAHAN

| ID | Bukti atau pekerjaan yang masih kurang |
| --- | --- |
| 09 | Status kualifikasi tertentu membutuhkan bukti ruang lingkup otorisasi yang berlaku. Direktori dan halaman program hanya menjelaskan kategori. |
| 12 | FAQ FA277125 membahas contoh ventilasi. Perlu gambar untuk varian Ms yang cocok dan pembeda dari artikel pilihan pengasutan. |
| 18 | Perlu gambar antarmuka dengan jenis ujung penyalur dan konfigurasi BlokSeT yang tepat. Katalog Canalis belum membuktikan kecocokan ini. |
| 22 | Perlu contoh SLD yang sah untuk penelusuran dua seksi dan narasi status normal coupler, termasuk materi ID 23. |
| 24 | Perlu satu paket contoh yang sah untuk menelusuri SLD ke GA dan wiring pada rangkaian yang sama. |
| 30 | Perlu visual nameplate rakitan yang boleh digunakan dan identifikasi kolom untuk versi manual yang dibahas. |
| 36 | Salah satu PDF mengembalikan HTTP 503. Perlu tabel koordinasi untuk pasangan perangkat, tegangan dan kondisi yang dinyatakan, serta pembeda dari ID 35. |
| 50 | Perlu contoh jejak identitas rakitan ke laporan unit dan pembeda dari nameplate serta dokumen serah terima. |
| 59 | Perlu petunjuk servis khusus varian dan keputusan yang berbeda dari ID 11. |
| 68 | Perlu bukti termal yang mencakup kabinet kapasitor bank dan kondisi ruangan. |
| 91 | Perlu contoh paket kajian awal retrofit dengan versi gambar, batas aset dan bukti kondisi. ID 100 membahas pemilihan opsi setelah studi. |
| 92 | Perlu contoh register dengan bukti per feeder dan batas pengukuran. Cek apakah keputusan tetap berbeda dari studi kapasitas ID 96. |
| 93 | Perlu contoh rencana koordinasi yang memperlihatkan peran, prasyarat penerimaan dan kondisi penundaan dengan rujukan yang berlaku. |

## Delapan kandidat pengganti

| Slot | Kandidat | Hasil cek dengan daftar tayang dan antrean |
| ---: | --- | --- |
| 13 | Persetujuan batas pembumian panel | Berbeda dari titik serah kabel dan pembahasan netral. Perlu telaah earthing bar pada JYT1900900 dan bukti pembagian tanggung jawab. |
| 14 | Penerimaan panel dengan kemasan rusak | Beririsan dengan ID 89. Perlu fokus keputusan penerimaan fisik dan bukti tanggung jawab saat kerusakan ditemukan. |
| 17 | Penyimpanan sementara panel | Berbeda dari rute dan layout. Perlu telaah bagian penyimpanan dan batas model pada manual. |
| 23 | Rekonsiliasi setelan dan catatan commissioning | Berbeda dari selektivitas ID 35 dan FAT/SAT ID 82 jika fokusnya kecocokan catatan pada model yang disebut. Perlu panduan ComPacT NSX dan contoh bukti. |
| 31 | Pembacaan meter yang meragukan | Berbeda dari ID 67 dan 97 jika fokusnya kualitas bukti commissioning. Perlu manual submodel dan contoh rekonsiliasi data. |
| 55 | Bukti EMC pada submittal ATV320 | Berbeda dari pemilihan metode start ID 52. Perlu verifikasi bagian EMC NVE41289 untuk model yang dibahas. |
| 98 | Bukti backup gateway saat serah terima | Berbeda dari daftar dokumen umum ID 85 apabila fokusnya pemulihan konfigurasi. Perlu periksa kelengkapan menurut model dan versi DOCA0172EN. |
| 99 | Rekonsiliasi zona waktu dua laporan | Beririsan langsung dengan ID 95. Pertimbangkan sebagai contoh pendukung atau ganti dengan kandidat berbeda. |

Kandidat pengganti masih ide. Total apabila hasil branch diadopsi adalah 79 dari 100, terdiri dari 70 status sebelumnya dan sembilan yang lolos pada review ini. Empat dari sembilan memakai slug lama yang belum dihitung dalam baseline. Kekurangan 21 terdiri dari 13 topik tertahan dan delapan slot pengganti.

Uji lokal pada layar 390 piksel memuat sampul dan foto pendukung beserta alt, menampilkan tabel dalam lebar yang tersedia, dan tidak menemukan luapan horizontal pada sembilan draf. Tautan internal dan berkas gambar yang dirujuk merespons HTTP 200 pada aplikasi lokal. Pratinjau memakai HTML hasil render Markdown dan CSS visual artikel Simetri.
