console.log("=== LATIHAN PENJAGA ZOOTOPIA ===");

let peserta = [{nama: "Judy Hoops", lari: 3}, {nama: "Nick Wilde", lari: 2}];
let totalJ = 0;
let totalN = 0;

for (i = 1; i <= 5; i++) {
    let Peserta1 = peserta[0].nama;
    let lari1 = peserta[0].lari;
    let Peserta2 = peserta[1].nama;
    let lari2 = peserta[1].lari;

    console.log("Hari", i + ":");
    console.log("-", Peserta1, "lari", lari1, "km");
    console.log("-", Peserta2, "lari", lari2, "km");
    console.log(" ");
    
    totalJ = totalJ + lari1;
    totalN = totalN + lari2;
}

console.log("=== TOTAL JARAK SELAMA 5 HARI ===");
console.log("Judy Hoops:", totalJ, "km");
console.log("Nick Wilde:", totalN, "km");