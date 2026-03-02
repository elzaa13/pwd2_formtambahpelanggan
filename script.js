document.getElementById("formPelanggan").addEventListener("submit", function(event) {
    
    let id = document.getElementById("id").value;
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let tgl = document.getElementById("tgl_lahir").value;
    let alamat = document.getElementById("alamat").value;

    if (id === "" || nama === "" || email === "" || tgl === "" || alamat === "") {
        alert("Semua data harus diisi!");
        event.preventDefault();
    } else {
        alert("Data berhasil disimpan 💗");
    }
});