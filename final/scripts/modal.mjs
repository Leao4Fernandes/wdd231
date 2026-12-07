export function showModal(club) {
    const modal = document.querySelector("#club-modal");

    modal.innerHTML = `
        <h2 id="modal-title">${club.name}</h2>
        <p><strong>Address:</strong> ${club.address}</p>
        <p><strong>Coach contact:</strong> ${club.coach}</p>
        <p><strong>Fees:</strong> ${club.fees}</p>
        <p>${club.description}</p>
        <button type="button" id="close-modal">Close</button>
    `;

    modal.showModal();

    document.querySelector("#close-modal").addEventListener("click", () => {
        modal.close();
    });
}