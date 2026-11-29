
const lampu = {
  nyalakan(data) {
    console.log(`${this.nama} menyalakan lampu di ${data}.`);
  },
};

const kamera = {
  rekam(data) {
    console.log(`${this.nama} merekam area ${data}.`);
  },
};

const speaker = {
  putarMusik(data) {
    console.log(`${this.nama} memutar musik ${data}.`);
  },
};

function applyCapabilities(Kelas, ...kemampuan) {
  Object.assign(Kelas.prototype, ...kemampuan);
}

class SmartHub {
  constructor(nama) {
    this.nama = nama;
  }
}

class LampuPintar {
  constructor(nama) {
    this.nama = nama;
  }
}

applyCapabilities(SmartHub, lampu, kamera, speaker);
applyCapabilities(LampuPintar, lampu);

function jalankanTugas(perangkat, tugas, data) {
  if (typeof perangkat[tugas] !== "function") {
    throw new Error(`${perangkat.nama} tidak mendukung ${tugas}()`);
  }
  perangkat[tugas](data);
}


const hub = new SmartHub("SmartHub_XXXX");
const lampuPintar = new LampuPintar("Lampu_XXXX");

try {
  jalankanTugas(hub, "nyalakan", "Ruang Tamu");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(hub, "rekam", "Teras");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(lampuPintar, "nyalakan", "Ruang Tamu");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(lampuPintar, "rekam", "Teras");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  jalankanTugas(lampuPintar, "putarMusik", "Lagu Santai");
} catch (error) {
  console.log("[GAGAL] " + error.message);
}