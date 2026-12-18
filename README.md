#  POCKET PETS: GAME SIMULASI TABUNGAN HEWAN VIRTUAL BERBASIS BUNGA MAJEMUK. 



### Group Member

| No. | Name       | Student ID |
|-----|------------|------------|
| 1.  | Timo       | 2610312106 |
| 2.  | Marsel     | 2610312129    |
| 3.  | Trivalin P.| 2610312127 |
## Fitur Utama Aplikasi 

**Pengelolaan Hewan Virtual:** Pengguna dapat menambah, mengubah, dan menghapus data hewan virtual.
**Simulasi Tabungan:** Pengguna dapat melakukan penyetoran dan penarikan saldo.
**Algoritma Bunga Majemuk:** Menghitung perkembangan saldo berdasarkan tingkat bunga dan frekuensi periode.
**Aktivitas Kerja:** Pet dapat memperoleh tambahan 100 koin melalui aktivitas kerja.
**Simulasi Waktu:** Pengguna dapat memajukan waktu selama 1 hari, 30 hari, atau 365 hari.
**Pengelolaan Biaya Hidup:** Sistem memperhitungkan kebutuhan biaya hidup dalam simulasi.
**Riwayat Transaksi:** Menampilkan catatan aktivitas keuangan pengguna.
**Grafik Tabungan:** Membandingkan perkembangan bunga majemuk dan bunga sederhana.
**Multi Pemain:** Setiap pemain memasukkan nama dan punya progres sendiri yang disimpan di server, serta bisa dibandingkan lewat papan peringkat total kekayaan.

---

## 🧮 Algoritma Matematis

Aplikasi menerapkan perhitungan bunga majemuk dan bunga sederhana.

**1. Rumus Bunga Majemuk**

[\
A=P(1+\frac{r}{n})^{nt}\
]

**2. Rumus Bunga Sederhana**

[\
A=P(1+rt)\
]

**3. Perhitungan Bunga Per Periode**

[\
Bunga=Saldo\times\frac{r}{n}\
]

Keterangan:

- A = saldo akhir.
- P = saldo awal.
- r = tingkat bunga tahunan.
- n = frekuensi perhitungan bunga per tahun.
- t = lama waktu dalam tahun.

Algoritma menghitung bunga berdasarkan periode yang telah ditentukan, memperbarui saldo, dan mencatat hasilnya sebagai transaksi.

---

## 🧩 Penerapan OOP (Object-Oriented Programming)

Aplikasi menggunakan tiga class utama:

 **Class Pet:** Mengelola identitas hewan virtual, seperti ID, nama, spesies, dan status berdasarkan saldo.
**Class Account:** Mengelola saldo, bunga, penyetoran, penarikan, aktivitas kerja, dan proyeksi tabungan.
**Class Transaction:** Menyimpan riwayat transaksi, termasuk jenis transaksi, jumlah, hari, dan saldo setelah transaksi.

---

## 🔄 Penerapan Promise dan Asynchronous

Aplikasi menggunakan proses asynchronous untuk komunikasi data antara browser dan server.

- **Fetch API:** Mengambil dan mengirim data aplikasi.
- **Promise:** Menangani hasil proses asynchronous.
- **Async/Await:** Mengatur proses komunikasi agar lebih mudah dibaca dan dikelola.
- **Error Handling:** Menangani kesalahan ketika proses pengambilan atau penyimpanan data berlangsung.

---

## 🗄️ Struktur Data dan Relasi

Struktur data aplikasi terdiri dari tiga entitas utama:

**Pet:** Menyimpan informasi hewan virtual.
**Account:** Menyimpan informasi saldo dan bunga setiap pet.
**Transaction:** Menyimpan riwayat aktivitas keuangan.

Relasi data:

- Satu Pet memiliki satu Account.
- Satu Pet dapat memiliki banyak Transaction.
- Satu Account dapat mencatat banyak Transaction.

---

## 📐 Diagram OOP Class
insert file foto/dokumen diagram

---

## 🗃️ ERD (Entity Relationship Diagram)

```
erDiagram
    PET ||--|| ACCOUNT : memiliki
    PET ||--o{ TRANSACTION : melakukan
    ACCOUNT ||--o{ TRANSACTION : mencatat

    PET {
        number id
        string name
        string species
    }
    ACCOUNT {
        number id
        number petId
        number balance
        number rate
        number n
    }
    TRANSACTION {
        number id
        number accountId
        number petId
        string type
        number amount
        number day
        number balanceAfter
    }
```

---

## 🖥️ Tampilan Aplikasi

Screenshot tampilan aplikasi Pocket Pets:
 ini tiap point point itu di ss insert kesini
1. Halaman utama aplikasi. 
2. Formulir penambahan hewan virtual.
3. Tampilan kartu hewan dan saldo tabungan.
4. Grafik perbandingan bunga.
5. Tabel riwayat transaksi.

---

## ⚙️ Teknologi yang Digunakan

 **Bahasa Pemrograman:** JavaScript.
**Runtime:** Node.js.
**Frontend:** HTML dan CSS.
**Server:** Node.js HTTP Server.
**Penyimpanan Data:** File JSON.
**Komunikasi Data:** Fetch API.
**Asynchronous:** Promise dan Async/Await.
**Visualisasi:** HTML Canvas.

---

## 🚀 Cara Menjalankan Aplikasi

1. Pastikan Node.js telah terpasang.
2. Buka folder proyek Pocket Pets.
3. Jalankan terminal pada folder proyek.
4. Ketik perintah berikut:

```
node server.js
```

5. Buka browser dan akses:

```
http://localhost:3000
```

---

## 🎯 Kesimpulan

Pocket Pets merupakan aplikasi simulasi tabungan hewan virtual yang menggabungkan algoritma matematis bunga majemuk, pemrograman berorientasi objek, dan komunikasi data asynchronous. Aplikasi ini memberikan pengalaman interaktif dalam memahami konsep pengelolaan keuangan, perkembangan tabungan, dan pengambilan keputusan melalui simulasi permainan.
