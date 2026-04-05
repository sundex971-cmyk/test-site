let text = "Китайская Народная Республика";
let i = 0;
let speed = 100;
let title = document.querySelector(".content h2");

title.innerHTML = "";

function typeWriter() {
    if (i < text.length) {
        title.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

typeWriter();