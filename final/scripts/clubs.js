import { showModal } from "./modal.mjs";
const url = "data/clubs.json";
let allClubs = [];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];


async function getClubs() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        allClubs = data.clubs;
        displayClubs(allClubs);

        fillFilters(allClubs);

    } catch (error) {
        console.error(error);
    }
}

getClubs();

function displayClubs(clubs) {
    const list = document.querySelector("#clubs-list");

    clubs.forEach((club) => {
        const card = document.createElement("article");
        const name = document.createElement("h2");
        const city = document.createElement("p");
        const ages = document.createElement("p");
        const training = document.createElement("p");
        const beginners = document.createElement("p");

        const favBtn = document.createElement("button");
        favBtn.type = "button";
        favBtn.classList.add("fav-btn");
        favBtn.textContent = favorites.includes(club.id) ? "★" : "☆";
        favBtn.setAttribute("aria-label", `Save ${club.name} as favorite`);

        name.textContent = club.name;
        city.textContent = `City: ${club.city}`;
        ages.textContent = `Ages: ${club.ageGroups.join(", ")}`;
        training.textContent = `Training: ${club.trainingDays}`;
        beginners.textContent = club.beginners ? "Welcomes beginners" : "Experienced players";

        card.appendChild(favBtn);
        card.appendChild(name);
        card.appendChild(city);
        card.appendChild(ages);
        card.appendChild(training);
        card.appendChild(beginners);
        list.appendChild(card);


        favBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            if (favorites.includes(club.id)) {
                favorites = favorites.filter((id) => id !== club.id);
            } else {
                favorites.push(club.id);
            }

            localStorage.setItem("favorites", JSON.stringify(favorites));
            favBtn.textContent = favorites.includes(club.id) ? "★" : "☆";
        });

        card.addEventListener("click", () => {
            showModal(club);
        });

        card.classList.add("club-card");
        beginners.classList.add("badge");
        if (club.beginners) {
            beginners.classList.add("badge-yes");
        }
    });
}



function applyFilters() {
    const city = document.querySelector("#city-filter").value;
    const age = document.querySelector("#age-filter").value;

    const filtered = allClubs.filter((club) => {
        const cityMatches = city === "all" || club.city === city;
        const ageMatches = age === "all" || club.ageGroups.includes(age);
        return cityMatches && ageMatches;
    });

    document.querySelector("#clubs-list").innerHTML = "";
    if (filtered.length === 0) {
        const list = document.querySelector("#clubs-list");
        const message = document.createElement("p");
        message.textContent = "No clubs found for the selected filters.";
        list.appendChild(message);
    } else {
        displayClubs(filtered);
    }
}

function fillFilters(clubs) {
    const citySelect = document.querySelector("#city-filter");
    const cities = [...new Set(clubs.map((club) => club.city))].sort((a, b) => a.localeCompare(b, "pt"));

    cities.forEach((city) => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });

    const ageSelect = document.querySelector("#age-filter");
    const ages = [...new Set(clubs.flatMap((club) => club.ageGroups))].sort((a, b) => a.slice(1) - b.slice(1));

    ages.forEach((age) => {
        const option = document.createElement("option");
        option.value = age;
        option.textContent = age;
        ageSelect.appendChild(option);
    });
}

document.querySelector("#city-filter").addEventListener("change", applyFilters);
document.querySelector("#age-filter").addEventListener("change", applyFilters);