function filterCareers() {
    const selectedIndustry = document.getElementById("industry").value;
    const cards = document.querySelectorAll(".career-card");

    cards.forEach(card => {
        const industry = card.getAttribute("data-industry");
        card.style.display =
            selectedIndustry === "All" || industry === selectedIndustry
                ? "block"
                : "none";
    });
}

function sortCareers() {
    const sortOption = document.getElementById("sort").value;
    const careerList = document.getElementById("careerList");
    const cards = Array.from(careerList.querySelectorAll(".career-card"));

    let sortedCards = [...cards];

    if (sortOption === "title") {
        sortedCards.sort((a, b) =>
            a.querySelector("h3").textContent.localeCompare(
                b.querySelector("h3").textContent
            )
        );
    } else if (sortOption === "salaryLow") {
        sortedCards.sort(
            (a, b) => parseInt(a.dataset.salary) - parseInt(b.dataset.salary)
        );
    } else if (sortOption === "salaryHigh") {
        sortedCards.sort(
            (a, b) => parseInt(b.dataset.salary) - parseInt(a.dataset.salary)
        );
    }

    // clear and re-append
    careerList.innerHTML = "";
    sortedCards.forEach(card => careerList.appendChild(card));

    filterCareers(); // reapply filter after sorting
}

function makeCardsClickable() {
    const cards = document.querySelectorAll(".career-card");
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const link = card.getAttribute("data-link");
            if (link) {
                window.open(link, "_blank");
            }
        });
    });
}

window.onload = () => {
    filterCareers();
    makeCardsClickable();
};

