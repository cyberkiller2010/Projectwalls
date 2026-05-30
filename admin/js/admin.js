// Admin dashboard functions

checkAuth();

async function loadAdminDashboard() {
    try {
        const companies = await apiRequest('/companies');
        const users = await apiRequest('/users');
        
        document.getElementById('totalCompanies').textContent = companies.length;
        document.getElementById('totalUsers').textContent = users.length;
        
        // You would fetch more data for bookings and revenue
        document.getElementById('totalBookings').textContent = '0';
        document.getElementById('totalRevenue').textContent = '$0';
    } catch (error) {
        console.error('Failed to load dashboard:', error);
    }
}

window.addEventListener('DOMContentLoaded', loadAdminDashboard);
