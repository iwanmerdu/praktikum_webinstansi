// Mengambil elemen form dengan id "form-pengaduan" dari HTML
const formPengaduan = document.getElementById('form-pengaduanwarga');
// Mengambil elemen div dengan id "daftar-tiket" tempat tiket akan ditampilkan
const daftarTiket = document.getElementById('daftar-tiket');
// Mengambil elemen paragraph dengan id "notifikasi" untuk menampilkan pesan
const notifikasi = document.getElementById('notifikasiPesan');

// Menambahkan event listener pada form untuk menangani saat form disubmit
formPengaduanwarga.addEventListener('submit', function(e) {
    // Mencegah halaman reload/refresh saat form disubmit
    e.preventDefault();

    // Mengambil nilai input nama dan menghapus spasi di awal/akhir dengan .trim()
    const nama = document.getElementById('namaPelapor').value.trim();
    // Mengambil nilai kategori yang dipilih dari dropdown select
    const kategori = document.getElementById('kategori').value;
    // Mengambil nilai deskripsi dari textarea dan menghapus spasi di awal/akhir
    const deskripsi = document.getElementById('deskripsi').value.trim();

    // Menambahkan class "hidden" ke notifikasi untuk menyembunyikannya jika ada pesan sebelumnya
    notifikasi.classList.add('hidden');

    // Mencari elemen dengan class "empty-state" (pesan "Belum ada laporan")
    const emptyState = document.querySelector('.empty-state');
    // Jika element empty-state ditemukan, hapus dari halaman
    if (emptyState) {
        emptyState.remove();
    }

    // Membuat ID tiket dengan format "TKT-" diikuti angka random 0-9999
    const idTiket = "TKT-" + Math.floor(Math.random() * 10000);

    // Membuat elemen baru tipe div menggunakan document.createElement()
    const elemenTiket = document.createElement('div');
    // Menambahkan class "kartu-tiket" ke elemen baru untuk styling CSS
    elemenTiket.classList.add('kartu-tiket');
    // Mengisi elemen dengan HTML menggunakan template literal (backtick) dan variabel ${variable}
    elemenTiket.innerHTML = `
        <!-- Heading h4 dengan nama pelapor, ID tiket di sebelah kanan dengan float:right -->
        <h4>${nama} <span style="float:right; font-size:12px; color:#7f8fa6;">${idTiket}</span></h4>
        <!-- Span dengan class "kategori-badge" untuk menampilkan kategori laporan -->
        <span class="kategori-badge">${kategori}</span>
        <!-- Paragraph untuk menampilkan isi deskripsi laporan -->
        <p>${deskripsi}</p>
    `;

    // Menampilkan tiket baru di posisi paling atas (sebelum elemen lain) menggunakan prepend()
    daftarTiket.prepend(elemenTiket);

    // Mengosongkan semua input form setelah form berhasil disubmit
    formPengaduan.reset();
});
