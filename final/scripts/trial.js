async function loadClubOptions() {
    const response = await fetch("data/clubs.json");
    const data = await response.json();
    const select = document.querySelector("#club");

    data.clubs.forEach((club) => {
        const option = document.createElement("option");
        option.value = club.name;
        option.textContent = `${club.name} (${club.city})`;
        select.appendChild(option);
    });
}

loadClubOptions();