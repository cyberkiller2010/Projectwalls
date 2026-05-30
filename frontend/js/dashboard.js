// Dashboard functionality

checkAuth();

async function loadDashboard() {
    try {
        const userId = localStorage.getItem('userId');
        const bookings = await apiRequest(`/bookings/user/${userId}`);
        
        // Count active bookings
        const activeBookings = bookings.filter(b => b.status === 'active').length;
        const upcomingTrips = bookings.filter(b => new Date(b.departureDate) > new Date()).length;
        
        document.getElementById('activeBookings').textContent = activeBookings;
        document.getElementById('upcomingTrips').textContent = upcomingTrips;
    } catch (error) {
        console.error('Failed to load dashboard:', error);
    }
}

window.addEventListener('DOMContentLoaded', loadDashboard);
