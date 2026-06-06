// Genesis Chronicle - Main JavaScript

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Height of fixed navbar
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Throttle Function for Performance
function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall < delay) return;
        lastCall = now;
        return func.apply(this, args);
    };
}

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('[data-scroll-animate]');
    animateElements.forEach(el => observer.observe(el));
});

// Button Ripple Effect
document.querySelectorAll('.btn-ripple').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple-effect');

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Unified Scroll Handler (合併所有 scroll 邏輯)
const nav = document.querySelector('nav');
const parallaxElements = document.querySelectorAll('[data-animate^="float"]'); // 只查詢一次
const backToTopBtn = document.getElementById('backToTop');

const handleScroll = throttle(() => {
    const scrollY = window.pageYOffset;

    // 1. Navbar Shadow
    if (scrollY <= 0) {
        nav.classList.remove('shadow-lg');
    } else {
        nav.classList.add('shadow-lg');
    }

    // 2. Back to Top Button
    if (scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }

    // 3. Parallax Effect
    parallaxElements.forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrollY * speed * 0.05}px)`;
    });
}, 16); // ~60fps

window.addEventListener('scroll', handleScroll, { passive: true });

// Loading State Management
window.addEventListener('load', () => {
    document.body.classList.remove('loading');
});

// Handle External Links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute('rel', 'noopener noreferrer');
});

// Prevent Flash of Unstyled Content
document.documentElement.style.visibility = 'visible';

// Lightbox Functionality with Accessibility Support
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-image');
const lightboxClose = lightbox.querySelector('.lightbox-close');
let lastFocusedElement = null;

// Open lightbox
function openLightbox(img) {
    // 記住觸發元素以便稍後恢復焦點
    lastFocusedElement = document.activeElement;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // 設置焦點到關閉按鈕
    setTimeout(() => lightboxClose.focus(), 100);

    // 啟用焦點陷阱
    lightbox.addEventListener('keydown', trapFocus);
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';

    // 移除焦點陷阱
    lightbox.removeEventListener('keydown', trapFocus);

    // 恢復焦點到觸發元素
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }

    // Clear image after animation
    setTimeout(() => {
        lightboxImg.src = '';
        lightboxImg.alt = '';
    }, 300);
}

// Trap focus inside lightbox (無障礙性)
function trapFocus(e) {
    if (e.key !== 'Tab') return;

    const focusableElements = lightbox.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
    }
}

// Bind zoomable images
document.addEventListener('DOMContentLoaded', () => {
    const zoomableImages = document.querySelectorAll('.image-zoomable');
    zoomableImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.preventDefault();
            openLightbox(this);
        });
    });
});

// Close on button click
lightboxClose.addEventListener('click', closeLightbox);

// Close on background click
lightbox.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Close on ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

// GitHub Release Auto-Fetch with Cache and Rate Limit Handling
async function fetchLatestRelease() {
    const GITHUB_REPO = 'tznthou/Otherworldly-Creation';
    const API_URL = `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`;
    const CACHE_KEY = 'github_release_data';
    const CACHE_DURATION = 15 * 60 * 1000; // 15 分鐘快取

    // 檢查 localStorage 快取
    try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const { data, timestamp } = JSON.parse(cached);
            const age = Date.now() - timestamp;

            if (age < CACHE_DURATION) {
                console.log('✓ 使用快取的 GitHub Release 資訊 (剩餘:', Math.round((CACHE_DURATION - age) / 1000), '秒)');
                updateDownloadUI(data);
                return;
            }
        }
    } catch (e) {
        console.warn('快取讀取失敗:', e.message);
    }

    // 發送 API 請求
    try {
        const response = await fetch(API_URL, {
            headers: {
                'Accept': 'application/vnd.github.v3+json'
            }
        });

        // 處理 Rate Limit
        if (response.status === 403) {
            const rateLimitRemaining = response.headers.get('X-RateLimit-Remaining');
            const rateLimitReset = response.headers.get('X-RateLimit-Reset');

            if (rateLimitRemaining === '0') {
                const resetDate = new Date(rateLimitReset * 1000);
                console.warn('⚠ GitHub API Rate Limit 已達上限');
                console.warn('重置時間:', resetDate.toLocaleTimeString('zh-TW'));
                return;
            }
        }

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();

        // 儲存到 localStorage 快取
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                data: data,
                timestamp: Date.now()
            }));
        } catch (e) {
            console.warn('快取儲存失敗:', e.message);
        }

        updateDownloadUI(data);
        console.log('✓ GitHub Release 資訊載入成功:', data.tag_name);

    } catch (error) {
        console.warn('⚠ 無法載入 GitHub Release 資訊:', error.message);
        console.warn('使用預設下載連結');
    }
}

// 更新下載按鈕 UI（分離邏輯）
function updateDownloadUI(data) {
    // 更新版本號
    const versionElement = document.getElementById('version-number');
    if (versionElement && data.tag_name) {
        versionElement.textContent = data.tag_name.replace('v', '');
    }

    // 尋找不同平台的下載連結
    const assets = data.assets || [];

    // macOS 版本
    const macAsset = assets.find(asset =>
        asset.name.toLowerCase().includes('mac') ||
        asset.name.toLowerCase().includes('darwin') ||
        asset.name.endsWith('.dmg') ||
        asset.name.endsWith('.pkg')
    );

    // Windows 版本
    const winAsset = assets.find(asset =>
        asset.name.toLowerCase().includes('win') ||
        asset.name.endsWith('.exe') ||
        asset.name.endsWith('.msi')
    );

    // Linux 版本
    const linuxAsset = assets.find(asset =>
        asset.name.toLowerCase().includes('linux') ||
        asset.name.endsWith('.AppImage') ||
        asset.name.endsWith('.deb') ||
        asset.name.endsWith('.rpm')
    );

    // 更新下載按鈕連結
    const primaryBtn = document.getElementById('download-primary');
    const macBtn = document.getElementById('download-mac');
    const winBtn = document.getElementById('download-windows');
    const linuxBtn = document.getElementById('download-linux');

    // 根據偵測到的系統更新主要按鈕
    const detectedOS = detectOS();
    if (primaryBtn) {
        if (detectedOS === 'mac' && macAsset) {
            primaryBtn.href = macAsset.browser_download_url;
        } else if (detectedOS === 'windows' && winAsset) {
            primaryBtn.href = winAsset.browser_download_url;
        } else if (detectedOS === 'linux' && linuxAsset) {
            primaryBtn.href = linuxAsset.browser_download_url;
        }
    }

    if (macBtn && macAsset) {
        macBtn.href = macAsset.browser_download_url;
    }

    if (winBtn && winAsset) {
        winBtn.href = winAsset.browser_download_url;
    }

    if (linuxBtn && linuxAsset) {
        linuxBtn.href = linuxAsset.browser_download_url;
    }

    // 計算檔案大小
    if (assets.length > 0) {
        const maxSize = Math.max(...assets.map(a => a.size));
        const sizeMB = (maxSize / (1024 * 1024)).toFixed(0);
        const sizeElement = document.getElementById('download-size');
        if (sizeElement) {
            sizeElement.textContent = sizeMB;
        }
    }
}

// Detect User's Operating System (Improved)
function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    const platform = navigator.platform?.toLowerCase() || '';

    // 排除移動裝置
    if (/iphone|ipad|ipod|android|mobile/.test(ua)) {
        console.log('✓ 偵測到移動裝置，預設使用 Windows');
        return 'windows'; // 移動裝置預設顯示 Windows（市佔率最高）
    }

    // 優先使用新 API (Chrome 90+, Edge 90+)
    if (navigator.userAgentData?.platform) {
        const uaPlatform = navigator.userAgentData.platform.toLowerCase();
        if (uaPlatform.includes('mac')) return 'mac';
        if (uaPlatform.includes('win')) return 'windows';
        if (uaPlatform.includes('linux')) return 'linux';
    }

    // Fallback 到傳統方法
    if (/mac|macintosh/.test(ua) && !/iphone|ipad/.test(ua)) {
        return 'mac';
    }
    if (/win/.test(ua)) {
        return 'windows';
    }
    if (/linux/.test(ua) && !/android/.test(ua)) {
        return 'linux';
    }

    // 預設 Windows（市佔率最高）
    return 'windows';
}

// Set Primary Download Button Based on OS
function setPrimaryDownloadButton() {
    const os = detectOS();
    const primaryBtn = document.getElementById('download-primary');
    const primaryIcon = document.getElementById('primary-icon');
    const primaryText = document.getElementById('primary-text');

    // Platform configurations (只儲存 SVG path 的 d 屬性)
    const platforms = {
        mac: {
            text: '下載 macOS 版',
            icon: 'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z',
            linkId: 'download-mac'
        },
        windows: {
            text: '下載 Windows 版',
            icon: 'M0 0h11.377v11.372H0zM12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z',
            linkId: 'download-windows'
        },
        linux: {
            text: '下載 Linux 版',
            icon: 'M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.84-.415 1.613-.416 2.379-.007 1.319.356 2.498 1.103 3.505.746 1.007 1.817 1.689 3.168 2.064 1.351.375 2.936.453 4.769.453 1.833 0 3.418-.078 4.769-.453 1.351-.375 2.422-1.057 3.168-2.064.747-1.007 1.11-2.186 1.103-3.505-.001-.766-.138-1.539-.416-2.379-.589-1.771-1.831-3.47-2.716-4.521-.75-1.067-.974-1.928-1.05-3.02-.065-1.491 1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021zm-.21 3.5c.247.007.484.037.716.093 1.05.252 1.858.848 2.456 1.65.597.802.987 1.82 1.238 2.956.126.568.206 1.173.243 1.802.037.628.031 1.282-.018 1.948l-.445-.223c-.454-.227-.908-.454-1.362-.681-.908-.454-1.816-.908-2.724-1.362-.908-.454-1.816-.908-2.724-1.362l-.445-.223c-.049-.666-.055-1.32-.018-1.948.037-.629.117-1.234.243-1.802.251-1.136.641-2.154 1.238-2.956.598-.802 1.406-1.398 2.456-1.65.232-.056.469-.086.716-.093zm-2.173 7.074l.445.223c.908.454 1.816.908 2.724 1.362.908.454 1.816.908 2.724 1.362l.445.223c-.037.629-.117 1.234-.243 1.802-.251 1.136-.641 2.154-1.238 2.956-.598.802-1.406 1.398-2.456 1.65-1.05.252-2.28.252-3.628 0-1.05-.252-1.858-.848-2.456-1.65-.597-.802-.987-1.82-1.238-2.956-.126-.568-.206-1.173-.243-1.802l.445-.223c.454-.227.908-.454 1.362-.681.908-.454 1.816-.908 2.724-1.362.908-.454 1.816-.908 2.724-1.362l.445-.223z',
            linkId: 'download-linux'
        }
    };

    const config = platforms[os];

    // Update primary button (安全地設置 SVG)
    primaryIcon.innerHTML = ''; // 先清空
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', config.icon);
    primaryIcon.appendChild(path);

    primaryText.textContent = config.text;

    // Hide the corresponding secondary button
    const secondaryBtn = document.getElementById(config.linkId);
    if (secondaryBtn) {
        secondaryBtn.style.display = 'none';
    }

    console.log('✓ 偵測到系統:', os);
}

// 頁面載入時執行
document.addEventListener('DOMContentLoaded', () => {
    setPrimaryDownloadButton();
    fetchLatestRelease();
});

// Back to Top Button Click Handler
// 注意：顯示/隱藏邏輯已整合到上方的 handleScroll 函數中
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
