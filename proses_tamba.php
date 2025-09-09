<?php
include "koneksi.php";

$nama = $_POST['nama'];
$nip = $_POST['nip'];
$mata_kuliah = $_POST['mata_kuliah'];

// Validasi Nama
if (!preg_match("/^[A-Za-z\s]+$/", $nama)) {
    die("Error: Nama hanya boleh huruf dan spasi!");
}

// Validasi NIP
if (!preg_match("/^[0-9]{8,20}$/", $nip)) {
    die("Error: NIP harus angka minimal 8 digit!");
}

// Validasi Mata Kuliah
if (!preg_match("/^[A-Za-z\s]+$/", $mata_kuliah)) {
    die("Error: Mata kuliah hanya boleh huruf dan spasi!");
}

// Jika validasi lolos, simpan ke database
$query = "INSERT INTO dosen (nama, nip, mata_kuliah) VALUES ('$nama', '$nip', '$mata_kuliah')";
mysqli_query($koneksi, $query);

header("Location: index.php");
?>