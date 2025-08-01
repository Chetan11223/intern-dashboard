// Global variables
let currentUser = null;
let leaderboardData = [];
let rewardsData = [];

// DOM elements
const loginSection = document.getElementById('loginSection');
const signupSection = document.getElementById('signupSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showSignupLink = document.getElementById('showSignup');
const showLoginLink = document.getElementById('showLogin');
const logoutBtn = document.getElementById('logoutBtn');

// API base URL
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    checkAuthStatus();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Login form submission
    loginForm.addEventListener('submit', handleLogin);
    
    // Signup form submission
    signupForm.addEventListener('submit', handleSignup);
    
    // Navigation between login and signup
    showSignupLink.addEventListener('click', showSignup);
    showLoginLink.addEventListener('click', showLogin);
    
    // Logout
    logoutBtn.addEventListener('click', handleLogout);
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Leaderboard filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilterChange);
    });
}

// Check if user is already logged in
function checkAuthStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
        loadDashboardData();
    }
}

// Handle login form submission
async function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    try {
        // Simulate API call - in real app, this would be a POST request
        const response = await fetch(`${API_BASE_URL}/intern`);
        const userData = await response.json();
        
        // For demo purposes, accept any email/password combination
        currentUser = {
            ...userData,
            email: email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        loadDashboardData();
        showNotification('Login successful!', 'success');
        
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

// Handle signup form submission
async function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(signupForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simple validation
    if (!name || !email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    try {
        // Simulate user creation - in real app, this would be a POST request
        const referralCode = generateReferralCode(name);
        
        currentUser = {
            name: name,
            email: email,
            referralCode: referralCode,
            donationsRaised: 0,
            joinDate: new Date().toISOString().split('T')[0]
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showDashboard();
        loadDashboardData();
        showNotification('Account created successfully!', 'success');
        
    } catch (error) {
        console.error('Signup error:', error);
        showNotification('Signup failed. Please try again.', 'error');
    }
}

// Generate referral code from name
function generateReferralCode(name) {
    const cleanName = name.toLowerCase().replace(/\s+/g, '');
    const year = new Date().getFullYear();
    return `${cleanName}${year}`;
}

// Show signup form
function showSignup(e) {
    e.preventDefault();
    loginSection.style.display = 'none';
    signupSection.style.display = 'flex';
}

// Show login form
function showLogin(e) {
    e.preventDefault();
    signupSection.style.display = 'none';
    loginSection.style.display = 'flex';
}

// Show dashboard
function showDashboard() {
    loginSection.style.display = 'none';
    signupSection.style.display = 'none';
    dashboardSection.style.display = 'block';
}

// Handle logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    dashboardSection.style.display = 'none';
    loginSection.style.display = 'flex';
    showNotification('Logged out successfully', 'success');
}

// Load dashboard data from API
async function loadDashboardData() {
    try {
        // Load intern data
        const internResponse = await fetch(`${API_BASE_URL}/intern`);
        const internData = await internResponse.json();
        
        // Load leaderboard data
        const leaderboardResponse = await fetch(`${API_BASE_URL}/leaderboard`);
        leaderboardData = await leaderboardResponse.json();
        
        // Load rewards data
        const rewardsResponse = await fetch(`${API_BASE_URL}/rewards`);
        rewardsData = await rewardsResponse.json();
        
        // Update UI with data
        updateDashboardUI(internData);
        updateLeaderboardUI();
        updateRewardsUI();
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showNotification('Failed to load dashboard data', 'error');
    }
}

// Update dashboard UI with user data
function updateDashboardUI(userData) {
    // Update user name
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('welcomeName').textContent = userData.name;
    
    // Update stats
    document.getElementById('donationsAmount').textContent = `$${userData.donationsRaised.toLocaleString()}`;
    document.getElementById('referralCode').textContent = userData.referralCode;
    
    // Calculate additional stats
    const userRank = leaderboardData.findIndex(user => user.name === userData.name) + 1;
    const unlockedRewards = rewardsData.filter(reward => reward.unlocked).length;
    const referralCount = Math.floor(userData.donationsRaised / 250); // Dummy calculation
    
    document.getElementById('rankPosition').textContent = `${userRank}${getOrdinalSuffix(userRank)}`;
    document.getElementById('rewardsCount').textContent = unlockedRewards;
    document.getElementById('referralCount').textContent = referralCount;
}

// Update leaderboard UI
function updateLeaderboardUI() {
    const leaderboardList = document.getElementById('leaderboardList');
    leaderboardList.innerHTML = '';
    
    leaderboardData.forEach((user, index) => {
        const rank = index + 1;
        const rankClass = rank === 1 ? 'gold' : rank === 2 ? 'silver' : rank === 3 ? 'bronze' : 'other';
        
        const leaderboardItem = document.createElement('div');
        leaderboardItem.className = 'leaderboard-item';
        leaderboardItem.innerHTML = `
            <div class="rank ${rankClass}">${rank}</div>
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-referral">${user.referralCode}</div>
            </div>
            <div class="donations">$${user.donations.toLocaleString()}</div>
        `;
        
        leaderboardList.appendChild(leaderboardItem);
    });
}

// Update rewards UI
function updateRewardsUI() {
    const rewardsGrid = document.getElementById('rewardsGrid');
    rewardsGrid.innerHTML = '';
    
    rewardsData.forEach(reward => {
        const rewardCard = document.createElement('div');
        rewardCard.className = `reward-card ${reward.unlocked ? 'unlocked' : 'locked'}`;
        rewardCard.innerHTML = `
            <div class="reward-status ${reward.unlocked ? 'unlocked' : 'locked'}">
                <i class="fas fa-${reward.unlocked ? 'check' : 'lock'}"></i>
            </div>
            <div class="reward-icon">${reward.icon}</div>
            <div class="reward-name">${reward.name}</div>
            <div class="reward-description">${reward.description}</div>
        `;
        
        rewardsGrid.appendChild(rewardCard);
    });
}

// Handle navigation between dashboard sections
function handleNavigation(e) {
    e.preventDefault();
    
    const targetPage = e.currentTarget.getAttribute('data-page');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
    
    // Hide all content sections
    document.querySelectorAll('.dashboard-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show target content
    document.getElementById(`${targetPage}Content`).style.display = 'block';
}

// Handle leaderboard filter changes
function handleFilterChange(e) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // In a real app, you would filter the data based on the selected time period
    // For now, we'll just show a notification
    const filter = e.target.textContent;
    showNotification(`Filtered by: ${filter}`, 'info');
}

// Copy referral code to clipboard
function copyReferralCode() {
    const referralCode = document.getElementById('referralCode').textContent;
    
    navigator.clipboard.writeText(referralCode).then(() => {
        showNotification('Referral code copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = referralCode;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Referral code copied to clipboard!', 'success');
    });
}

// Get ordinal suffix for numbers
function getOrdinalSuffix(num) {
    const j = num % 10;
    const k = num % 100;
    if (j == 1 && k != 11) {
        return "st";
    }
    if (j == 2 && k != 12) {
        return "nd";
    }
    if (j == 3 && k != 13) {
        return "rd";
    }
    return "th";
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#38a169' : type === 'error' ? '#e53e3e' : '#667eea'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 8px;
            flex: 1;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 4px;
            border-radius: 4px;
            transition: background 0.2s;
        }
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            showNotification(`${action} feature coming soon!`, 'info');
        });
    });
    
    // Add loading states for API calls
    window.addEventListener('beforeunload', function() {
        // Save any unsaved data
        if (currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
    });
});

// Export functions for global access
window.copyReferralCode = copyReferralCode; 