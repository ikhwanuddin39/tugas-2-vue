var app = new Vue({
  el: '#app',
  data: {
    isDarkMode: false,
    newDOKode: '',
    form: {
      nim: '',
      nama: '',
      paketKode: '',
      ekspedisi: ''
    },
    searchResi: '',
    activeDO: null,
    
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" }
    ],
    paket: [
      { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
      { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
    ],
    tracking: {
      "DO2025-0001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "REG",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
          { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
          { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
        ]
      }
    }
  },
  computed: {
    selectedPaketDetails() {
      return this.paket.find(p => p.kode === this.form.paketKode);
    }
  },
  methods: {
    toggleDark() {
      this.isDarkMode = !this.isDarkMode;
      if (this.isDarkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    },
    generateDO() {
      const year = new Date().getFullYear();
      // Generate 4 digit sequence
      const randomSeq = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
      this.newDOKode = `DO${year}-${randomSeq}`;
    },
    submitForm() {
      if(!this.form.nim || !this.form.nama || !this.form.paketKode || !this.form.ekspedisi) {
        alert("Harap lengkapi semua field form sebelum submit!");
        return;
      }
      
      const paketDetail = this.selectedPaketDetails;
      const today = new Date().toISOString().split('T')[0];
      
      // Buat format YYYY-MM-DD HH:mm:ss lokal
      const date = new Date();
      const localTime = new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString().replace('T', ' ').substring(0, 19);
      
      const newRecord = {
        nim: this.form.nim,
        nama: this.form.nama,
        status: "Diproses",
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: today,
        paket: this.form.paketKode,
        total: paketDetail.harga,
        perjalanan: [
          { waktu: localTime, keterangan: "Pesanan dibuat dan sedang dikemas oleh petugas gudang." }
        ]
      };
      
      // Menyisipkan record baru ke objek reactive dengan this.$set
      this.$set(this.tracking, this.newDOKode, newRecord);
      
      this.searchResi = this.newDOKode;
      
      // Langsung render timeline
      this.renderTimeline();
      
      // Reset form dan generate DO baru
      this.form = { nim: '', nama: '', paketKode: '', ekspedisi: '' };
      this.generateDO();
    },
    renderTimeline() {
      if(!this.searchResi) return;
      
      if(this.tracking[this.searchResi]) {
        this.activeDO = {
          kode: this.searchResi,
          ...this.tracking[this.searchResi]
        };
      } else {
        alert("Nomor Resi / DO tidak ditemukan dalam sistem!");
        this.activeDO = null;
      }
    },
    formatRupiah(number) {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number);
    }
  },
  mounted() {
    this.generateDO();
    
    // Inisialisasi Dark Mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
  }
});
