const form = document.getElementById("cvForm");
const output = document.getElementById("output");

let dataCV = JSON.parse(localStorage.getItem("dataCV")) || [];

function tampilkanData() {
  output.innerHTML = "";

  dataCV.forEach((item, index) => {
    output.innerHTML += `
            <div class="card">
                <p><strong>Nama:</strong> ${item.nama}</p>
                <p><strong>Email:</strong> ${item.email}</p>
                <p><strong>No HP:</strong> ${item.hp}</p>
                <p><strong>Alamat:</strong> ${item.alamat}</p>
                <p><strong>Pendidikan:</strong> ${item.pendidikan}</p>
                <p><strong>Keahlian:</strong> ${item.keahlian}</p>

                <div class="action">
                    <button class="edit" onclick="editData(${index})">Edit</button>
                    <button class="delete" onclick="hapusData(${index})">Hapus</button>
                </div>
            </div>
        `;
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const editIndex = document.getElementById("editIndex").value;

  const cv = {
    nama: document.getElementById("nama").value,
    email: document.getElementById("email").value,
    hp: document.getElementById("hp").value,
    alamat: document.getElementById("alamat").value,
    pendidikan: document.getElementById("pendidikan").value,
    keahlian: document.getElementById("keahlian").value,
  };

  if (editIndex === "") {
    dataCV.push(cv);
  } else {
    dataCV[editIndex] = cv;
  }

  localStorage.setItem("dataCV", JSON.stringify(dataCV));

  form.reset();
  document.getElementById("editIndex").value = "";

  tampilkanData();
});

function editData(index) {
  const data = dataCV[index];

  document.getElementById("nama").value = data.nama;
  document.getElementById("email").value = data.email;
  document.getElementById("hp").value = data.hp;
  document.getElementById("alamat").value = data.alamat;
  document.getElementById("pendidikan").value = data.pendidikan;
  document.getElementById("keahlian").value = data.keahlian;

  document.getElementById("editIndex").value = index;
}

function hapusData(index) {
  if (confirm("Yakin ingin menghapus data?")) {
    dataCV.splice(index, 1);

    localStorage.setItem("dataCV", JSON.stringify(dataCV));

    tampilkanData();
  }
}

tampilkanData();
