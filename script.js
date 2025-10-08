console.log("JavaScript berhasil dimuat!");

// Kode JS kita akan ditulis di bawah ini.
function tampilkanPesan() {
    // 'alert' adalah fungsi bawaan JS untuk menampilkan pop-up sederhana
    alert("Fungsi Baca Selengkapnya akan segera hadir! Belum ada halaman terpisah.");
}
// Fungsi untuk mengubah warna saat kursor masuk ke area artikel
function ubahWarna(elemen) {
    // Mengubah properti style CSS pada elemen yang dimaksud (elemen.style)
    elemen.style.backgroundColor = "#fff0e6"; // Warna krim/oranye muda
    elemen.style.boxShadow = "0 0 15px rgba(255, 153, 0, 0.5)"; // Tambah bayangan oranye
}

// Fungsi untuk mengembalikan warna saat kursor keluar dari area artikel
function kembalikanWarna(elemen) {
    // Mengembalikan ke warna yang sudah didefinisikan di style.css
    elemen.style.backgroundColor = "#f9f9f9"; 
    elemen.style.boxShadow = "none"; // Menghilangkan bayangan
}