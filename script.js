async function loadWish() {

    document.getElementById("loading").style.display = "block";
    document.getElementById("result").style.display = "none";

    const status = document.getElementById("status");

    const texts = [
        "✨ Шукаємо саме ваше побажання...",
        "🌠 Всесвіт обирає...",
        "💫 Майже готово..."
    ];

    let i = 0;

    const interval = setInterval(() => {
        i = (i + 1) % texts.length;
        status.textContent = texts[i];
    }, 700);

    const response = await fetch("wishes.json");
    const wishes = await response.json();

    const random = wishes[Math.floor(Math.random() * wishes.length)];

    setTimeout(() => {

        clearInterval(interval);

        document.getElementById("wish").textContent = random.text;

        const img = document.getElementById("image");

        if (random.image) {
            img.src = random.image;
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }

        document.getElementById("loading").style.display = "none";
        document.getElementById("result").style.display = "block";
        document.getElementById("result").classList.add("fadeIn");

    }, 2500);

}

loadWish();
