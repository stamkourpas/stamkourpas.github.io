const msg = document.getElementById("letter");

msg.onclick = function () {
    // msg.classList.toggle("full");
    document.location.href = "./message.html"
}


const photos = document.getElementById("photos");

photos.onclick = function () {
    document.location.href = "./photos.html"
}

const hammertime = new Hammer(photos);

hammertime.on("swipeleft", function (e) {
    photos.prepend(photos.lastElementChild);
});


const time = document.getElementById("time");

const anniversary = new Date(2025, 11, 30);
let days = Math.floor((Date.now() - anniversary) / (1000 * 60 * 60 * 24));

const years = Math.floor(days / 365.25);
days = Math.floor(days % 365.25);

time.textContent = `${years} ${years == 1 ? "χρόνο" : "χρόνια"}${days == 0 ? "" : ` και ${days} ${days == 1 ? "μέρα" : "μέρες"}`}`;