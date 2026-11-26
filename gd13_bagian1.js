class Karyawan {
    constructor(nama) {
        this.nama = nama;
    }

    info() {
        console.log("Karyawan: " + this.nama);
    }
}

class KaryawanTetap extends Karyawan {
    hitungLembur(jam) {
        console.log(this.nama + " lembur " + jam + " jam, upah Rp " + (jam * 50000) + ".");
    }
}

class KaryawanMagang extends Karyawan {
    terimaUangSaku(nominal) {
        console.log(this.nama + " menerima uang saku Rp " + nominal + ".");
    }
}

class Programmer extends KaryawanTetap {}
class Desainer extends KaryawanTetap {}
class Magang extends KaryawanMagang {}

function prosesLembur(daftar) {
    daftar.forEach((x) => x.hitungLembur(3));
}

function berikanUangSaku(daftar) {
    daftar.forEach((x) => x.terimaUangSaku(1500000));
}

const Budi_3303 = new Programmer("Budi_3303");
const Rina_3303 = new Magang("Rina_3303");
const Sari_3303 = new Desainer("Sari_3303");

Budi_3303.info();
Rina_3303.info();
Sari_3303.info();

prosesLembur([Budi_3303, Sari_3303]);
berikanUangSaku([Rina_3303]);