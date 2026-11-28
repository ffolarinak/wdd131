
const submitted = sessionStorage.getItem("reviewSubmitted");

let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

if (submitted === "true") {
    reviewCount++;
    localStorage.setItem("reviewCount", reviewCount);
    sessionStorage.removeItem("reviewSubmitted");
}

document.querySelector("#reviewCount").textContent = reviewCount;

document.querySelector("#lastModified").textContent = document.lastModified;
