

function openModal(hotelName) {
    document.getElementById('bookingModal').style.display = 'block';
    console.log("Réservation pour : " + hotelName);
}

function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}
window.onclick = function(event) {
    let modal = document.getElementById('bookingModal');
    if (event.target == modal) {
        closeModal();
    }
}

document.getElementById('resForm').onsubmit = function(e) {
    e.preventDefault();
    alert(" Réservation réussie ! Notre agence va vous contactera bientôt.");
    closeModal();
};