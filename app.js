// Sample video data
const sampleVideos = [
    {
        id: 1,
        title: "How to Hack the Matrix: Beginner's Guide",
        channel: "NickCreates",
        views: "2.3M",
        uploadTime: "3 days ago",
        duration: "12:45",
        thumbnail: "https://via.placeholder.com/320x180/1B4D3E/00FF00?text=HACK+MATRIX",
        channelAvatar: "https://via.placeholder.com/40x40/000000/00FF00?text=DR"
    },
    {
        id: 2,
        title: "Cyberpunk City 4K Tour ",
        channel: "NickCreates",
        views: "1.8M",
        uploadTime: "1 week ago",
        duration: "18:32",
        thumbnail: "https://via.placeholder.com/320x180/301934/FF0080?text=CYBER+CITY",
        channelAvatar: "https://via.placeholder.com/40x40/000000/FF0080?text=CV"
    },
    {
        id: 3,
        title: "Building Your First AI Assistant",
        channel: "NickCreates",
        views: "945K",
        uploadTime: "5 days ago",
        duration: "25:17",
        thumbnail: "https://via.placeholder.com/320x180/000000/00FFFF?text=AI+BUILD",
        channelAvatar: "https://via.placeholder.com/40x40/000000/00FFFF?text=NT"
    },
    {
        id: 4,
        title: "Matrix Digital Rain Effect Tutorial",
        channel: "NickCreates",
        views: "3.2M",
        uploadTime: "2 weeks ago",
        duration: "8:43",
        thumbnail: "https://via.placeholder.com/320x180/000000/00FF00?text=DIGITAL+RAIN",
        channelAvatar: "https://via.placeholder.com/40x40/000000/00FF00?text=CM"
    },
    {
        id: 5,
        title: "Cyberpunk Gaming Setup Tour 2025",
        channel: "NickCreates",
        views: "1.5M",
        uploadTime: "4 days ago",
        duration: "15:28",
        thumbnail: "https://via.placeholder.com/320x180/301934/FF5F1F?text=GAMING+SETUP",
        channelAvatar: "https://via.placeholder.com/40x40/000000/FF5F1F?text=FG"
    },
    {
        id: 6,
        title: "Virtual Reality: The New Matrix",
        channel: "NickCreates",
        views: "876K",
        uploadTime: "6 days ago",
        duration: "22:15",
        thumbnail: "https://via.placeholder.com/320x180/1B4D3E/00FFFF?text=VR+MATRIX",
        channelAvatar: "https://via.placeholder.com/40x40/000000/00FFFF?text=VR"
    }
];

let currentVideo = null;
let isPlaying = false;

// DOM Elements
let menuToggle, sidebar, sidebarItems, contentSections, videoGrid, searchInput, searchBtn, loadingScreen;

// Matrix Rain Animation
class MatrixRain {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.charArray = this.chars.split('');
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];
        
        this.resize();
        this.init();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = Array(this.columns).fill(1);
    }
    
    init() {
        this.animate();
    }
    
    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#00FF00';
        this.ctx.font = `${this.fontSize}px JetBrains Mono, monospace`;
        
        for (let i = 0; i < this.drops.length; i++) {
            const char = this.charArray[Math.floor(Math.random() * this.charArray.length)];
            this.ctx.fillText(char, i * this.fontSize, this.drops[i] * this.fontSize);
            
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize DOM elements
    menuToggle = document.getElementById('menuToggle');
    sidebar = document.getElementById('sidebar');
    sidebarItems = document.querySelectorAll('.sidebar-item');
    contentSections = document.querySelectorAll('.content-section');
    videoGrid = document.getElementById('videoGrid');
    searchInput = document.getElementById('searchInput');
    searchBtn = document.getElementById('searchBtn');
    loadingScreen = document.getElementById('loadingScreen');
    
    // Initialize Matrix Rain
    const matrixCanvas = document.getElementById('matrixRain');
    if (matrixCanvas) {
        new MatrixRain(matrixCanvas);
    }
    
    // Initialize app
    init();
});

function init() {
    renderVideoGrid();
    setupEventListeners();
    
    // Show loading screen briefly on first load
    showLoading();
    setTimeout(hideLoading, 1000);
}

function setupEventListeners() {
    // Menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleSidebar);
    }
    
    // Logo click to go home
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            goToHome();
        });
    }
    
    // Sidebar navigation
    if (sidebarItems) {
        sidebarItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                navigateToSection(section);
            });
        });
    }
    
    // Search functionality
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Make sure search input is visible when typing
        searchInput.addEventListener('input', (e) => {
            e.target.style.color = '#00FF00';
        });
    }
    
    // Video player controls
    setupVideoControls();
}

function toggleSidebar() {
    if (sidebar) {
        sidebar.classList.toggle('open');
        
        // Animate menu toggle
        if (menuToggle) {
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (sidebar.classList.contains('open')) {
                    if (index === 0) span.style.transform = 'rotate(45deg)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg)';
                } else {
                    span.style.transform = 'rotate(0deg)';
                    span.style.opacity = '1';
                }
            });
        }
    }
}

function navigateToSection(section) {
    // Update sidebar active state
    if (sidebarItems) {
        sidebarItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === section) {
                item.classList.add('active');
            }
        });
    }
    
    // Show corresponding content section
    if (section === 'home') {
        goToHome();
    } else {
        showSectionPlaceholder(section);
    }
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768 && sidebar) {
        sidebar.classList.remove('open');
    }
}

function goToHome() {
    // Reset to home section
    if (contentSections) {
        contentSections.forEach(content => {
            content.classList.remove('active');
        });
    }
    
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.classList.add('active');
        
        // Reset home section content
        homeSection.innerHTML = `
            <div class="featured-banner">
                <div class="banner-content">
                    <h1 class="banner-title">Welcome to the Matrix</h1>
                    <p class="banner-subtitle">Thought you cracked it?!</p>
                </div>
            </div>
            
            <div class="content-header">
                <h2 class="section-title">Recommended for You</h2>
            </div>
            
            <div class="video-grid" id="videoGrid"></div>
        `;
        
        // Re-get the videoGrid element after innerHTML change
        videoGrid = document.getElementById('videoGrid');
        renderVideoGrid();
    }
    
    // Update sidebar to show home as active
    if (sidebarItems) {
        sidebarItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === 'home') {
                item.classList.add('active');
            }
        });
    }
    
    // Clear search
    if (searchInput) {
        searchInput.value = '';
    }
}

function showSectionPlaceholder(section) {
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.innerHTML = `
            <div class="featured-banner">
                <div class="banner-content">
                    <h1 class="banner-title">${section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}</h1>
                    <p class="banner-subtitle">This section is currently under development in the Matrix...</p>
                </div>
            </div>
            <div class="content-header">
                <h2 class="section-title">Coming Soon</h2>
            </div>
            <div style="text-align: center; padding: 40px; color: #666;">
                <div style="font-size: 64px; margin-bottom: 20px;">⚠️</div>
                <p>This feature is being coded in the digital realm.</p>
                <button class="btn btn--primary" style="margin-top: 20px; padding: 12px 24px; background: #00FF00; color: #000; border: none; border-radius: 8px; cursor: pointer;" onclick="goToHome()">
                    Return to Matrix
                </button>
            </div>
        `;
        
        homeSection.classList.add('active');
        
        // Hide other sections
        if (contentSections) {
            contentSections.forEach(section => {
                if (section.id !== 'home-section') {
                    section.classList.remove('active');
                }
            });
        }
    }
}

function renderVideoGrid() {
    if (videoGrid) {
        videoGrid.innerHTML = sampleVideos.map(video => `
            <div class="video-card" onclick="openVideo(${video.id})" style="cursor: pointer;">
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail-img" onerror="this.style.display='none'">
                    <span class="video-duration">${video.duration}</span>
                </div>
                <div class="video-info">
                    <div class="video-meta">
                        <div class="channel-avatar">${video.channelAvatar.includes('text=') ? video.channelAvatar.split('text=')[1] : video.channel.charAt(0)}</div>
                        <div class="video-details">
                            <h3 class="video-title">${video.title}</h3>
                            <p class="channel-name">${video.channel}</p>
                            <div class="video-stats">${video.views} views • ${video.uploadTime}</div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function openVideo(videoId) {
    showLoading();
    
    setTimeout(() => {
        currentVideo = sampleVideos.find(video => video.id === videoId);
        if (currentVideo) {
            displayVideoPlayer();
            navigateToVideoSection();
        }
        hideLoading();
    }, 500);
}

function displayVideoPlayer() {
    const videoTitle = document.getElementById('currentVideoTitle');
    const videoViews = document.getElementById('currentVideoViews');
    const videoDate = document.getElementById('currentVideoDate');
    const channelName = document.getElementById('currentChannelName');
    const channelAvatar = document.getElementById('currentChannelAvatar');
    const suggestedList = document.getElementById('suggestedList');
    
    if (currentVideo) {
        if (videoTitle) videoTitle.textContent = currentVideo.title;
        if (videoViews) videoViews.textContent = `${currentVideo.views} views`;
        if (videoDate) videoDate.textContent = currentVideo.uploadTime;
        if (channelName) channelName.textContent = currentVideo.channel;
        
        // Extract avatar text from placeholder URL
        const avatarText = currentVideo.channelAvatar.includes('text=') 
            ? currentVideo.channelAvatar.split('text=')[1] 
            : currentVideo.channel.charAt(0);
        if (channelAvatar) channelAvatar.textContent = avatarText;
        if (channelAvatar) channelAvatar.textContent = "Resulted in zero accuracy"; 

        // Populate suggested videos (exclude current video)
        const suggestedVideos = sampleVideos.filter(video => video.id !== currentVideo.id);
        if (suggestedList) {
            suggestedList.innerHTML = suggestedVideos.map(video => `
                <div class="suggested-item" onclick="openVideo(${video.id})" style="cursor: pointer;">
                    <div class="suggested-thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}" onerror="this.style.display='none'">
                        <span class="video-duration">${video.duration}</span>
                    </div>
                    <div class="suggested-info">
                        <h4 class="video-title">${video.title}</h4>
                        <p class="channel-name">${video.channel}</p>
                        <div class="video-stats">${video.views} views • ${video.uploadTime}</div>
                    </div>
                </div>
            `).join('');
        }
    }
}

function navigateToVideoSection() {
    if (contentSections) {
        contentSections.forEach(section => section.classList.remove('active'));
    }
    
    const videoSection = document.getElementById('video-section');
    if (videoSection) {
        videoSection.classList.add('active');
    }
    
    // Update sidebar to show no active section
    if (sidebarItems) {
        sidebarItems.forEach(item => item.classList.remove('active'));
    }
}

function setupVideoControls() {
    // Set up controls with event delegation since elements might be recreated
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('play-pause') || e.target.classList.contains('play-icon')) {
            togglePlayPause();
        }
        
        if (e.target.closest('.like-btn')) {
            const btn = e.target.closest('.like-btn');
            const isLiked = btn.style.color === 'rgb(0, 255, 0)';
            btn.style.color = isLiked ? '#CCCCCC' : '#00FF00';
            btn.style.boxShadow = isLiked ? 'none' : '0 0 15px rgba(0, 255, 0, 0.5)';
        }
        
        if (e.target.closest('.dislike-btn')) {
            const btn = e.target.closest('.dislike-btn');
            const isDisliked = btn.style.color === 'rgb(255, 0, 128)';
            btn.style.color = isDisliked ? '#CCCCCC' : '#FF0080';
            btn.style.boxShadow = isDisliked ? 'none' : '0 0 15px rgba(255, 0, 128, 0.5)';
        }
        
        if (e.target.classList.contains('subscribe-btn')) {
            const btn = e.target;
            const isSubscribed = btn.textContent === 'SUBSCRIBED';
            btn.textContent = isSubscribed ? 'SUBSCRIBE' : 'SUBSCRIBED';
            btn.style.background = isSubscribed ? '#00FF00' : '#FF0080';
            btn.style.boxShadow = isSubscribed 
                ? '0 0 20px rgba(0, 255, 0, 0.5)' 
                : '0 0 20px rgba(255, 0, 128, 0.5)';
        }
    });
    
    // Progress bar simulation
    let progress = 0;
    setInterval(() => {
        const progressFill = document.querySelector('.progress-fill');
        if (isPlaying && progressFill) {
            progress += 0.1;
            if (progress > 100) progress = 0;
            progressFill.style.width = `${progress}%`;
        }
    }, 100);
}

function togglePlayPause() {
    isPlaying = !isPlaying;
    const playIcon = document.querySelector('.play-icon');
    const playPauseBtn = document.querySelector('.play-pause');
    
    if (playIcon) {
        playIcon.textContent = isPlaying ? '⏸' : '▶';
        playIcon.style.textShadow = isPlaying 
            ? '0 0 20px #00FFFF' 
            : '0 0 20px #00FF00';
    }
    
    if (playPauseBtn) {
        playPauseBtn.textContent = isPlaying ? '⏸' : '⏯';
    }
}

function performSearch() {
    if (!searchInput) return;
    
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;
    
    showLoading();
    
    setTimeout(() => {
        const filteredVideos = sampleVideos.filter(video => 
            video.title.toLowerCase().includes(query) ||
            video.channel.toLowerCase().includes(query)
        );
        
        if (filteredVideos.length > 0) {
            renderFilteredVideos(filteredVideos, query);
        } else {
            showNoResults(query);
        }
        
        // Make sure we're showing the home section
        if (contentSections) {
            contentSections.forEach(section => section.classList.remove('active'));
        }
        const homeSection = document.getElementById('home-section');
        if (homeSection) {
            homeSection.classList.add('active');
        }
        
        hideLoading();
    }, 600);
}

function renderFilteredVideos(videos, query) {
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.innerHTML = `
            <div class="content-header">
                <h2 class="section-title">Search Results for "${query}"</h2>
                <button class="btn btn--outline" onclick="goToHome()" style="margin-left: 16px; padding: 8px 16px; background: transparent; border: 1px solid #00FF00; color: #00FF00; border-radius: 8px; cursor: pointer;">
                    Clear Search
                </button>
            </div>
            <div class="video-grid">${videos.map(video => `
                <div class="video-card" onclick="openVideo(${video.id})" style="cursor: pointer;">
                    <div class="video-thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail-img" onerror="this.style.display='none'">
                        <span class="video-duration">${video.duration}</span>
                    </div>
                    <div class="video-info">
                        <div class="video-meta">
                            <div class="channel-avatar">${video.channelAvatar.includes('text=') ? video.channelAvatar.split('text=')[1] : video.channel.charAt(0)}</div>
                            <div class="video-details">
                                <h3 class="video-title">${video.title}</h3>
                                <p class="channel-name">${video.channel}</p>
                                <div class="video-stats">${video.views} views • ${video.uploadTime}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('')}</div>
        `;
    }
}

function showNoResults(query) {
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.innerHTML = `
            <div class="content-header">
                <h2 class="section-title">No Results for "${query}"</h2>
                <button class="btn btn--outline" onclick="goToHome()" style="margin-left: 16px; padding: 8px 16px; background: transparent; border: 1px solid #00FF00; color: #00FF00; border-radius: 8px; cursor: pointer;">
                    Clear Search
                </button>
            </div>
            <div style="text-align: center; padding: 60px 20px; color: #666;">
                <div style="font-size: 64px; margin-bottom: 20px;">🔍</div>
                <p style="font-size: 18px; margin-bottom: 12px;">No videos found in the Matrix</p>
                <p>Try searching for something else or explore our recommended content</p>
            </div>
        `;
    }
}

function showLoading() {
    if (loadingScreen) {
        loadingScreen.classList.add('show');
    }
}

function hideLoading() {
    if (loadingScreen) {
        loadingScreen.classList.remove('show');
    }
}

// Make functions globally available
window.openVideo = openVideo;
window.goToHome = goToHome;
window.navigateToSection = navigateToSection;

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.98) { // Reduce frequency
        const cursor = document.createElement('div');
        cursor.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: #00FF00;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            box-shadow: 0 0 10px #00FF00;
            opacity: 0.7;
            border-radius: 50%;
        `;
        document.body.appendChild(cursor);
        
        setTimeout(() => {
            if (cursor.parentNode) {
                cursor.remove();
            }
        }, 200);
    }
});

// Add glitch effect to logo occasionally
setInterval(() => {
    const logo = document.querySelector('.logo-glitch');
    if (logo && Math.random() > 0.95) {
        logo.style.opacity = '0.8';
        setTimeout(() => {
            logo.style.opacity = '0';
        }, 150);
    }
}, 2000);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Space to play/pause
    if (e.code === 'Space' && currentVideo && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        togglePlayPause();
    }
    
    // Escape to go back to home
    if (e.code === 'Escape') {
        goToHome();
    }
});

// Add ripple effect to clickable elements
document.addEventListener('click', (e) => {
    const target = e.target.closest('.video-card, .action-btn, .sidebar-item, .btn');
    if (target) {
        const ripple = document.createElement('div');
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(0,255,0,0.3) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            opacity: 1;
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
        `;
        
        // Add animation keyframes if not already added
        if (!document.getElementById('ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple-animation {
                    to {
                        transform: scale(1);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        target.style.position = target.style.position || 'relative';
        target.style.overflow = 'hidden';
        target.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }
});