const API_URL = 'http://localhost:5001/api';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    const courseList = document.getElementById('course-list');
    const authButton = document.getElementById('auth-button');
    const profileSection = document.getElementById('profile-section');

    // Check Authentication State
    checkAuthState();

    // Fetch Courses
    fetchCourses();

    function checkAuthState() {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));

        if (token && user) {
            // User is logged in
            if (authButton) {
                authButton.innerHTML = `
                    <div class="profile-preview">
                        <img src="${user.photoURL || 'https://ui-avatars.com/api/?name=' + user.displayName}" alt="Profile">
                        <span>${user.displayName}</span>
                    </div>
                `;
                authButton.onclick = logout;
            }
        } else {
            // User is logged out
            if (authButton) {
                authButton.textContent = 'Login';
                authButton.onclick = login;
            }
        }
    }

    async function login() {
        // For simplicity, we'll trigger a mock login or redirection to a login page
        // In a real app with Firebase, you'd use signInWithPopup here
        alert('Login functionality to be implemented with Firebase SDK');

        // Mock Login for demonstration
        /*
        const mockUser = {
            displayName: 'John Doe',
            email: 'john@example.com',
            photoURL: ''
        };
        localStorage.setItem('token', 'mock-token');
        localStorage.setItem('user', JSON.stringify(mockUser));
        checkAuthState();
        */
    }

    function logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
    }

    async function fetchCourses() {
        if (!courseList) return;

        try {
            const response = await fetch(`${API_URL}/courses`);
            if (!response.ok) throw new Error('Failed to fetch courses');

            const courses = await response.json();
            renderCourses(courses);
        } catch (error) {
            console.error('Error fetching courses:', error);
            courseList.innerHTML = '<p class="error">Failed to load courses. Please make sure the backend is running.</p>';
        }
    }

    function renderCourses(courses) {
        courseList.innerHTML = courses.map(course => `
            <div class="course-card glass-panel">
                <div class="course-header">
                    <h3>${course.title}</h3>
                    <span class="badge">${course.category || 'General'}</span>
                </div>
                <p>${course.description}</p>
                <div class="course-footer">
                    <button onclick="viewCourse('${course._id}')">View Course</button>
                    ${course.videoUrl ? '<span class="video-indicator">📹 Video Available</span>' : ''}
                </div>
            </div>
        `).join('');
    }

    // Expose functions globally if needed
    window.viewCourse = (id) => {
        console.log('View course:', id);
        // Navigate or show modal
    };
});
