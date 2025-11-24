// This file contains JavaScript code for interactive elements on the website, such as form validation, dynamic content loading, or any other client-side functionality. 

document.addEventListener('DOMContentLoaded', function() {
    // Example: Form validation for the booking page
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const checkInDate = document.getElementById('check-in').value;
            const checkOutDate = document.getElementById('check-out').value;

            if (!name || !email || !checkInDate || !checkOutDate) {
                event.preventDefault();
                alert('Please fill in all fields.');
            }
        });
    }

    // Example: Dynamic content loading for the rooms page
    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
        fetch('path/to/rooms/data.json')
            .then(response => response.json())
            .then(data => {
                data.rooms.forEach(room => {
                    const roomDiv = document.createElement('div');
                    roomDiv.innerHTML = `<h3>${room.type}</h3><p>${room.description}</p><p>Price: ${room.price}</p>`;
                    roomsSection.appendChild(roomDiv);
                });
            })
            .catch(error => console.error('Error loading room data:', error));
    }
});