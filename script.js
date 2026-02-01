// ============= Data =============
const courses = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        partner: "Code Academy",
        category: "Web Development",
        type: "Professional Certificate",
        rating: 4.9,
        students: "2.5m",
        duration: "6 months",
        level: "Beginner",
        description: "Master HTML, CSS, JavaScript, React, Node.js and more. Build 15+ real-world projects.",
        skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "MongoDB"],
        price: "Free",
        image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg"
    },
    {
        id: 2,
        title: "Frontend Developer Professional",
        partner: "Meta",
        category: "Web Development",
        type: "Professional Certificate",
        rating: 4.8,
        students: "1.8m",
        duration: "4 months",
        level: "Intermediate",
        description: "Learn modern frontend development with React, responsive design, and best practices.",
        skills: ["React", "HTML/CSS", "JavaScript", "Responsive Design", "Git"],
        price: "Free",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
        id: 3,
        title: "Backend Development with Node.js",
        partner: "IBM",
        category: "Web Development",
        type: "Specialization",
        rating: 4.7,
        students: "950k",
        duration: "5 months",
        level: "Intermediate",
        description: "Build scalable backend applications with Node.js, Express, and databases.",
        skills: ["Node.js", "Express", "REST APIs", "MongoDB", "Authentication"],
        price: "Free",
        image: "https://images.ctfassets.net/aq13lwl6616q/7cS8gBoWulxkWNWEm0FspJ/c7eb42dd82e27279307f8b9fc9b136fa/nodejs_cover_photo_smaller_size.png?w=500&fm=webp"
    },
    {
        id: 4,
        title: "Database Design & SQL Mastery",
        partner: "Stanford University",
        category: "Data Science",
        type: "Course",
        rating: 4.9,
        students: "1.2m",
        duration: "3 months",
        level: "Beginner",
        description: "Master database design, SQL queries, and data management fundamentals.",
        skills: ["SQL", "PostgreSQL", "MySQL", "Database Design", "Data Modeling"],
        price: "Free",
        image: "https://m.universalclass.com/i/course/mysql/lessonmysql16405.jpg"
    },
    {
        id: 5,
        title: "Generative AI Fundamentals",
        partner: "Google",
        category: "AI/ML",
        type: "Professional Certificate",
        rating: 4.9,
        students: "850k",
        duration: "2 months",
        level: "Beginner",
        description: "Explore GPT, DALL-E, and other generative AI technologies with hands-on projects.",
        skills: ["GPT", "Prompt Engineering", "AI Ethics", "LLMs", "AI Tools"],
        price: "Free",
        image: "https://miro.medium.com/v2/1*2t13VnEy_QwRlWGqRXEJLQ.png"
    },
    {
        id: 6,
        title: "React - The Complete Guide",
        partner: "Udacity",
        category: "Web Development",
        type: "Specialization",
        rating: 4.8,
        students: "2.1m",
        duration: "4 months",
        level: "Intermediate",
        description: "Deep dive into React including Hooks, Context, Redux, and Next.js.",
        skills: ["React", "Redux", "Next.js", "TypeScript", "Testing"],
        price: "Free",
        image: "https://lh7-us.googleusercontent.com/D6BrXu23nOJepuMbM-ZSNza1nfl8qLh1PtaGzyYUebo6llBebhDTSKODso4N6JZsFMXuwxSRga2pIqidn6rPkjHJTNd7opp-5HYY87OOFXqiC0nGCcHHenuytpXoG5u4jHzD4MVPdfgW0QvUijKh5q8"
    },
    {
        id: 7,
        title: "Express.js Backend Mastery",
        partner: "Microsoft",
        category: "Web Development",
        type: "Course",
        rating: 4.7,
        students: "680k",
        duration: "2 months",
        level: "Intermediate",
        description: "Build robust APIs and web applications with Express.js framework.",
        skills: ["Express.js", "Middleware", "REST APIs", "Security", "Testing"],
        price: "Free",
        image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1724793145068/a8590484-80db-49ad-be4c-e8f7be51c795.png"
    },
    {
        id: 8,
        title: "Python for Data Science",
        partner: "University of Michigan",
        category: "Data Science",
        type: "Specialization",
        rating: 4.8,
        students: "3.2m",
        duration: "5 months",
        level: "Beginner",
        description: "Learn Python programming and data analysis with pandas, NumPy, and visualization.",
        skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Data Analysis"],
        price: "Free",
        image: "https://softwaretechnologyconsultants.com/wp-content/uploads/2022/07/python-data-yand.jpg"
    },
    {
        id: 9,
        title: "Machine Learning Specialization",
        partner: "Stanford University",
        category: "AI/ML",
        type: "Specialization",
        rating: 4.9,
        students: "4.8m",
        duration: "3 months",
        level: "Intermediate",
        description: "Master machine learning algorithms and build predictive models.",
        skills: ["ML Algorithms", "Python", "TensorFlow", "Deep Learning", "Neural Networks"],
        price: "Free",
        image: "https://f.hubspotusercontent40.net/hubfs/2488049/Machine%20Learning%20Cover%20Image.jpg"
    },
    {
        id: 10,
        title: "Full Stack Web Development",
        partner: "Coursera Project Network",
        category: "Web Development",
        type: "Professional Certificate",
        rating: 4.8,
        students: "1.5m",
        duration: "8 months",
        level: "Beginner",
        description: "Become a full-stack developer with MERN stack and deployment skills.",
        skills: ["MongoDB", "Express", "React", "Node.js", "DevOps"],
        price: "Free",
        image: "https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg"
    },
    {
        id: 11,
        title: "AWS Cloud Practitioner",
        partner: "Amazon Web Services",
        category: "Cloud Computing",
        type: "Professional Certificate",
        rating: 4.7,
        students: "920k",
        duration: "3 months",
        level: "Beginner",
        description: "Get started with AWS cloud services and prepare for certification.",
        skills: ["AWS", "Cloud Computing", "EC2", "S3", "Lambda"],
        price: "Free",
        image: "https://www.encodedots.com/blog/wp-content/uploads/2025/02/AWS-Cloud-Computing-1.png"
    },
    {
        id: 12,
        title: "Mobile App Development with React Native",
        partner: "Meta",
        category: "Mobile Development",
        type: "Specialization",
        rating: 4.6,
        students: "750k",
        duration: "4 months",
        level: "Intermediate",
        description: "Build cross-platform mobile apps for iOS and Android with React Native.",
        skills: ["React Native", "Mobile UI", "APIs", "Navigation", "Deployment"],
        price: "Free",
        image: "https://laximotechsolutions.com/wp-content/uploads/2023/08/mobile-app-development-pic-new.jpg"
    },
    {
        id: 13,
        title: "AI Product Management",
        partner: "Duke University",
        category: "Business",
        type: "Course",
        rating: 4.7,
        students: "380k",
        duration: "2 months",
        level: "Beginner",
        description: "Learn to manage AI products and lead AI transformation in organizations.",
        skills: ["Product Management", "AI Strategy", "Agile", "Leadership", "Data-Driven Decision"],
        price: "Free",
        image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d"
    },
    {
        id: 14,
        title: "UX/UI Design Specialization",
        partner: "California Institute of the Arts",
        category: "Design",
        type: "Specialization",
        rating: 4.8,
        students: "1.1m",
        duration: "5 months",
        level: "Beginner",
        description: "Master user experience and interface design with industry-standard tools.",
        skills: ["Figma", "User Research", "Prototyping", "Visual Design", "Usability Testing"],
        price: "Free",
        image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
    },
    {
        id: 15,
        title: "Deep Learning Specialization",
        partner: "deeplearning.ai",
        category: "AI/ML",
        type: "Specialization",
        rating: 4.9,
        students: "2.3m",
        duration: "4 months",
        level: "Advanced",
        description: "Master deep learning, neural networks, and cutting-edge AI technologies.",
        skills: ["Deep Learning", "CNNs", "RNNs", "TensorFlow", "PyTorch"],
        price: "Free",
        image: "https://www.gopichandrakesan.com/wp-content/uploads/2021/04/Deep-Learning.jpeg"
    }
];

const categories = ["All", "Web Development", "Data Science", "Cloud Computing", "Mobile Development", "AI/ML", "Design", "Business"];
// const partners = ["Google", "Microsoft", "Amazon", "Stanford", "MIT", "Harvard", "Yale", "Princeton"];
const partners = [
    { name: "Google", color: "#4285F4" },
    { name: "Microsoft", color: "#00A4EF" },
    { name: "Amazon", color: "#FF9900" },
    { name: "Meta", color: "#1877F2" },
    { name: "Apple", color: "#000000" },
    { name: "Stanford", color: "#9A2228" },
    { name: "MIT", color: "#A31F34" },
    { name: "Harvard", color: "#A41E34" },
    { name: "IBM", color: "#0F62FE" },
    { name: "Netflix", color: "#E50914" }
];

let currentUser = null;
let userCourses = {};
let wishlist = [];
let filteredCourses = [...courses];

// ============= Dark Mode =============
const darkModeToggle = document.getElementById('darkModeToggle');
const sunIcon = document.getElementById('sunIcon');
const moonIcon = document.getElementById('moonIcon');

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    updateDarkModeIcon();
    localStorage.setItem('darkMode', document.body.classList.contains('dark'));
});

function updateDarkModeIcon() {
    if (document.body.classList.contains('dark')) {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    } else {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }
}

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark');
    updateDarkModeIcon();
}

// ============= Navigation =============
const exploreBtn = document.getElementById('exploreBtn');
const categoryDropdown = document.getElementById('categoryDropdown');
const categoryGrid = document.getElementById('categoryGrid');

exploreBtn.addEventListener('click', (e) => {
    categoryDropdown.classList.toggle('hidden');
    e.stopPropagation();
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.explore-btn') && !e.target.closest('.category-dropdown')) {
        categoryDropdown.classList.add('hidden');
    }
});

function populateCategories() {
    categoryGrid.innerHTML = categories.map(cat => 
        `<button class="category-item" onclick="filterByCategory('${cat}')">${cat}</button>`
    ).join('');
}

// ============= Search =============
const searchInput = document.getElementById('searchInput');
const mobileSearchInput = document.getElementById('mobileSearchInput');
const searchSuggestions = document.getElementById('searchSuggestions');

[searchInput, mobileSearchInput].forEach(input => {
    input?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 0) {
            showSearchSuggestions(query);
        } else {
            searchSuggestions.classList.add('hidden');
        }
    });

    input?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(e.target.value);
        }
    });
});

function showSearchSuggestions(query) {
    const suggestions = courses.filter(c => 
        c.title.toLowerCase().includes(query) || 
        c.partner.toLowerCase().includes(query)
    ).slice(0, 5);

    const trendingTags = ["Web Development", "Data Science", "Cloud Computing"];

    let html = '';
    
    if (suggestions.length > 0) {
        html += '<div class="suggestions-section">';
        html += '<p class="suggestions-title">📚 Courses</p>';
        suggestions.forEach(course => {
            html += `<div class="suggestion-item" onclick="openCourseModal(${course.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                <div>
                    <p class="suggestion-title">${course.title}</p>
                    <p class="suggestion-partner">${course.partner}</p>
                </div>
            </div>`;
        });
        html += '</div>';
    }

    html += '<div class="suggestions-section">';
    html += '<p class="suggestions-title">🔥 Trending</p>';
    html += '<div class="trending-tags">';
    trendingTags.forEach(tag => {
        html += `<button class="trending-tag" onclick="filterByCategory('${tag}')">${tag}</button>`;
    });
    html += '</div></div>';

    searchSuggestions.innerHTML = html;
    searchSuggestions.classList.remove('hidden');
}

function performSearch(query) {
    filteredCourses = courses.filter(c => 
        c.title.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.partner.toLowerCase().includes(query)
    );
    displayCourses();
    searchSuggestions.classList.add('hidden');
}

// ============= Filtering =============
function filterByCategory(category) {
    if (category === 'All') {
        filteredCourses = [...courses];
    } else {
        filteredCourses = courses.filter(c => 
            c.category.includes(category) || 
            c.description.includes(category)
        );
    }
    
    updateCategoryButtons(category);
    displayCourses();
    categoryDropdown.classList.add('hidden');
}

function updateCategoryButtons(activeCategory) {
    const categoryButtons = document.getElementById('categoryButtons');
    categoryButtons.innerHTML = categories.map(cat => 
        `<button class="category-btn ${cat === activeCategory ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>`
    ).join('');
}

// ============= Courses Display =============
function displayCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    const noResults = document.getElementById('noResults');
    const coursesTitle = document.getElementById('coursesTitle');

    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');
    coursesTitle.textContent = `Showing ${filteredCourses.length} courses`;

    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card" onclick="openCourseModal(${course.id})">
            <button class="wishlist-btn ${wishlist.includes(course.id) ? 'active' : ''}" onclick="toggleWishlist(event, ${course.id})">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
            </div>
            <div class="course-content">
                <div class="course-partner">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="8" r="7"></circle>
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                    ${course.partner}
                </div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-type">${course.type}</p>
                <div class="course-stats">
                    <span class="stat-item rating">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        ${course.rating}
                    </span>
                    <span class="stat-item">${course.students.toLocaleString()} students</span>
                </div>
                <div class="course-skills">
                    ${course.skills.slice(0, 2).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ============= Wishlist =============
function toggleWishlist(event, courseId) {
    event.stopPropagation();
    const index = wishlist.indexOf(courseId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(courseId);
    }
    displayCourses();
    if (currentUser) updateDashboard();
    showToast('Wishlist updated');
}

// ============= Modals =============
const loginBtn = document.getElementById('loginBtn');
const joinBtn = document.getElementById('joinBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const mobileLoginBtn = document.getElementById('mobileLoginBtn');
const mobileJoinBtn = document.getElementById('mobileJoinBtn');
const heroJoinBtn = document.getElementById('heroJoinBtn');

[loginBtn, mobileLoginBtn].forEach(btn => btn?.addEventListener('click', openLoginModal));
[joinBtn, mobileJoinBtn, heroJoinBtn].forEach(btn => btn?.addEventListener('click', openRegisterModal));

function openLoginModal() {
    loginModal.classList.remove('hidden');
}

function closeLoginModal() {
    loginModal.classList.add('hidden');
}

function openRegisterModal() {
    registerModal.classList.remove('hidden');
}

function closeRegisterModal() {
    registerModal.classList.add('hidden');
}

function switchToLogin() {
    closeRegisterModal();
    openLoginModal();
}

function switchToRegister() {
    closeLoginModal();
    openRegisterModal();
}

loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const userId = loginForm.userId.value;
    currentUser = { userId, joinedDate: new Date() };
    userCourses = {};
    wishlist = [];
    closeLoginModal();
    updateNavigation();
    updateDashboard();
    showToast(`Welcome back, ${userId}!`);
});

registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const userId = registerForm.userId.value;
    currentUser = { userId, email: registerForm.email.value, joinedDate: new Date() };
    userCourses = {};
    wishlist = [];
    closeRegisterModal();
    updateNavigation();
    updateDashboard();
    showToast(`Welcome to LearnSphere, ${userId}!`);
    registerForm.reset();
});

// ============= Navigation Updates =============
function updateNavigation() {
    const myLearningBtn = document.getElementById('myLearningBtn');
    const mobileLearningBtn = document.getElementById('mobileLearningBtn');
    const userGreeting = document.getElementById('userGreeting');

    if (currentUser) {
        myLearningBtn?.classList.remove('hidden');
        mobileLearningBtn?.classList.remove('hidden');
        userGreeting?.classList.remove('hidden');
        userGreeting.textContent = `Hello, ${currentUser.userId}`;
    } else {
        myLearningBtn?.classList.add('hidden');
        mobileLearningBtn?.classList.add('hidden');
        userGreeting?.classList.add('hidden');
    }
}

// ============= Course Modal =============
function openCourseModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    document.getElementById('courseModalTitle').textContent = course.title;
    document.getElementById('courseModalImage').innerHTML = `<img src="${course.image}" alt="${course.title}">`;
    document.getElementById('courseModalPartner').textContent = course.partner;
    document.getElementById('courseModalRating').textContent = `${course.rating} (${course.students.toLocaleString()} reviews)`;
    document.getElementById('courseModalDuration').textContent = course.duration;
    document.getElementById('courseModalLevel').textContent = course.level;
    document.getElementById('courseModalDescription').textContent = course.description;
    document.getElementById('courseModalSkills').innerHTML = course.skills.map(skill => 
        `<div class="course-modal-skill">${skill}</div>`
    ).join('');
    document.getElementById('courseModalPrice').textContent = course.price;

    const enrollBtn = document.getElementById('enrollBtn');
    enrollBtn.textContent = userCourses[courseId] ? 'Already Enrolled' : 'Enroll Now';
    enrollBtn.disabled = userCourses[courseId];
    enrollBtn.onclick = () => enrollCourse(courseId);

    document.getElementById('courseModal').classList.remove('hidden');
}

function closeCourseModal() {
    document.getElementById('courseModal').classList.add('hidden');
}

function enrollCourse(courseId) {
    if (!currentUser) {
        closeCoursModal();
        openLoginModal();
        return;
    }

    if (!userCourses[courseId]) {
        userCourses[courseId] = { progress: 0, enrolled: new Date() };
        updateDashboard();
        showToast('Successfully enrolled in course!');
        document.getElementById('enrollBtn').textContent = 'Already Enrolled';
        document.getElementById('enrollBtn').disabled = true;
    }
}

// ============= Dashboard =============
const dashboard = document.getElementById('dashboard');
const mainContent = document.getElementById('mainContent');
const myLearningBtnNav = document.getElementById('myLearningBtn');
const mobileLearningBtn = document.getElementById('mobileLearningBtn');

[myLearningBtnNav, mobileLearningBtn].forEach(btn => {
    btn?.addEventListener('click', () => {
        showDashboard();
        document.getElementById('mobileMenu').classList.add('hidden');
    });
});

function showDashboard() {
    mainContent.classList.add('hidden');
    dashboard.classList.remove('hidden');
    updateDashboard();
}

function showHomePage() {
    mainContent.classList.remove('hidden');
    dashboard.classList.add('hidden');
    document.getElementById('mobileMenu').classList.add('hidden');
    categoryDropdown.classList.add('hidden');
}

function updateDashboard() {
    const dashboardUsername = document.getElementById('dashboardUsername');
    const enrolledCount = document.getElementById('enrolledCount');
    const avgProgress = document.getElementById('avgProgress');
    const wishlistCount = document.getElementById('wishlistCount');
    const completedCount = document.getElementById('completedCount');
    const enrolledSection = document.getElementById('enrolledSection');
    const wishlistSection = document.getElementById('wishlistSection');
    const emptyDashboard = document.getElementById('emptyDashboard');

    dashboardUsername.textContent = currentUser?.userId || 'User';
    
    const enrolledCourses = Object.keys(userCourses).map(id => ({
        ...courses.find(c => c.id === parseInt(id)),
        progress: userCourses[id].progress
    }));

    enrolledCount.textContent = enrolledCourses.length;
    
    const totalProgress = enrolledCourses.reduce((sum, c) => sum + (c.progress || 0), 0);
    avgProgress.textContent = enrolledCourses.length > 0 ? Math.round(totalProgress / enrolledCourses.length) + '%' : '0%';
    
    wishlistCount.textContent = wishlist.length;
    completedCount.textContent = enrolledCourses.filter(c => c.progress === 100).length;

    if (enrolledCourses.length > 0) {
        enrolledSection.classList.remove('hidden');
        const enrolledGrid = document.getElementById('enrolledCoursesGrid');
        enrolledGrid.innerHTML = enrolledCourses.map(course => `
            <div class="dashboard-course-card">
                <div class="dashboard-course-image">
                    <img src="${course.image}" alt="${course.title}">
                </div>
                <div class="dashboard-course-content">
                    <h3 class="dashboard-course-title">${course.title}</h3>
                    <p class="dashboard-course-partner">${course.partner}</p>
                    <div class="progress-container">
                        <div class="progress-header">
                            <span>Progress</span>
                            <span>${course.progress}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar" style="width: ${course.progress}%"></div>
                        </div>
                    </div>
                    <div class="dashboard-course-actions">
                        <button class="continue-btn" onclick="openCourseModal(${course.id})">
                            Continue
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </button>
                        <button class="progress-increment-btn" onclick="incrementProgress(${course.id})">+10%</button>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        enrolledSection.classList.add('hidden');
    }

    if (wishlist.length > 0) {
        wishlistSection.classList.remove('hidden');
        document.getElementById('wishlistTotal').textContent = wishlist.length;
        const wishlistGrid = document.getElementById('wishlistCoursesGrid');
        const wishlistCourses = wishlist.map(id => courses.find(c => c.id === id));
        wishlistGrid.innerHTML = wishlistCourses.map(course => `
            <div class="dashboard-course-card">
                <div class="dashboard-course-image">
                    <img src="${course.image}" alt="${course.title}">
                </div>
                <div class="dashboard-course-content">
                    <h3 class="dashboard-course-title">${course.title}</h3>
                    <p class="dashboard-course-partner">${course.partner}</p>
                    <div class="dashboard-course-actions">
                        <button class="continue-btn" onclick="enrollCourse(${course.id})">Enroll Now</button>
                        <button class="wishlist-remove-btn" onclick="toggleWishlist(event, ${course.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        wishlistSection.classList.add('hidden');
    }

    if (enrolledCourses.length === 0 && wishlist.length === 0) {
        emptyDashboard.classList.remove('hidden');
    } else {
        emptyDashboard.classList.add('hidden');
    }
}

function incrementProgress(courseId) {
    if (userCourses[courseId]) {
        userCourses[courseId].progress = Math.min(100, (userCourses[courseId].progress || 0) + 10);
        updateDashboard();
        showToast('Progress updated!');
    }
}

// ============= Toast Notifications =============
function showToast(message) {
    const toast = document.getElementById('successToast');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

// ============= Mobile Menu =============
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// ============= Business Modal Functions =============
function openBusinessModal() {
    const businessModal = document.getElementById('businessModal');
    if (businessModal) {
        businessModal.classList.remove('hidden');
    } else {
        // Create business modal if it doesn't exist
        createBusinessModal();
        document.getElementById('businessModal').classList.remove('hidden');
    }
    mobileMenu.classList.add('hidden');
}

function closeBusinessModal() {
    const businessModal = document.getElementById('businessModal');
    if (businessModal) {
        businessModal.classList.add('hidden');
    }
}

function createBusinessModal() {
    const modalHTML = `
    <div id="businessModal" class="modal hidden">
        <div class="modal-overlay" onclick="closeBusinessModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>LearnSphere for Business</h3>
                <button class="modal-close" onclick="closeBusinessModal()">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div class="business-modal-content">
                <div class="business-header">
                    <h2>Upskill your team with LearnSphere for Business</h2>
                    <p>Empower your organization with world-class learning solutions</p>
                </div>
                
                <div class="business-features">
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        <h4>Team Learning Paths</h4>
                        <p>Customized learning programs for your entire organization</p>
                    </div>
                    
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="20" x2="18" y2="10"></line>
                            <line x1="12" y1="20" x2="12" y2="4"></line>
                            <line x1="6" y1="20" x2="6" y2="14"></line>
                        </svg>
                        <h4>Advanced Analytics</h4>
                        <p>Track learning progress and impact on your business</p>
                    </div>
                    
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
                        </svg>
                        <h4>Premium Content</h4>
                        <p>Access to exclusive courses and certifications</p>
                    </div>
                    
                    <div class="feature-item">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                        <h4>24/7 Support</h4>
                        <p>Dedicated support team to assist your organization</p>
                    </div>
                </div>

                <div class="business-form">
                    <h3>Get started with LearnSphere for Business</h3>
                    <form id="businessForm" onsubmit="handleBusinessForm(event)">
                        <div class="form-group">
                            <label>Company Name</label>
                            <input type="text" name="companyName" required />
                        </div>
                        <div class="form-group">
                            <label>Your Email</label>
                            <input type="email" name="email" required />
                        </div>
                        <div class="form-group">
                            <label>Phone Number</label>
                            <input type="tel" name="phone" required />
                        </div>
                        <div class="form-group">
                            <label>Team Size</label>
                            <select name="teamSize" required>
                                <option value="">Select team size</option>
                                <option value="1-50">1-50 employees</option>
                                <option value="51-200">51-200 employees</option>
                                <option value="201-500">201-500 employees</option>
                                <option value="500+">500+ employees</option>
                            </select>
                        </div>
                        <button type="submit" class="form-submit">Request a Demo</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// ============= Navigation Actions =============
function scrollToSection(section) {
    mobileMenu.classList.add('hidden');
    categoryDropdown.classList.add('hidden');
    
    // You can implement actual scrolling to sections here
    console.log(`Scrolling to ${section} section`);
    
    // Example for future implementation:
    // const element = document.getElementById(section);
    // if (element) element.scrollIntoView({ behavior: 'smooth' });
}

function handleBusinessForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = {
        companyName: formData.get('companyName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        teamSize: formData.get('teamSize')
    };
    
    console.log('Business inquiry:', data);
    showToast('Thank you! Our team will contact you shortly.');
    closeBusinessModal();
    event.target.reset();
}

// ============= Partners Marquee =============
// function populatePartnersMarquee() {
//     const marquee = document.getElementById('partnersMarquee');
//     const partnersHTML = [...partners, ...partners].map(p => 
//         `<span class="partner-item">${p}</span>`
//     ).join('');
//     marquee.innerHTML = partnersHTML;
// }
function populatePartnersMarquee() {
    const marquee = document.getElementById('partnersMarquee');
    
    const partnersHTML = [...partners, ...partners].map(p => 
        `<span class="partner-item" style="color: ${p.color}; font-weight: 700;">${p.name}</span>`
    ).join('');
    
    marquee.innerHTML = partnersHTML;
}

// ============= Initialize =============
document.addEventListener('DOMContentLoaded', () => {
    populateCategories();
    updateCategoryButtons('All');
    displayCourses();
    populatePartnersMarquee();
    updateNavigation();
});