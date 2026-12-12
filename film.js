
const bookmarkButton = document.getElementById("bookmark-button");
const film = bookmarkButton.dataset.film;

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function updateButton() {
    if (bookmarks.includes(film)) {
        bookmarkButton.textContent = "Видалити із закладок";
    } else {
        bookmarkButton.textContent = "Додати до закладок";
    }
}

bookmarkButton.addEventListener("click", function() {
    if (bookmarks.includes(film)) {
        bookmarks = bookmarks.filter(function(item) {
            return item !== film;
        });
    } else {
        bookmarks.push(film);
    }

    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

    updateButton();
});

updateButton();

const reviewForm = document.getElementById("review-form");
const ratingSelect = document.getElementById("rating-select");
const reviewText = document.getElementById("review-text");
const reviewsList = document.getElementById("reviews-list");

let reviews = JSON.parse(localStorage.getItem("reviews_" + film)) || [];

function showReview(review) {
    let card = document.createElement("div");
    card.className = "review-card";

    let header = document.createElement("div");
    header.className = "review-header";

    let name = document.createElement("h3");
    name.textContent = "Користувач";

    let rating = document.createElement("span");
    rating.className = "rating";
    rating.textContent = "★ " + review.rating + "/10";

    let text = document.createElement("p");
    text.textContent = review.text;

    header.appendChild(name);
    header.appendChild(rating);

    card.appendChild(header);
    card.appendChild(text);

    reviewsList.appendChild(card);
}

reviews.forEach(showReview);

reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let rating = ratingSelect.value;
    let text = reviewText.value.trim();

    if (rating === "" || text === "") {
        alert("Оберіть оцінку та напишіть відгук.");
        return;
    }

    let review = {
        rating: rating,
        text: text
    };

    reviews.push(review);

    localStorage.setItem("reviews_" + film, JSON.stringify(reviews));

    showReview(review);
    updateRating();
    
    reviewForm.reset();
});
function updateRating() {
    let ratings = document.querySelectorAll(".review-header .rating");
    let sum = 0;

    ratings.forEach(function(item) {
        let value = item.textContent.replace("★", "").split("/")[0];
        sum += Number(value.trim());
    });

    if (ratings.length > 0) {
        let average = sum / ratings.length;

        document.querySelector(".film-info .rating").textContent =
            "★ " + average.toFixed(1) + " / 10";
    }
}

updateRating();

const search = document.getElementById("search");

search.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        let text = search.value.trim();

        if (text !== "") {
            window.location.href = "index.html?search=" + encodeURIComponent(text);
        }
    }
});