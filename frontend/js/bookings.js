// Bookings management

checkAuth();

async function loadBookings() {
    try {
        const userId = localStorage.getItem('userId');
        const bookings = await apiRequest(`/bookings/user/${userId}`);
        
        const bookingsList = document.getElementById('bookingsList');
        bookingsList.innerHTML = '';
        
        bookings.forEach(booking => {
            const bookingCard = document.createElement('div');
            bookingCard.className = 'card';
            bookingCard.innerHTML = `
                <h3>Booking #${booking.id}</h3>
                <p>Bus: ${booking.busName}</p>
                <p>Route: ${booking.from} to ${booking.to}</p>
                <p>Date: ${booking.departureDate}</p>
                <p>Status: <strong>${booking.status}</strong></p>
                <button onclick="cancelBooking('${booking.id}')" class="btn btn-primary">Cancel</button>
            `;
            bookingsList.appendChild(bookingCard);
        });
    } catch (error) {
        console.error('Failed to load bookings:', error);
    }
}

async function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        try {
            await apiRequest(`/bookings/${bookingId}/cancel`, 'POST');
            alert('Booking cancelled successfully');
            loadBookings();
        } catch (error) {
            alert('Failed to cancel booking: ' + error.message);
        }
    }
}

window.addEventListener('DOMContentLoaded', loadBookings);
