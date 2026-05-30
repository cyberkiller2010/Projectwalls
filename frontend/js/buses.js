// Buses browsing

async function searchBuses() {
    const from = document.getElementById('fromLocation').value;
    const to = document.getElementById('toLocation').value;
    const date = document.getElementById('travelDate').value;

    if (!from || !to || !date) {
        alert('Please fill all fields');
        return;
    }

    try {
        // In a real app, you'd pass these parameters to the API
        const buses = await apiRequest('/buses');
        
        const busesList = document.getElementById('busesList');
        busesList.innerHTML = '';
        
        buses.forEach(bus => {
            const busCard = document.createElement('div');
            busCard.className = 'card';
            busCard.innerHTML = `
                <h3>${bus.name}</h3>
                <p>Company: ${bus.company}</p>
                <p>Seats: ${bus.totalSeats}</p>
                <p>Price: $${bus.price}</p>
                <button onclick="bookBus('${bus.id}')" class="btn btn-primary">Book Now</button>
            `;
            busesList.appendChild(busCard);
        });
    } catch (error) {
        console.error('Failed to search buses:', error);
    }
}

function bookBus(busId) {
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = '/login.html';
        return;
    }
    // Redirect to booking page or open booking modal
    alert(`Booking bus ${busId}`);
}

// Add event listener for search button
window.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.querySelector('.btn-primary');
    if (searchBtn) {
        searchBtn.addEventListener('click', searchBuses);
    }
});
