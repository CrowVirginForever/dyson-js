const moreBtn = document.getElementById("offers-more-btn")
const filters = [...document.querySelectorAll(".filter--hidden")]

console.log(filters)

moreBtn.addEventListener("click", () => {
    filters.forEach(item => item.classList.toggle("hidden"))

    if (filters.every(item => item.classList.contains("hidden"))) {
        moreBtn.textContent = "Показать еще"
    } else {
        moreBtn.textContent = "Показать меньше"
    }
})