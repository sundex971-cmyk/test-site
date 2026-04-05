document.addEventListener("DOMContentLoaded", function () {

    let elements = document.querySelectorAll(".content p");

    function checkScroll() {
        elements.forEach(el => {
            let position = el.getBoundingClientRect().top;
            let windowHeight = window.innerHeight;

            if (position < windowHeight - 50) {
                el.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", checkScroll);
    checkScroll();
});

document.querySelectorAll(".header img").forEach(img => {
    img.addEventListener("click", function () {
        this.classList.toggle("zoom");
    });
});
