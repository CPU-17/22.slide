const icon = document.querySelector(".icon");
const layer = document.querySelector(".layer");

icon.addEventListener("click", function () {
    layer.classList.toggle("show");
})