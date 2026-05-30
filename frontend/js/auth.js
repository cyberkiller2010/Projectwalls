// Authentication related functions

const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;

        try {
            // Firebase authentication would happen here
            const response = await apiRequest('/auth/login', 'POST', { email, password });
            localStorage.setItem('authToken', response.token);
            localStorage.setItem('userId', response.uid);
            window.location.href = '/dashboard.html';
        } catch (error) {
            alert('Login failed: ' + error.message);
        }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = registerForm.querySelectorAll('input')[0].value;
        const email = registerForm.querySelectorAll('input')[1].value;
        const password = registerForm.querySelectorAll('input')[2].value;
        const confirmPassword = registerForm.querySelectorAll('input')[3].value;

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        try {
            const response = await apiRequest('/auth/register', 'POST', { name, email, password });
            alert('Registration successful! Please login.');
            window.location.href = '/login.html';
        } catch (error) {
            alert('Registration failed: ' + error.message);
        }
    });
}
