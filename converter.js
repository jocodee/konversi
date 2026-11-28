// Program Konversi Sistem Bilangan
// Nama: Johan Prasetyo
// Bahasa Pemrograman: JavaScript

const readline = require("readline");

// Membuat input dan output terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Fungsi untuk menerima input dari pengguna
function tanya(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, resolve);
  });
}

// Menampilkan menu sistem bilangan
function tampilkanMenu() {
  console.log("\n=== CONVERTER SISTEM BILANGAN ===");
  console.log("1. Desimal");
  console.log("2. Biner");
  console.log("3. Oktal");
  console.log("4. Heksadesimal");
  console.log("5. Keluar");
}

// Fungsi untuk menentukan basis bilangan
function pilihBasis(pilihan) {
  if (pilihan === "1") {
    return 10;
  } else if (pilihan === "2") {
    return 2;
  } else if (pilihan === "3") {
    return 8;
  } else if (pilihan === "4") {
    return 16;
  }

  return null;
}

// Fungsi untuk memeriksa angka sesuai basis bilangan
function validasiAngka(angka, basis) {
  if (basis === 2) {
    return /^[01]+$/.test(angka);
  } else if (basis === 8) {
    return /^[0-7]+$/.test(angka);
  } else if (basis === 10) {
    return /^[0-9]+$/.test(angka);
  } else if (basis === 16) {
    return /^[0-9A-Fa-f]+$/.test(angka);
  }

  return false;
}

// Fungsi untuk melakukan konversi bilangan
function konversi(angka, basisAwal, basisTujuan) {
  // Mengubah angka menjadi desimal
  let desimal = parseInt(angka, basisAwal);

  // Memeriksa apakah angka masih aman diproses
  if (!Number.isSafeInteger(desimal)) {
    return null;
  }

  // Mengubah desimal ke basis yang dipilih
  let hasil = desimal.toString(basisTujuan);

  // Mengubah huruf menjadi kapital untuk heksadesimal
  return hasil.toUpperCase();
}

// Program utama
async function main() {
  let ulang = true;

  // Program berjalan sampai pengguna memilih keluar
  while (ulang) {
    tampilkanMenu();

    // Meminta pilihan sistem bilangan asal
    let asal = await tanya("\nPilih sistem bilangan asal: ");

    // Memeriksa apakah pengguna ingin keluar
    if (asal === "5") {
      console.log("\nTerima kasih telah menggunakan program saya!");
      break;
    }

    // Memeriksa pilihan sistem bilangan asal
    let basisAwal = pilihBasis(asal);

    if (basisAwal === null) {
      console.log("Pilihan tidak valid!");
      continue;
    }

    // Meminta pilihan sistem bilangan tujuan
    let tujuan = await tanya("Pilih sistem bilangan tujuan: ");

    let basisTujuan = pilihBasis(tujuan);

    if (basisTujuan === null) {
      console.log("Pilihan tujuan tidak valid!");
      continue;
    }

    // Meminta angka yang akan dikonversi
    let angka = await tanya("Masukkan angka: ");

    // Menghilangkan spasi di awal dan akhir input
    angka = angka.trim();

    // Memeriksa apakah angka sesuai dengan basis asal
    if (!validasiAngka(angka, basisAwal)) {
      console.log("Angka tidak valid untuk basis tersebut!");
      continue;
    }

    // Melakukan proses konversi
    let hasil = konversi(angka, basisAwal, basisTujuan);

    // Memeriksa hasil konversi
    if (hasil === null) {
      console.log("Angka terlalu besar untuk diproses!");
    } else {
      console.log("\n=== HASIL KONVERSI ===");
      console.log("Angka awal : " + angka);
      console.log("Hasil      : " + hasil);
    }

    // Menanyakan apakah pengguna ingin mengulang
    let jawaban = await tanya("\nKonversi lagi? (y/n): ");

    if (jawaban.toLowerCase() !== "y") {
      ulang = false;
      console.log("\nTerima kasih telah menggunakan program saya!");
    }
  }

  // Menutup input terminal
  rl.close();
}

// Menjalankan program
main();
