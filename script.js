let dosenList = [];
let editIndex = -1; // untuk tanda apakah sedang mode edit

function renderTable() {
    const tbody = document.querySelector("#tableDosen tbody");
    tbody.innerHTML = "";

    dosenList.forEach((dosen, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${dosen.nama}</td>
            <td>${dosen.nip}</td>
            <td>${dosen.mataKuliah}</td>
            <td>
                <button onclick="editDosen(${index})">Edit</button>
                <button onclick="hapusDosen(${index})">Hapus</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById("formDosen").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nip = document.getElementById("nip").value.trim();
    const mataKuliah = document.getElementById("mataKuliah").value.trim();

    if (nama && nip && mataKuliah) {
        if (editIndex === -1) {
            // tambah data baru
            dosenList.push({ nama, nip, mataKuliah });
        } else {
            // update data lama
            dosenList[editIndex] = { nama, nip, mataKuliah };
            editIndex = -1; // reset mode edit
        }

        renderTable();
        this.reset();
    } else {
        alert("Semua field harus diisi!");
    }
});

function hapusDosen(index) {
    dosenList.splice(index, 1);
    renderTable();
}

function editDosen(index) {
    const dosen = dosenList[index];
    document.getElementById("nama").value = dosen.nama;
    document.getElementById("nip").value = dosen.nip;
    document.getElementById("mataKuliah").value = dosen.mataKuliah;
    editIndex = index; // tandai index yg sedang di-edit
}