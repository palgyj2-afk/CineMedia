
const search = document.getElementById("search");
const cards = document.querySelectorAll(".film-card");
const categories = document.querySelectorAll(".navigation a[data-category]");
const catalogTitle = document.querySelector(".catalog h2");
const bookmarksLink = document.getElementById("bookmarks");

let selectedCategory = "all";
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function filterFilms() {
    let text = search.value.toLowerCase().trim();

    cards.forEach(function(card) {
        let title = card.querySelector("h3").textContent.toLowerCase();
        let category = card.dataset.category;
        let film = card.getAttribute("href").replace(".html", "");

        let matchesSearch = title.includes(text);
        let matchesCategory = selectedCategory === "all" || category === selectedCategory;

        if (selectedCategory === "bookmarks") {
            matchesCategory = bookmarks.includes(film);
        }

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

search.addEventListener("input", filterFilms);

categories.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        selectedCategory = link.dataset.category;
        catalogTitle.textContent = link.textContent;

        filterFilms();
    });
});

bookmarksLink.addEventListener("click", function(event) {
    event.preventDefault();

    selectedCategory = "bookmarks";
    catalogTitle.textContent = "Мої закладки";

    filterFilms();
});

const params = new URLSearchParams(window.location.search);
const category = params.get("category");

if (category === "bookmarks") {
    selectedCategory = "bookmarks";
    catalogTitle.textContent = "Мої закладки";
} else {
    categories.forEach(function(link) {
        if (link.dataset.category === category) {
            selectedCategory = category;
            catalogTitle.textContent = link.textContent;
        }
    });
}

const searchText = params.get("search");

if (searchText) {
    search.value = searchText;
}

filterFilms();