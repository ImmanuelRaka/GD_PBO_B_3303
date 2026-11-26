const kamera = {
    ambilFoto() {
        console.log(this.nama + " mengambil foto.");
    },
};

const internet = {
    bukaBrowser() {
        console.log(this.nama + " membuka browser.");
    },
};

const telepon = {
    panggil() {
        console.log(this.nama + " melakukan panggilan.");
    },
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class TabletWifi {
    constructor(nama) {
        this.nama = nama;
    }
}

class PonselJadul {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(TabletWifi, kamera, internet);
applyCapabilities(PonselJadul, telepon);


const Tablet_3303 = new TabletWifi("Tablet_3303");
const Ponsel_3303 = new PonselJadul("Ponsel_3303");

Tablet_3303.ambilFoto();
Tablet_3303.bukaBrowser();
Ponsel_3303.panggil();

console.log("Ponsel_3303 bisa mengambil foto? " + (typeof Ponsel_3303.ambilFoto === "function"));
console.log("Tablet_3303 bisa melakukan panggilan? " + (typeof Tablet_3303.panggil === "function"));