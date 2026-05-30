// Admin companies management

checkAuth();

async function loadCompanies() {
    try {
        const companies = await apiRequest('/companies');
        const companiesList = document.getElementById('companiesList');
        companiesList.innerHTML = '';
        
        companies.forEach(company => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${company.name}</td>
                <td>${company.email}</td>
                <td>${company.phone || 'N/A'}</td>
                <td><span style="background: green; color: white; padding: 0.25rem 0.5rem; border-radius: 4px;">${company.status || 'Active'}</span></td>
                <td>
                    <button class="btn" onclick="editCompany('${company.id}')" style="padding: 0.5rem; margin-right: 0.5rem;">Edit</button>
                    <button class="btn" onclick="deleteCompany('${company.id}')" style="padding: 0.5rem; background: #e74c3c; color: white;">Delete</button>
                </td>
            `;
            companiesList.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load companies:', error);
    }
}

function openAddCompanyForm() {
    alert('Add company form would open here');
}

function editCompany(companyId) {
    alert(`Editing company ${companyId}`);
}

function deleteCompany(companyId) {
    if (confirm('Are you sure you want to delete this company?')) {
        alert(`Deleting company ${companyId}`);
    }
}

window.addEventListener('DOMContentLoaded', loadCompanies);
