// Mock Course Data
const courses = [
    { id: 1, title: 'AIIMS Radiology Special', price: 799, oldPrice: 999, instructor: 'Dr. Smith' },
    { id: 2, title: 'CRE 2024 Test Series', price: 499, oldPrice: 699, instructor: 'Dr. Aryan' }
];

// View Controller
function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    
    // Update bottom nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
}

// Load Courses
function renderCourses() {
    const container = document.getElementById('popularCourses');
    container.innerHTML = courses.map(course => `
        <div class="glass-card">
            <div class="course-img"></div>
            <h4>${course.title}</h4>
            <p style="font-size: 12px; color: #94a3b8">By ${course.instructor}</p>
            <div style="margin-top: 10px;">
                <span class="price-tag">₹${course.price}</span>
                <span class="old-price">₹${course.oldPrice}</span>
            </div>
            <button class="btn-glass" onclick="buyCourse(${course.id})" style="width:100%; margin-top:10px; background: var(--primary)">Buy Now</button>
        </div>
    `).join('');
}

// Simple Quiz System
let currentScore = 0;
function startQuiz() {
    showView('quiz-view');
    // Quiz logic here...
}

document.addEventListener('DOMContentLoaded', () => {
    renderCourses();
});
