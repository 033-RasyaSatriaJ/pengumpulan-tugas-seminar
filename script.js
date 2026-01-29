// let angka = [10,20,30,60]
// for (let index of angka) {
    
//     console.log(index);
// }



// let orang = {
//     nama:'amba',
//     umur:10,
//     kelas:'xii pplg 1'
// }

// for(let key in orang){
//     console.log(orang[key])
// }


// 1. menentukan predikat nilai

let nilai = 20;

let predikat =
  nilai >= 85 ? "A" :
  nilai >= 75 ? "B" :
  nilai >= 65 ? "C" :
  nilai >= 50 ? "D" : "E";

console.log("Nilai siswa:", nilai);
console.log("Predikat:", predikat);

// 2. loop daftar siswa
let siswa = ["Bhagas", "alvin", "zaher", "syukur"];

for (let i = 0; i < siswa.length; i++) {
  console.log((i + 1) + ". " + siswa[i] +' '+"pplg 3");
}

// 3. gunakan switch untuk menu aplikasi

let menu = 5;

switch (menu) {
  case 1:
    console.log("Menu 1: Lihat Data");
    break;
  case 2:
    console.log("Menu 2: Tambah Data");
    break;
  case 3:
    console.log("Menu 3: Hapus Data");
    break;
  case 4:
    console.log("Menu 4: Keluar");
    break;
  default:
    console.log("Menu tidak tersedia");
}