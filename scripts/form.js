
// Product array
const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

// Select the product dropdown
const productSelect = document.querySelector("#productName");

// Dynamically create product options
products.forEach((product) => {
    const option = document.createElement("option");

    option.value = product.id;
    option.textContent = product.name;

    productSelect.appendChild(option);
});

// Display the last modified date
document.querySelector("#lastModified").textContent = document.lastModified;

// Track successful form submissions
const reviewForm = document.querySelector("form");

reviewForm.addEventListener("submit", () => {
    sessionStorage.setItem("reviewSubmitted", "true");
});
