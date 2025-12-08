// ===================================
// Navigation Menu Toggle (Mobile)
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            // Toggle hamburger animation
            this.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});

// ===================================
// Back to Top Button
// ===================================
const backToTopButton = document.getElementById('backToTop');

if (backToTopButton) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for anchors that aren't just "#"
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// Form Validation for Contact Form
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        let isValid = true;
        let errorMessage = '';
        
        // Name validation
        if (name === '' || name.length < 2) {
            isValid = false;
            errorMessage += 'Please enter a valid name (at least 2 characters).\n';
        }
        
        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            isValid = false;
            errorMessage += 'Please enter a valid email address.\n';
        }
        
        // Subject validation
        if (subject === '' || subject.length < 3) {
            isValid = false;
            errorMessage += 'Please enter a subject (at least 3 characters).\n';
        }
        
        // Message validation
        if (message === '' || message.length < 10) {
            isValid = false;
            errorMessage += 'Please enter a message (at least 10 characters).\n';
        }
        
        // Display errors or submit
        if (!isValid) {
            alert('Please fix the following errors:\n\n' + errorMessage);
        } else {
            // If validation passes, submit the form
            alert('Thank you for your message! Your form has been submitted successfully.');
            this.submit();
        }
    });
    
    // Real-time validation feedback
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateInput(this);
            }
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    
    switch(input.id) {
        case 'name':
            isValid = value.length >= 2;
            break;
        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailPattern.test(value);
            break;
        case 'subject':
            isValid = value.length >= 3;
            break;
        case 'message':
            isValid = value.length >= 10;
            break;
    }
    
    if (!isValid) {
        input.style.borderColor = '#f56565';
        input.classList.add('error');
    } else {
        input.style.borderColor = '#48bb78';
        input.classList.remove('error');
    }
}

// ===================================
// Skills Progress Bar Animation
// ===================================
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        
        // Use setTimeout to trigger animation after element is visible
        setTimeout(() => {
            bar.style.width = progress + '%';
        }, 100);
    });
}

// Intersection Observer for progress bars
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const progressObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            progressObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.querySelector('.skills-main');
if (skillsSection) {
    progressObserver.observe(skillsSection);
}

// ===================================
// Image Slideshow Functionality
// ===================================
let slideIndex = 1;
let slideTimer;

// Initialize slideshow if on projects page
if (document.querySelector('.slideshow-container')) {
    showSlides(slideIndex);
    startAutoSlide();
}

function changeSlide(n) {
    clearTimeout(slideTimer);
    showSlides(slideIndex += n);
    startAutoSlide();
}

function currentSlide(n) {
    clearTimeout(slideTimer);
    showSlides(slideIndex = n);
    startAutoSlide();
}

function showSlides(n) {
    let slides = document.getElementsByClassName('slide');
    let dots = document.getElementsByClassName('dot');
    
    if (slides.length === 0) return;
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    // Remove active class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    // Show current slide
    slides[slideIndex - 1].classList.add('active');
    
    // Highlight current dot
    if (dots.length > 0) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function startAutoSlide() {
    slideTimer = setTimeout(function() {
        slideIndex++;
        showSlides(slideIndex);
        startAutoSlide();
    }, 5000); // Change slide every 5 seconds
}

// ===================================
// Fade-in Animation on Scroll
// ===================================
const fadeElements = document.querySelectorAll('.overview-card, .skill-item, .interest-card, .project-card');

const fadeObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px'
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// ===================================
// Dynamic Year in Footer
// ===================================
const yearSpan = document.querySelector('.footer p');
if (yearSpan) {
    const currentYear = new Date().getFullYear();
    yearSpan.innerHTML = yearSpan.innerHTML.replace('2024', currentYear);
}

// ===================================
// Prevent Form Resubmission on Refresh
// ===================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===================================
// Interactive Hover Effects
// ===================================
document.querySelectorAll('.overview-card, .interest-card, .project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// Loading Animation
// ===================================
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// Console Message
// ===================================
console.log('%c Welcome to Stephany R. Artieda\'s E-Portfolio! ', 
    'background: linear-gradient(135deg, #667eea, #764ba2); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%c Built with HTML, CSS, JavaScript, and PHP ', 
    'color: #667eea; font-size: 14px; padding: 5px;');
console.log('%c BSCPE-3B | Elective 1: Scripting Languages ', 
    'color: #764ba2; font-size: 12px; padding: 5px;');

// ===================================
// Screenshot Upload Functionality
// ===================================
function uploadScreenshot(projectId) {
    const fileInput = document.getElementById('upload-' + projectId);
    const screenshotContainer = document.getElementById('screenshot-' + projectId);
    const img = screenshotContainer.querySelector('img');
    const placeholder = screenshotContainer.querySelector('.upload-placeholder');
    
    if (fileInput.files && fileInput.files[0]) {
        const formData = new FormData();
        formData.append('screenshot', fileInput.files[0]);
        formData.append('projectId', projectId);
        
        // Show loading state
        placeholder.innerHTML = '<i class="fas fa-spinner fa-spin"></i><p>Uploading...</p>';
        
        // Upload to server
        fetch('php/upload_screenshot.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Display uploaded image
                img.src = data.path + '?t=' + new Date().getTime(); // Cache busting
                img.style.display = 'block';
                placeholder.style.display = 'none';
                
                // Path is already saved on server, no need for localStorage
                console.log('Screenshot uploaded successfully:', data.path);
            } else {
                // Show error
                placeholder.innerHTML = '<i class="fas fa-exclamation-circle"></i><p>Upload failed: ' + data.message + '</p>';
                setTimeout(() => {
                    placeholder.innerHTML = '<i class="fas fa-image"></i><p>No screenshot uploaded</p>';
                }, 3000);
            }
        })
        .catch(error => {
            console.error('Upload error:', error);
            placeholder.innerHTML = '<i class="fas fa-exclamation-circle"></i><p>Upload error. Please try again.</p>';
            setTimeout(() => {
                placeholder.innerHTML = '<i class="fas fa-image"></i><p>No screenshot uploaded</p>';
            }, 3000);
        });
    }
}

// ===================================
// Profile Picture Upload Functionality
// ===================================
function uploadProfilePicture(location) {
    const fileInput = document.getElementById('upload-profile-' + location);
    const profileContainer = document.getElementById('profile-' + location);
    const img = profileContainer.querySelector('img');
    
    if (fileInput.files && fileInput.files[0]) {
        const formData = new FormData();
        formData.append('profile', fileInput.files[0]);
        formData.append('location', location);
        
        // Show loading overlay
        const overlay = profileContainer.querySelector('.profile-upload-overlay');
        const originalContent = overlay.innerHTML;
        overlay.innerHTML = '<div style=\"text-align: center;\"><i class=\"fas fa-spinner fa-spin\" style=\"font-size: 24px; color: white;\"></i></div>';
        
        // Upload to server
        fetch('php/upload_profile.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update image with cache busting
                img.src = data.path + '?t=' + new Date().getTime();
                
                // Update all profile images on the page
                document.querySelectorAll('img[alt=\"Stephany R. Artieda\"]').forEach(profileImg => {
                    profileImg.src = data.path + '?t=' + new Date().getTime();
                });
                
                console.log('Profile picture updated successfully:', data.path);
                
                // Restore overlay
                setTimeout(() => {
                    overlay.innerHTML = originalContent;
                }, 500);
            } else {
                alert('Upload failed: ' + data.message);
                overlay.innerHTML = originalContent;
            }
        })
        .catch(error => {
            console.error('Upload error:', error);
            alert('Upload error. Please try again.');
            overlay.innerHTML = originalContent;
        });
    }
}

// Load saved screenshots on page load
document.addEventListener('DOMContentLoaded', function() {
    const projectIds = ['html-1', 'html-2', 'html-3', 'css-1', 'css-2', 'css-3', 
                        'js-1', 'js-2', 'js-3', 'php-1', 'php-2', 'php-3'];
    
    // Fetch screenshot paths from server
    fetch('php/get_screenshots.php')
        .then(response => response.json())
        .then(data => {
            if (data.success && data.screenshots) {
                projectIds.forEach(function(projectId) {
                    const savedPath = data.screenshots[projectId];
                    if (savedPath) {
                        const screenshotContainer = document.getElementById('screenshot-' + projectId);
                        if (screenshotContainer) {
                            const img = screenshotContainer.querySelector('img');
                            const placeholder = screenshotContainer.querySelector('.upload-placeholder');
                            
                            img.src = savedPath + '?t=' + new Date().getTime();
                            img.style.display = 'block';
                            placeholder.style.display = 'none';
                        }
                    }
                });
            }
        })
        .catch(error => {
            console.log('Could not load screenshots from server:', error);
        });
    
    // Load profile picture from server
    fetch('php/get_profile.php')
        .then(response => response.json())
        .then(data => {
            if (data.success && data.profilePath) {
                // Update all profile images on the page
                document.querySelectorAll('img[alt=\"Stephany R. Artieda\"]').forEach(profileImg => {
                    profileImg.src = data.profilePath + '?t=' + new Date().getTime();
                });
            }
        })
        .catch(error => {
            console.log('Could not load profile picture from server:', error);
        });
});

// ===================================
// Edit Mode Toggle (Ctrl+E)
// ===================================
let editModeEnabled = false;
let editModeIndicator = null;

function toggleEditMode() {
    editModeEnabled = !editModeEnabled;
    
    if (editModeEnabled) {
        enableEditMode();
    } else {
        disableEditMode();
    }
}

function enableEditMode() {
    // Prevent double-enabling
    if (document.body.classList.contains('edit-mode-active')) {
        console.log('Edit mode already active');
        return;
    }
    document.body.classList.add('edit-mode-active');
    
    // Show edit mode indicator
    if (!editModeIndicator) {
        editModeIndicator = document.createElement('div');
        editModeIndicator.id = 'edit-mode-indicator';
        editModeIndicator.innerHTML = '<i class="fas fa-edit"></i> Edit Mode Active (Press Ctrl+Alt+E to disable)';
        document.body.appendChild(editModeIndicator);
    }
    editModeIndicator.style.display = 'block';
    
    // Store original content before editing to detect changes
    if (!window.originalContent) {
        window.originalContent = new Map();
    }
    
    // Make all text content editable - more comprehensive selection
    const editableSelectors = [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 
        'p', 'li', 'td', 
        '.hero-text h1', '.hero-text h2', '.hero-text p',
        '.intro-message', '.project-description', 
        '.welcome-message p', '.about-text p', 
        '.interest-item p', '.overview-card h3', 
        '.overview-card p', '.project-card h4', 
        '.project-card p', '.skill-item h4', 
        '.skill-item p', '.info-item h4', 
        '.info-item p', '.outcome-card h4',
        '.outcome-card p', '.section-title',
        '.section-subtitle', '.page-header h1',
        '.page-header p', '.quick-facts li',
        '.interest-item h4', '.challenge-item p',
        '.application-content p', '.skill-description',
        '.project-subtitle', '.slide-caption',
        '.featured-info h2', '.category-header h3'
    ];
    
    let globalIndex = 0;
    editableSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            // Skip navbar, footer, and certain elements
            if (!element.closest('.navbar') && 
                !element.closest('.footer') && 
                !element.closest('.back-to-top') &&
                !element.classList.contains('tech-tag') &&
                !element.classList.contains('dot') &&
                !element.classList.contains('editable-active')) { // Skip already processed elements
                
                // Set unique data attribute for tracking
                if (!element.hasAttribute('data-edit-id')) {
                    element.setAttribute('data-edit-id', globalIndex);
                }
                
                const editId = element.getAttribute('data-edit-id');
                
                // Store original content for comparison
                if (!window.originalContent.has(editId)) {
                    window.originalContent.set(editId, element.innerHTML.trim());
                }
                
                globalIndex++;
                
                element.setAttribute('contenteditable', 'true');
                element.classList.add('editable-active');
                
                // Create a single bound handler function and store it
                if (!element._editInputHandler) {
                    element._editInputHandler = function(e) {
                        saveEditedContent(e.target);
                    };
                }
                
                // Add the event listener only once
                element.addEventListener('input', element._editInputHandler);
            }
        });
    });
    
    // Enable image uploads - show upload buttons
    const uploadBtns = document.querySelectorAll('.upload-btn');
    uploadBtns.forEach(btn => {
        btn.style.display = 'inline-flex';
        btn.style.pointerEvents = 'auto';
        btn.style.opacity = '1';
    });
    
    // Show profile upload overlays
    const profileOverlays = document.querySelectorAll('.profile-upload-overlay');
    profileOverlays.forEach(overlay => {
        overlay.style.display = 'block';
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'auto';
    });
    
    console.log('%c Edit Mode Enabled! ', 'background: #DC143C; color: white; font-size: 14px; padding: 5px;');
}

function disableEditMode() {
    // Remove active flag
    document.body.classList.remove('edit-mode-active');
    
    // Save any pending changes before disabling
    if (window.pendingSaves && window.pendingSaves.size > 0) {
        saveToHtmlFile();
    }
    
    // Hide edit mode indicator
    if (editModeIndicator) {
        editModeIndicator.style.display = 'none';
    }
    
    // Disable content editable and remove listeners
    const editableElements = document.querySelectorAll('.editable-active');
    editableElements.forEach(element => {
        element.contentEditable = false;
        element.classList.remove('editable-active');
        
        // Remove the stored event listener
        if (element._editInputHandler) {
            element.removeEventListener('input', element._editInputHandler);
            delete element._editInputHandler;
        }
    });
    
    // Hide upload buttons
    const uploadBtns = document.querySelectorAll('.upload-btn');
    uploadBtns.forEach(btn => {
        btn.style.display = 'none';
    });
    
    // Hide profile upload overlays
    const profileOverlays = document.querySelectorAll('.profile-upload-overlay');
    profileOverlays.forEach(overlay => {
        overlay.style.display = 'none';
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
    });
    
    console.log('%c Edit Mode Disabled! ', 'background: #666; color: white; font-size: 14px; padding: 5px;');
}

function saveEditedContent(element) {
    const editId = element.getAttribute('data-edit-id');
    
    // Prevent duplicate saves from rapid-fire input events
    const now = Date.now();
    if (!element._lastSaveTime) {
        element._lastSaveTime = 0;
    }
    
    // Debounce: ignore if called within 100ms
    if (now - element._lastSaveTime < 100) {
        return;
    }
    element._lastSaveTime = now;
    
    // Get clean innerHTML, removing any duplicate content
    let content = element.innerHTML.trim();
    
    // Check if this is a duplicate save attempt by comparing with stored original
    if (window.originalContent && window.originalContent.has(editId)) {
        const original = window.originalContent.get(editId);
        // If content hasn't changed, don't save
        if (content === original) {
            return;
        }
    }
    
    // Check if we already have this exact content pending
    if (window.pendingSaves && window.pendingSaves.has(editId)) {
        const pendingContent = window.pendingSaves.get(editId);
        if (content === pendingContent) {
            return; // Already pending save with same content, skip
        }
    }
    
    // Mark as pending save to HTML file (server-side persistence)
    if (!window.pendingSaves) {
        window.pendingSaves = new Map();
    }
    
    window.pendingSaves.set(editId, content);
    
    // Update original content to current content to prevent re-saving
    if (window.originalContent) {
        window.originalContent.set(editId, content);
    }
    
    // Debounce the save to HTML file
    clearTimeout(window.saveToFileTimer);
    window.saveToFileTimer = setTimeout(() => {
        saveToHtmlFile();
    }, 2000); // Save 2 seconds after last edit
    
    console.log('Content marked for server save, edit ID:', editId);
}

function saveToHtmlFile() {
    if (!window.pendingSaves || window.pendingSaves.size === 0) {
        return;
    }
    
    const changes = [];
    window.pendingSaves.forEach((content, editId) => {
        changes.push({
            editId: editId,
            content: content
        });
    });
    
    const pathname = window.location.pathname;
    
    // First, save the data-edit-id attributes to the HTML file
    const elementsWithIds = document.querySelectorAll('[data-edit-id]');
    const attributeUpdates = [];
    
    elementsWithIds.forEach(element => {
        const editId = element.getAttribute('data-edit-id');
        attributeUpdates.push({
            editId: editId,
            tagName: element.tagName.toLowerCase(),
            innerHTML: element.innerHTML
        });
    });
    
    fetch('php/save_content.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            pathname: pathname,
            changes: changes,
            addAttributes: true  // Signal to add data-edit-id attributes
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('%c Changes saved to HTML file! ', 'background: #48bb78; color: white; font-size: 12px; padding: 5px;');
            console.log('Backup created:', data.backup);
            window.pendingSaves.clear();
        } else {
            console.error('Failed to save to HTML:', data.message);
        }
    })
    .catch(error => {
        console.error('Error saving to HTML file:', error);
    });
}

// Load saved edited content on page load
function loadEditedContent() {
    // Content is already saved in the HTML file by the server
    // No need to load from localStorage anymore
    // Just assign data-edit-id attributes for edit mode functionality
    const editableSelectors = [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 
        'p', 'li', 'td', 
        '.hero-text h1', '.hero-text h2', '.hero-text p',
        '.intro-message', '.project-description', 
        '.welcome-message p', '.about-text p', 
        '.interest-item p', '.overview-card h3', 
        '.overview-card p', '.project-card h4', 
        '.project-card p', '.skill-item h4', 
        '.skill-item p', '.info-item h4', 
        '.info-item p', '.outcome-card h4',
        '.outcome-card p', '.section-title',
        '.section-subtitle', '.page-header h1',
        '.page-header p', '.quick-facts li',
        '.interest-item h4', '.challenge-item p',
        '.application-content p', '.skill-description',
        '.project-subtitle', '.slide-caption',
        '.featured-info h2', '.category-header h3'
    ];
    
    let globalIndex = 0;
    
    editableSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            // Skip navbar, footer, and certain elements
            if (!element.closest('.navbar') && 
                !element.closest('.footer') && 
                !element.closest('.back-to-top') &&
                !element.classList.contains('tech-tag') &&
                !element.classList.contains('dot')) {
                
                // Check if element already has data-edit-id from server
                if (!element.hasAttribute('data-edit-id')) {
                    element.setAttribute('data-edit-id', globalIndex);
                }
                globalIndex++;
            }
        });
    });
}

// Keyboard shortcut listener (Ctrl+Alt+E)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.altKey && e.key === 'e') {
        e.preventDefault();
        toggleEditMode();
    }
});

// Load edited content when page loads
document.addEventListener('DOMContentLoaded', loadEditedContent);
