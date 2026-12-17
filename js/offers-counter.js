const articlesArray = [...document.querySelectorAll(".offers__slide-article")]

articlesArray.forEach(article => {
    const articleId = article.dataset.itemId

    const articlePlus = article.querySelector(".btn--plus")
    const articleMinus = article.querySelector(".btn--minus")
    const articleCounter = article.querySelector(".offers__slide-count")
})

