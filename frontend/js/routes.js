// Routes management

async function loadRoutes() {
    try {
        const routes = await apiRequest('/routes');
        
        const routesList = document.getElementById('routesList');
        routesList.innerHTML = '';
        
        routes.forEach(route => {
            const routeCard = document.createElement('div');
            routeCard.className = 'card';
            routeCard.innerHTML = `
                <h3>${route.name}</h3>
                <p>From: ${route.from}</p>
                <p>To: ${route.to}</p>
                <p>Distance: ${route.distance} km</p>
                <p>Duration: ${route.duration} hours</p>
                <p>Stops: ${route.stops?.length || 0}</p>
            `;
            routesList.appendChild(routeCard);
        });
    } catch (error) {
        console.error('Failed to load routes:', error);
    }
}

window.addEventListener('DOMContentLoaded', loadRoutes);
