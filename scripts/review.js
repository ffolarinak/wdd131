
// Check whether the form was successfully submitted
const submitted = sessionStorage.getItem("reviewSubmitted");

// Get the existing review count from localStorage
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Increment the counter only after a form submission
if (submitted === "true") {
    reviewCount++;

    // Save the updated count
    localStorage.setItem("reviewCount", reviewCount);

    // Remove the submission flag
    sessionStorage.removeItem("reviewSubmitted");
}

// Display the total number of completed reviews
document.querySelector("#reviewCount").textContent = reviewCount;

// Display the last modified date
document.querySelector("#lastModified").textContent = document.lastModified;
