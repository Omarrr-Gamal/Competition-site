// Common JavaScript for EduComp

// Dark mode toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-bs-theme', savedTheme);
}

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', (e) => {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${message}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Create toast container if it doesn't exist
function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
}

// Confirm action modal
function confirmAction(message, callback) {
    const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
    document.getElementById('confirmMessage').textContent = message;
    document.getElementById('confirmBtn').onclick = () => {
        callback();
        modal.hide();
    };
    modal.show();
}

// File upload preview
function handleFileUpload(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (input && preview) {
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    if (file.type.startsWith('image/')) {
                        preview.innerHTML = `<img src="${e.target.result}" class="img-fluid" alt="Preview">`;
                    } else {
                        preview.innerHTML = `<p>File selected: ${file.name}</p>`;
                    }
                };
                reader.readAsDataURL(file);
            } else {
                preview.innerHTML = '<p>No file selected</p>';
            }
        });
    }
}

// Initialize tooltips
document.addEventListener('DOMContentLoaded', () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map((tooltipTriggerEl) => {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Simulate loading state
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<div class="loading"></div> Loading...';
    }
}

// Hide loading state
function hideLoading(elementId, content) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = content;
    }
}

// Chart.js integration (if Chart.js is loaded)
function createChart(canvasId, type, data, options = {}) {
    const ctx = document.getElementById(canvasId);
    if (ctx && window.Chart) {
        new Chart(ctx, {
            type: type,
            data: data,
            options: options
        });
    }
}

// Mock data for demonstration
const mockTeams = [
    { id: 1, name: 'Tech Innovators', school: 'High School A', members: 4, status: 'approved' },
    { id: 2, name: 'Code Masters', school: 'High School B', members: 3, status: 'pending' },
    { id: 3, name: 'Future Engineers', school: 'High School C', members: 5, status: 'approved' }
];

const mockProjects = [
    { id: 1, teamId: 1, title: 'AI-Powered Learning Assistant', category: 'Technology', status: 'submitted', score: 85 },
    { id: 2, teamId: 2, title: 'Sustainable Energy Solution', category: 'Science', status: 'in-progress', score: null },
    { id: 3, teamId: 3, title: 'Community Health App', category: 'Social Impact', status: 'reviewed', score: 92 }
];

const mockJudges = [
    { id: 1, name: 'Dr. Sarah Johnson', email: 'sarah@example.com', assignedProjects: 5 },
    { id: 2, name: 'Prof. Michael Chen', email: 'michael@example.com', assignedProjects: 3 },
    { id: 3, name: 'Ms. Emily Davis', email: 'emily@example.com', assignedProjects: 4 }
];

const mockRankings = [
    { rank: 1, team: 'Future Engineers', score: 92, category: 'Social Impact' },
    { rank: 2, team: 'Tech Innovators', score: 85, category: 'Technology' },
    { rank: 3, team: 'Code Masters', score: 78, category: 'Science' },
    { rank: 4, team: 'Innovate Now', score: 75, category: 'Technology' },
    { rank: 5, team: 'Green Solutions', score: 72, category: 'Science' }
];

// Export functions for use in other scripts
window.EduComp = {
    validateForm,
    showToast,
    confirmAction,
    handleFileUpload,
    showLoading,
    hideLoading,
    createChart,
    mockTeams,
    mockProjects,
    mockJudges,
    mockRankings
};
