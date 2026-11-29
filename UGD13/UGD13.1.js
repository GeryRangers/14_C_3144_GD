
class GatewayPembayaran {
  bayar(kode, jumlah) {
    throw new Error("Method bayar() wajib diimplementasikan!");
  }
}

class TransferBank extends GatewayPembayaran {
  constructor(nama) {
    super();
    this.nama = nama;
  }
  bayar(kode, jumlah) {
    console.log(`[BANK] ${this.nama} memproses ${kode} sebesar Rp ${jumlah}`);
  }
}

class EWallet extends GatewayPembayaran {
  constructor(nama) {
    super();
    this.nama = nama;
  }
  bayar(kode, jumlah) {
    console.log(`[EWALLET] ${this.nama} memproses ${kode} sebesar Rp ${jumlah}`);
  }
}

class GatewayRusak extends GatewayPembayaran {
  constructor(nama) {
    super();
    this.nama = nama;
  }
  
}

class LayananTiket {
  constructor(gateway) {
    LayananTiket.validasi(gateway);
    this.gateway = gateway;
  }

  static validasi(gateway) {
    if (!(gateway instanceof GatewayPembayaran)) {
      throw new Error("Gateway harus turunan GatewayPembayaran!");
    }
  }

  gantiGateway(gatewayBaru) {
    LayananTiket.validasi(gatewayBaru);
    this.gateway = gatewayBaru;
    console.log(`[INFO] Gateway diganti ke ${gatewayBaru.nama}.`);
  }

  pesanTiket(kodeTiket, harga) {
    console.log(`[TIKET] ${kodeTiket} berhasil dipesan.`);
    this.gateway.bayar(kodeTiket, harga);
  }
}


const layanan = (() => {
  try {
    
    const l = new LayananTiket(new TransferBank("Bank_XXXX"));
    l.pesanTiket("TKT-01", 150000);
    return l;
  } catch (error) {
    console.log("[GAGAL] " + error.message);
  }
})();

try {
  // Uji 2
  layanan.gantiGateway(new EWallet("EWallet_XXXX"));
  layanan.pesanTiket("TKT-02", 275000);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  
  layanan.gantiGateway(new GatewayRusak("Gateway_XXXX"));
  layanan.pesanTiket("TKT-03", 90000);
} catch (error) {
  console.log("[GAGAL] " + error.message);
}

try {
  
  new LayananTiket({ bayar() {} });
} catch (error) {
  console.log("[GAGAL] " + error.message);
}