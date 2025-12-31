# 🛒 Product Catalog UI

Aplikasi ini dibuat untuk memenuhi kebutuhan **technical test**

---

## 🛠️ Tech Stack

- **React JS**
- **TypeScript**
- **Redux Toolkit**
- **React Redux**
- **SASS (SCSS)**
- **Vite**

---

## 🔄 Data Processing

Data produk dan harga digabung dari `productList` dan `priceList` berdasarkan `key` (ID) yang sama
menggunakan utility function.  
Hasil penggabungan ini menghasilkan struktur data yang lebih bersih dan siap digunakan
langsung oleh UI katalog dan shopping cart.

---

## 🧭 Dynamic Category Tabs

Tab kategori dibuat secara dinamis berdasarkan kategori yang tersedia pada data produk.
Tidak ada hardcode kategori, sehingga jika backend menambahkan kategori baru,
tab akan muncul otomatis tanpa perubahan kode.

---

## 🛍️ Shopping Cart & Checkout

Shopping cart dikelola menggunakan Redux untuk menjaga state global.
Total harga dihitung secara real-time.

Proses checkout disimulasikan menggunakan Promise dan `setTimeout`
dengan handling loading state dan pencegahan double-click.

---

## Cara Menjalankan Aplikasi

```bash
npm install
npm run dev
```

Lalu buka di browser: http://localhost:5173/
