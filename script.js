// Daftar ekskul SMADHAWA
const ekskul = [
    "Pramuka",
    "Paskibra",
    "Basket",
    "Futsal",
    "Voli",
    "PMR",
    "Karya Ilmiah Remaja",
    "Tari",
    "Musik",
    "English Club",
    "Jurnalistik",
    "Rohis",
];

const listEkskul = document.getElementById("listEkskul");
const searchBox = document.getElementById("searchBox");

// tampilkan ekskul
function showEkskul(filter = "") {
    listEkskul.innerHTML = "";

    ekskul
        .filter(e => e.toLowerCase().includes(filter.toLowerCase()))
        .forEach(e => {
            const li = document.createElement("li");
            li.textContent = e;
            listEkskul.appendChild(li);
        });
}

// saat user mengetik
searchBox.addEventListener("input", () =>
    showEkskul(searchBox.value)
);

// tampilkan semua saat awal
showEkskul();
