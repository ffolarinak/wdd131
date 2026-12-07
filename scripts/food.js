
// Taste of Nigeria - JavaScript

// Nigerian dishes stored as objects in an array
const dishes = [
    {
        name: "Jollof Rice",
        category: "Rice",
        description: "A popular one-pot rice dish cooked with tomatoes, peppers, and spices."
    },
    {
        name: "Egusi Soup",
        category: "Soup",
        description: "A rich Nigerian soup prepared with ground melon seeds and vegetables."
    },
    {
        name: "Pounded Yam",
        category: "Swallow",
        description: "A smooth, stretchy swallow commonly enjoyed with Nigerian soups."
    },
    {
        name: "Suya",
        category: "Grilled Food",
        description: "Spicy grilled meat seasoned with a traditional Nigerian spice blend."
    },
    {
        name: "Moi Moi",
        category: "Bean Dish",
        description: "A savoury steamed bean pudding made with blended beans and peppers."
    }
];

// Select page elements
const searchInput = document.querySelector("#dish-search");
const dishCards = document.querySelectorAll(".dish-card");
const favoriteMessage = document.querySelector("#favorite-message");
const favoriteButtons = document.querySelectorAll(".favorite-button");

// Display the current year and last modified date
function displayDates() {
    document.querySelector("#current-year").textContent =
        new Date().getFullYear();

    document.querySelector("#last-modified").textContent =
        `Last Modified: ${document.lastModified}`;
}

// Search and filter dishes
function searchDishes() {
    const searchText = searchInput.value.toLowerCase().trim();

    const matchingDishes = dishes.filter(dish =>
        dish.name.toLowerCase().includes(searchText) ||
        dish.category.toLowerCase().includes(searchText)
    );

    dishCards.forEach(card => {
        const dishName = card.querySelector("h3").textContent;

        const dishFound = matchingDishes.find(dish =>
            dish.name === dishName
        );

        if (dishFound) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });

    if (matchingDishes.length === 0) {
        favoriteMessage.textContent =
            `No dishes found for "${searchText}". Try another search.`;
    } else if (searchText !== "") {
        favoriteMessage.textContent =
            `${matchingDishes.length} dish(es) found.`;
    } else {
        favoriteMessage.textContent = "";
    }
}

// Save a favourite dish in localStorage
function saveFavorite(dishName) {
    localStorage.setItem("favoriteDish", dishName);

    favoriteMessage.textContent =
        `Your favourite dish, ${dishName}, has been saved!`;

    updateFavoriteButtons();
}

// Update the favourite button labels
function updateFavoriteButtons() {
    const savedDish = localStorage.getItem("favoriteDish");

    favoriteButtons.forEach(button => {
        if (button.dataset.dish === savedDish) {
            button.textContent = "Saved Favourite";
        } else {
            button.textContent = "Save Favourite";
        }
    });
}

// Listen for search input
searchInput.addEventListener("input", searchDishes);

// Listen for favourite button clicks
favoriteButtons.forEach(button => {
    button.addEventListener("click", () => {
        saveFavorite(button.dataset.dish);
    });
});

// Run functions when the page loads
displayDates();
updateFavoriteButtons();
