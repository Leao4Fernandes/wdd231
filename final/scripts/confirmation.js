const params = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");

function addLine(label, value) {
    const p = document.createElement("p");
    p.innerHTML = `<strong>${label}:</strong> `;
    p.append(value);          // append adds the text safely
    results.appendChild(p);
}

addLine("Name", params.get("name"));
addLine("Email", params.get("email"));
addLine("Phone", params.get("phone"));
addLine("Club", params.get("club"));
addLine("Date", params.get("date"));
addLine("Time", params.get("time"));