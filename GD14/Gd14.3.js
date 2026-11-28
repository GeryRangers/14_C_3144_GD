class Bentuk {
  constructor(nama) {
    this.nama = nama;
  }
  info() {
    console.log(
      `${this.nama}: luas = ${this.luas().toFixed(2)}, keliling = ${this.keliling().toFixed(2)}`
    );
  }
}

class Lingkaran extends Bentuk {
  constructor(r) {
    super("Lingkaran");
    this.r = r;
  }
  luas() {
    return Math.PI * this.r * this.r;
  }
  keliling() {
    return 2 * Math.PI * this.r;
  }
}

class Persegi extends Bentuk {
  constructor(sisi) {
    super("Persegi");
    this.sisi = sisi;
  }
  luas() {
    return this.sisi * this.sisi;
  }
  keliling() {
    return 4 * this.sisi;
  }
}

class Segitiga extends Bentuk {
  constructor(a, b, c) {
    super("Segitiga");
    this.a = a;
    this.b = b;
    this.c = c;
  }
  luas() {
    const s = this.keliling() / 2;
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }
  keliling() {
    return this.a + this.b + this.c;
  }
}

function bentukFactory(jenis, ...ukuran) {
  if (ukuran.length === 0 || ukuran.some((u) => typeof u !== "number" || !(u > 0))) {
    throw new Error("Ukuran harus angka positif");
  }
  switch (String(jenis).toLowerCase()) {
    case "lingkaran":
      return new Lingkaran(ukuran[0]);
    case "persegi":
      return new Persegi(ukuran[0]);
    case "segitiga": {
      const [a, b, c] = ukuran;
      if (a + b > c && a + c > b && b + c > a) {
        return new Segitiga(a, b, c);
      }
      throw new Error("Sisi segitiga tidak valid");
    }
    default:
      throw new Error(`Bentuk "${jenis}" tidak dikenal`);
  }
}


bentukFactory("lingkaran", 7).info();
bentukFactory("Persegi", 5).info();
bentukFactory("segitiga", 3, 4, 5).info();

[
  ["lingkaran", -2],
  ["segitiga", 1, 2, 10],
  ["trapesium", 3],
].forEach(([jenis, ...ukuran]) => {
  try {
    bentukFactory(jenis, ...ukuran).info();
  } catch (e) {
    console.log("Error:", e.message);
  }
});