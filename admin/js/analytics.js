// Admin analytics functions

checkAuth();

async function loadAnalytics() {
    try {
        // Load analytics data
        document.getElementById('monthlyBookings').textContent = '0';
        document.getElementById('monthlyRevenue').textContent = '$0';
        document.getElementById('avgOccupancy').textContent = '0%';
        document.getElementById('newUsers').textContent = '0';
    } catch (error) {
        console.error('Failed to load analytics:', error);
    }
}

window.addEventListener('DOMContentLoaded', loadAnalytics);
