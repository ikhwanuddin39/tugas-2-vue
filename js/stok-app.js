var app = new Vue({
  el: '#app',
  data: {
    isDarkMode: false,
    isModalOpen: false,
    showToast: false,
    toastMessage: '',
    
    selectedUPBJJ: '',
    selectedKategori: '',
    showReorderOnly: false,
    
    selectedStokDetail: null,
    expandedRow: null,
    
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>"
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
      }
    ]
  },
  computed: {
    filteredStok() {
      return this.stok.filter(item => {
        let matchUPBJJ = this.selectedUPBJJ ? item.upbjj === this.selectedUPBJJ : true;
        let matchKategori = this.selectedKategori ? item.kategori === this.selectedKategori : true;
        let matchReorder = this.showReorderOnly ? item.qty <= item.safety : true;
        return matchUPBJJ && matchKategori && matchReorder;
      });
    }
  },
  watch: {
    isDarkMode: 'triggerToast',
    selectedUPBJJ(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.selectedKategori = '';
      }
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
    triggerToast(newVal) {
      this.toastMessage = newVal ? 'Dark Mode Diaktifkan' : 'Light Mode Diaktifkan';
      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
      }, 3000);
    },
    toggleExpand(kode) {
      if (this.expandedRow === kode) {
        this.expandedRow = null;
      } else {
        this.expandedRow = kode;
      }
    },
    openModal(item) {
      this.selectedStokDetail = item;
      this.isModalOpen = true;
    },
    closeModal() {
      this.isModalOpen = false;
      setTimeout(() => {
        this.selectedStokDetail = null;
      }, 500); // tunggu durasi transisi
    },
    calculateProgress(qty) {
      // Asumsi kapasitas visual max adalah 50 untuk bar 100%
      let percent = (qty / 50) * 100;
      if (percent > 100) percent = 100;
      return percent + '%';
    },
    getProgressColor(qty, safety) {
      if (qty <= safety) return 'bg-red-500';
      if (qty <= safety * 1.5) return 'bg-yellow-400';
      return 'bg-emerald-500';
    },
    formatRupiah(number) {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number);
    }
  },
  mounted() {
    // Inisialisasi Dark Mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
    
    // Animasi Progress Bar setelah mount untuk efek visual 'transition-all duration-1000'
    // Memerlukan trik khusus jika kita me-render bar-nya, tapi vue data binding sudah cukup.
  }
});
