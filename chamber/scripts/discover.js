import { places } from "../data/discover.mjs";

// ******************************************
// Cards

const grid = document.querySelector("#discover-grid");

places.forEach((place, index) => {
    const card = document.createElement("section");
    card.classList.add("discover-card");
    card.style.gridArea = `card${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `./images/discover/${place.image}`;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    img.loading = index < 2 ? "eager" : "lazy";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Learn More";
    button.setAttribute("aria-label", `Learn more about ${place.name}`);
    button.addEventListener("click", () => {
        const query = encodeURIComponent(`${place.name} Setúbal`);
        window.open(`https://www.google.com/search?q=${query}`, "_blank", "noopener");
    });

    card.append(title, figure, address, description, button);
    grid.appendChild(card);
});

// ******************************************
// Visit message (localStorage)

const visitText = document.querySelector("#visit-text");
const visitBox = document.querySelector("#visit-message");
const closeVisit = document.querySelector("#close-visit");

const msPerDay = 24 * 60 * 60 * 1000;
const now = Date.now();
const lastVisit = Number(localStorage.getItem("discover-last-visit"));

if (!lastVisit) {
    visitText.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const days = Math.floor((now - lastVisit) / msPerDay);

    if (days < 1) {
        visitText.textContent = "Back so soon! Awesome!";
    } else {
        visitText.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }
}

localStorage.setItem("discover-last-visit", now);

closeVisit.addEventListener("click", () => {
    visitBox.hidden = true;
});
