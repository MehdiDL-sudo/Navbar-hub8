"use strict";
const imgEls = document.querySelectorAll(".banner > img");
const prevBtn = document.querySelector(".left");
const nextBtn = document.querySelector(".right");
let currentIndex = 0;
nextBtn.addEventListener("click", () => {
    imgEls[currentIndex].classList.remove("active", "opacity-100");
    imgEls[currentIndex].classList.add("opacity-0");
    currentIndex++;
    if (currentIndex >= imgEls.length) {
        currentIndex = 0;
    }
    imgEls[currentIndex].classList.add("active", "opacity-100");
    imgEls[currentIndex].classList.remove("opacity-0");
});
prevBtn.addEventListener("click", () => {
    imgEls[currentIndex].classList.remove("active", "opacity-100");
    imgEls[currentIndex].classList.add("opacity-0");
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = imgEls.length - 1;
    }
    imgEls[currentIndex].classList.add("active", "opacity-100");
    imgEls[currentIndex].classList.remove("opacity-0");
});