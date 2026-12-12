

const yes = document.getElementById("yes");
const no = document.getElementById("no");

const intro = document.getElementById("intro");
const result = document.getElementById("result");

yes.addEventListener("click", () => {

    intro.classList.add("hidden");

    result.classList.remove("hidden");

});

const messages = [
    "Yakin nih?",
    "Pelan pelan...",
    "Kok bisa sih? WKWKWK",
    "Coba pikir pikir lagi",
];

let count = 0;

// FUNGSI TOMBOL NGGAK KABUR
function moveNo() {

    // Pindahkan tombol ke posisi acak
    const maxX = window.innerWidth - no.offsetWidth - 15;
    const maxY = window.innerHeight - no.offsetHeight - 15;

    const x = Math.max(15, Math.random() * maxX);
    const y = Math.max(15, Math.random() * maxY);

    no.style.position = "fixed";
    no.style.left = x + "px";
    no.style.top = y + "px";
    no.style.zIndex = "20";

    // Tampilkan pesan jahil
    showPopup();
}


// FUNGSI POPUP
function showPopup() {

    const message = messages[
        Math.floor(Math.random() * messages.length)
    ];

    popup.textContent = message;

    const maxX = window.innerWidth - 180;
    const maxY = window.innerHeight - 60;

    popup.style.left = Math.max(10, Math.random() * maxX) + "px";
    popup.style.top = Math.max(10, Math.random() * maxY) + "px";

    popup.style.display = "block";

    clearTimeout(window.popupTimer);

    window.popupTimer = setTimeout(() => {
        popup.style.display = "none";
    }, 1300);
}


// DESKTOP: TOMBOL KABUR SAAT DISENTUH KURSOR
no.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
        moveNo();
    }
});

// HP DAN DESKTOP: KALAU BERHASIL DITEKAN, TOMBOL PINDAH
no.addEventListener("click", moveNo);


// JIKA MENEKAN MAU
yes.addEventListener("click", () => {

    document.querySelector("h1").classList.add("hidden");
    document.querySelector("h2").classList.add("hidden");
    document.querySelector("p").classList.add("hidden");
    document.querySelector(".buttons").classList.add("hidden");

    no.style.display = "none";
    yes.style.display = "none";

    result.classList.remove("hidden");

    // Animasi sederhana
    document.body.style.background =
        "linear-gradient(135deg, #ffb6d1, #fff0f6)";

});
