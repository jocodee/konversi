// Program Konversi Sistem Bilangan
// Nama: Johan Prasetyo
// Bahasa Pemrograman: JavaScript

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function tanya(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, resolve);
  });
}

function tampilkanMenu() {
  console.log("\n=== CONVERTER SISTEM BILANGAN ===");
  console.log("1. Desimal");
  console.log("2. Biner");
  console.log("3. Oktal");
  console.log("4. Heksadesimal");
  console.log("5. Keluar");
}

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

function konversi(angka, basisAwal, basisTujuan) {
  let desimal = parseInt(angka, basisAwal);

  if (!Number.isSafeInteger(desimal)) {
    return null;
  }

  let hasil = desimal.toString(basisTujuan);

  return hasil.toUpperCase();
}

async function main() {
  let ulang = true;

  while (ulang) {
    tampilkanMenu();

    let asal = await tanya("\nPilih sistem bilangan asal: ");

    if (asal === "5") {
      console.log("\nTerima kasih telah menggunakan program saya!");
      break;
    }

    let basisAwal = pilihBasis(asal);

    if (basisAwal === null) {
      console.log("Pilihan tidak valid!");
      continue;
    }

    let tujuan = await tanya("Pilih sistem bilangan tujuan: ");

    let basisTujuan = pilihBasis(tujuan);

    if (basisTujuan === null) {
      console.log("Pilihan tujuan tidak valid!");
      continue;
    }

    let angka = await tanya("Masukkan angka: ");

    angka = angka.trim();

    if (!validasiAngka(angka, basisAwal)) {
      console.log("Angka tidak valid untuk basis tersebut!");
      continue;
    }

    let hasil = konversi(angka, basisAwal, basisTujuan);

    if (hasil === null) {
      console.log("Angka terlalu besar untuk diproses!");
    } else {
      console.log("\n=== HASIL KONVERSI ===");
      console.log("Angka awal : " + angka);
      console.log("Hasil      : " + hasil);
    }

    let jawaban = await tanya("\nKonversi lagi? (y/n): ");

    if (jawaban.toLowerCase() !== "y") {
      ulang = false;
      console.log("\nTerima kasih telah menggunakan program saya!");
    }
  }

  rl.close();
}

main();
