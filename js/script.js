// ===================================
// Configuration & Constants
// ===================================
const CONFIG = {
    EDIT_MODE: {
        SAVE_DEBOUNCE_MS: 1000,
        DUPLICATE_SAVE_THRESHOLD_MS: 100,
        DOM_SETTLE_DELAY_MS: 100,
        ANIMATION_DURATION_MS: 300,
        AUTO_SLIDE_INTERVAL_MS: 5000,
        SAVE_INDICATOR_DURATION_MS: 2000
    },
    SELECTORS: {
        EDITABLE: [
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
        ],
        DELETABLE: [
            'li[data-edit-id]',
            '.interest-card',
            '.skill-box',
            '.tech-card',
            '.soft-skill-item',
            '.project-card',
            '.overview-card',
            '.interest-section',
            '.skill-item',
            '.about-grid > div',
            '.slide'
        ],
        EXCLUDED_PARENTS: ['.navbar', '.footer', '.back-to-top', '.nav-menu'],
        EXCLUDED_CLASSES: ['tech-tag', 'dot', 'editable-active']
    }
};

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
    
    // Make all text content editable using configuration
    let globalIndex = 0;
    CONFIG.SELECTORS.EDITABLE.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            // Skip excluded elements and already processed elements
            if (!shouldSkipElement(element) && !element.classList.contains('editable-active')) {
                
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
                
                // Add BOTH input and blur event listeners for cross-browser compatibility
                // Input: for Chrome, Firefox (fires during typing)
                // Blur: for Edge, Safari (fires when element loses focus)
                element.addEventListener('input', element._editInputHandler);
                element.addEventListener('blur', element._editInputHandler);
                
                // Prevent browser from adding extra formatting
                element.addEventListener('paste', function(e) {
                    e.preventDefault();
                    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
                    document.execCommand('insertText', false, text);
                });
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
    
    // Add delete buttons to deletable elements
    addDeleteButtons();
    
    // Add "add" buttons to allow adding new elements
    addAddButtons();
    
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
        
        // Remove the stored event listeners
        if (element._editInputHandler) {
            element.removeEventListener('input', element._editInputHandler);
            element.removeEventListener('blur', element._editInputHandler);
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
    
    // Remove delete buttons
    removeDeleteButtons();
    
    // Remove add buttons
    removeAddButtons();
    
    console.log('%c Edit Mode Disabled! ', 'background: #666; color: white; font-size: 14px; padding: 5px;');
}

// ===================================
// Utility Functions
// ===================================
function getFilenameFromPath() {
    const pathname = window.location.pathname;
    return pathname.split('/').pop() || 'index.html';
}

function shouldSkipElement(element) {
    return CONFIG.SELECTORS.EXCLUDED_PARENTS.some(selector => element.closest(selector)) ||
           CONFIG.SELECTORS.EXCLUDED_CLASSES.some(className => element.classList.contains(className));
}

function removeButtonsFromClone(clone) {
    const buttons = clone.querySelectorAll('.delete-btn, .add-btn');
    buttons.forEach(btn => btn.remove());
    return clone;
}

function createFetchHeaders() {
    return {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
    };
}

function saveEditedContent(element) {
    const editId = element.getAttribute('data-edit-id');
    
    // Prevent duplicate saves from rapid-fire input events
    const now = Date.now();
    if (!element._lastSaveTime) {
        element._lastSaveTime = 0;
    }
    
    // Debounce: ignore if called within threshold
    if (now - element._lastSaveTime < CONFIG.EDIT_MODE.DUPLICATE_SAVE_THRESHOLD_MS) {
        return;
    }
    element._lastSaveTime = now;
    
    // Clone element and remove buttons to get clean content
    const clone = removeButtonsFromClone(element.cloneNode(true));
    
    // Get clean innerHTML
    let content = clone.innerHTML.trim();
    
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
    }, CONFIG.EDIT_MODE.SAVE_DEBOUNCE_MS);
    
    console.log('Content marked for server save, edit ID:', editId);
}

// ===================================
// Delete Functionality for Edit Mode
// ===================================
function addDeleteButtons() {
    // Selectors for deletable elements (list items, cards, containers)
    const deletableSelectors = [
        'li[data-edit-id]',  // All list items with edit IDs
        '.interest-card',     // Interest cards
        '.skill-box',         // Skill boxes
        '.tech-card',         // Tech cards
        '.soft-skill-item',   // Soft skill items
        '.project-card',      // Project cards
        '.overview-card',     // Overview cards
        '.interest-section',  // Interest sections (containers)
        '.skill-item',        // Skill items
        '.about-grid > div',  // About grid containers
        '.slide'              // Slideshow slides
    ];
    
    deletableSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            // Skip navbar, footer, and other non-content elements
            if (element.closest('.navbar') || 
                element.closest('.footer') || 
                element.closest('.back-to-top') ||
                element.classList.contains('tech-tag')) {
                return;
            }
            
            // Don't add delete button if already exists
            if (element.querySelector('.delete-btn')) {
                return;
            }
            
            // Ensure element has data-edit-id for deletion tracking
            if (!element.hasAttribute('data-edit-id')) {
                const maxId = getMaxEditId();
                element.setAttribute('data-edit-id', maxId + 1);
            }
            
            // Add deletable class
            element.classList.add('deletable');
            
            // Create delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '×';
            deleteBtn.title = 'Delete this element';
            deleteBtn.setAttribute('type', 'button');
            
            // Add click handler
            deleteBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                deleteElement(element);
            });
            
            // Append to element
            element.appendChild(deleteBtn);
        });
    });
}

function deleteElement(element) {
    // Confirm deletion
    const elementType = getElementType(element);
    const confirmMsg = `Are you sure you want to delete this ${elementType}?`;
    
    if (!confirm(confirmMsg)) {
        return;
    }
    
    // Clone element and remove buttons before getting HTML for deletion tracking
    const clone = removeButtonsFromClone(element.cloneNode(true));
    const elementHTML = clone.outerHTML;
    let editId = element.getAttribute('data-edit-id');
    
    // If the element doesn't have data-edit-id, assign one now
    if (!editId) {
        const maxId = getMaxEditId();
        editId = (maxId + 1).toString();
        element.setAttribute('data-edit-id', editId);
    }
    
    // Add fade-out animation
    element.style.transition = `all ${CONFIG.EDIT_MODE.ANIMATION_DURATION_MS / 1000}s ease`;
    element.style.opacity = '0';
    element.style.transform = 'scale(0.8)';
    
    // Remove after animation
    setTimeout(() => {
        element.remove();
        
        // Track deletion for server-side save
        if (!window.pendingDeletions) {
            window.pendingDeletions = [];
        }
        
        window.pendingDeletions.push({
            editId: editId,
            html: elementHTML,
            timestamp: Date.now()
        });
        
        // Save deletion to server immediately
        saveDeletionToServer();
        
        console.log(`Deleted ${elementType}:`, editId);
        showSaveIndicator('Element deleted!', 'success');
    }, CONFIG.EDIT_MODE.ANIMATION_DURATION_MS);
}

function getElementType(element) {
    if (element.tagName === 'LI') return 'list item';
    if (element.classList.contains('interest-card')) return 'interest card';
    if (element.classList.contains('skill-box')) return 'skill box';
    if (element.classList.contains('tech-card')) return 'tech card';
    if (element.classList.contains('soft-skill-item')) return 'soft skill item';
    if (element.classList.contains('project-card')) return 'project card';
    if (element.classList.contains('overview-card')) return 'overview card';
    if (element.classList.contains('interest-section')) return 'interest section';
    if (element.classList.contains('skill-item')) return 'skill item';
    if (element.classList.contains('slide')) return 'slide';
    return 'element';
}

function saveDeletionToServer() {
    if (!window.pendingDeletions || window.pendingDeletions.length === 0) {
        return;
    }
    
    const filename = getFilenameFromPath();
    
    fetch('php/save_content.php?t=' + Date.now(), {
        method: 'POST',
        headers: createFetchHeaders(),
        body: JSON.stringify({
            pathname: filename,
            deletions: window.pendingDeletions,
            isDeletion: true
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('%c Deletion saved to HTML file! ', 'background: #48bb78; color: white; font-size: 12px; padding: 5px;');
            console.log('Backup created:', data.backup);
            window.pendingDeletions = [];
        } else {
            console.error('Failed to save deletion:', data.message);
            showSaveIndicator('Deletion save failed!', 'error');
        }
    })
    .catch(error => {
        console.error('Error saving deletion:', error);
        showSaveIndicator('Deletion error!', 'error');
    });
}

function removeDeleteButtons() {
    // Remove all delete buttons
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(btn => btn.remove());
    
    // Remove deletable class
    const deletableElements = document.querySelectorAll('.deletable');
    deletableElements.forEach(el => el.classList.remove('deletable'));
}

// ===================================
// Add Functionality for Edit Mode
// ===================================
function addAddButtons() {
    // Add buttons to list items (but skip navigation menus and footers)
    const lists = document.querySelectorAll('ul.goals-list, ul.benefits-list, ul.skill-details, ul.achievement-list, .quick-facts ul');
    lists.forEach(list => {
        // Skip navbar, footer, and navigation lists
        if (list.closest('.navbar') || 
            list.closest('.footer') || 
            list.closest('.nav-menu') ||
            list.id === 'navMenu') {
            return;
        }
        
        const listItems = list.querySelectorAll('li[data-edit-id]');
        if (listItems.length > 0) {
            const lastItem = listItems[listItems.length - 1];
            if (!lastItem.querySelector('.add-btn')) {
                const addBtn = createAddButton('Add List Item');
                addBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    addListItem(list);
                });
                lastItem.appendChild(addBtn);
            }
        }
    });
    
    // Add buttons to card containers
    const cardContainers = [
        { selector: '.interests-grid', type: 'interest-card' },
        { selector: '.skills-container', type: 'skill-box' },
        { selector: '.tech-grid', type: 'tech-card' },
        { selector: '.soft-skills-grid', type: 'soft-skill-item' }
    ];
    
    cardContainers.forEach(({ selector, type }) => {
        const containers = document.querySelectorAll(selector);
        containers.forEach(container => {
            const cards = container.querySelectorAll(`.${type}`);
            if (cards.length > 0) {
                const lastCard = cards[cards.length - 1];
                if (!lastCard.querySelector('.add-btn')) {
                    const addBtn = createAddButton('Add Card');
                    addBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addCard(container, type);
                    });
                    lastCard.appendChild(addBtn);
                }
            }
        });
    });
}

function createAddButton(title) {
    const addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.innerHTML = '+';
    addBtn.title = title;
    addBtn.setAttribute('type', 'button');
    return addBtn;
}

function addListItem(list) {
    const newItem = document.createElement('li');
    newItem.setAttribute('contenteditable', 'true');
    newItem.classList.add('editable-active', 'deletable');
    
    // Assign new edit ID
    const maxId = getMaxEditId();
    newItem.setAttribute('data-edit-id', maxId + 1);
    
    // Check if list items have icons
    const firstItem = list.querySelector('li');
    if (firstItem && firstItem.querySelector('i.fas, i.fab')) {
        newItem.innerHTML = '<i class="fas fa-check"></i> New item';
    } else if (firstItem && firstItem.querySelector('strong')) {
        newItem.innerHTML = '<strong>New:</strong> Description';
    } else {
        newItem.innerHTML = 'New list item';
    }
    
    // Add to list
    list.appendChild(newItem);
    
    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.title = 'Delete this element';
    deleteBtn.setAttribute('type', 'button');
    deleteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        deleteElement(newItem);
    });
    newItem.appendChild(deleteBtn);
    
    // Add event listener for content changes
    newItem._editInputHandler = function(e) {
        saveEditedContent(e.target);
    };
    newItem.addEventListener('input', newItem._editInputHandler);
    newItem.addEventListener('blur', newItem._editInputHandler);
    
    // Focus the new item
    newItem.focus();
    
    // Save to server - wait a bit for DOM to settle
    setTimeout(() => {
        saveNewElementToServer(newItem);
    }, CONFIG.EDIT_MODE.DOM_SETTLE_DELAY_MS);
    
    showSaveIndicator('List item added!', 'success');
}

function addCard(container, type) {
    const newCard = document.createElement('div');
    newCard.className = type + ' deletable';
    
    // Assign new edit ID
    const maxId = getMaxEditId();
    let currentId = maxId + 1;
    
    // Create card content based on type
    if (type === 'interest-card') {
        newCard.innerHTML = `
            <i class="fas fa-star"></i>
            <h4 data-edit-id="${currentId++}" contenteditable="true" class="editable-active">New Interest</h4>
            <p data-edit-id="${currentId++}" contenteditable="true" class="editable-active">Description of your interest</p>
        `;
    } else if (type === 'skill-box') {
        newCard.innerHTML = `
            <div class="skill-header">
                <div class="skill-icon html-color">
                    <i class="fas fa-code"></i>
                </div>
                <h3 data-edit-id="${currentId++}" contenteditable="true" class="editable-active">New Skill</h3>
            </div>
            <p class="skill-description" data-edit-id="${currentId++}" contenteditable="true" class="editable-active">Skill description</p>
            <ul class="skill-details">
                <li data-edit-id="${currentId++}" contenteditable="true" class="editable-active"><i class="fas fa-check"></i> Skill detail 1</li>
                <li data-edit-id="${currentId++}" contenteditable="true" class="editable-active"><i class="fas fa-check"></i> Skill detail 2</li>
            </ul>
        `;
    } else if (type === 'tech-card') {
        newCard.innerHTML = `
            <i class="fas fa-code"></i>
            <h4 data-edit-id="${currentId++}" contenteditable="true" class="editable-active">New Tech</h4>
            <p data-edit-id="${currentId++}" contenteditable="true" class="editable-active">Tech description</p>
        `;
    } else if (type === 'soft-skill-item') {
        newCard.innerHTML = `
            <div class="soft-skill-icon">
                <i class="fas fa-lightbulb"></i>
            </div>
            <h3 data-edit-id="${currentId++}" contenteditable="true" class="editable-active">New Soft Skill</h3>
            <p data-edit-id="${currentId++}" contenteditable="true" class="editable-active">Skill description</p>
        `;
    }
    
    // Add to container
    container.appendChild(newCard);
    
    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '×';
    deleteBtn.title = 'Delete this card';
    deleteBtn.setAttribute('type', 'button');
    deleteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        deleteElement(newCard);
    });
    newCard.appendChild(deleteBtn);
    
    // Make all editable elements functional
    const editableElements = newCard.querySelectorAll('[contenteditable="true"]');
    editableElements.forEach(el => {
        el._editInputHandler = function(e) {
            saveEditedContent(e.target);
        };
        el.addEventListener('input', el._editInputHandler);
        el.addEventListener('blur', el._editInputHandler);
    });
    
    // Save to server - wait a bit for DOM to settle
    setTimeout(() => {
        saveNewElementToServer(newCard);
    }, CONFIG.EDIT_MODE.DOM_SETTLE_DELAY_MS);
    
    showSaveIndicator('Card added!', 'success');
}

function getMaxEditId() {
    const allElements = document.querySelectorAll('[data-edit-id]');
    let maxId = 0;
    allElements.forEach(el => {
        const id = parseInt(el.getAttribute('data-edit-id'));
        if (!isNaN(id) && id > maxId) {
            maxId = id;
        }
    });
    return maxId;
}

function saveNewElementToServer(element) {
    const filename = getFilenameFromPath();
    
    // Clone the element to remove buttons before saving
    const clone = removeButtonsFromClone(element.cloneNode(true));
    
    // Get parent info
    const parentInfo = getParentSelector(element);
    
    fetch('php/save_content.php?t=' + Date.now(), {
        method: 'POST',
        headers: createFetchHeaders(),
        body: JSON.stringify({
            pathname: filename,
            isAddition: true,
            newElement: {
                html: clone.outerHTML,
                parentSelector: parentInfo.selector,
                parentClass: parentInfo.className,
                parentTag: parentInfo.tagName,
                parentIndex: parentInfo.index,  // Add index to identify which parent
                timestamp: Date.now()
            }
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            console.log('%c New element saved! ', 'background: #48bb78; color: white; font-size: 12px; padding: 5px;');
            console.log('Parent:', parentInfo.selector, 'Index:', parentInfo.index);
        } else {
            console.error('Failed to save new element:', data.message);
            showSaveIndicator('Save failed!', 'error');
        }
    })
    .catch(error => {
        console.error('Error saving new element:', error);
        showSaveIndicator('Save error!', 'error');
    });
}

function getParentSelector(element) {
    const parent = element.parentElement;
    if (!parent) return { selector: '', className: '', tagName: '', index: 0 };
    
    // Get clean class name (without deletable)
    const className = parent.className.split(' ')
        .filter(c => c && !c.includes('deletable') && !c.includes('editable'))
        .join(' ');
    
    const tagName = parent.tagName.toLowerCase();
    
    // Try to create a unique selector
    if (parent.id) {
        return { 
            selector: `#${parent.id}`,
            className: className,
            tagName: tagName,
            index: 0
        };
    }
    
    if (className) {
        // Get the first significant class
        const firstClass = className.split(' ')[0];
        
        // Check if there are multiple elements with this class
        const allWithClass = document.querySelectorAll(`.${firstClass}`);
        
        if (allWithClass.length > 1) {
            // Find the index of this specific parent
            let index = 0;
            for (let i = 0; i < allWithClass.length; i++) {
                if (allWithClass[i] === parent) {
                    index = i;
                    break;
                }
            }
            
            return { 
                selector: `.${firstClass}`,
                className: className,
                tagName: tagName,
                index: index  // 0-based index to identify which one
            };
        }
        
        return { 
            selector: `.${firstClass}`,
            className: className,
            tagName: tagName,
            index: 0
        };
    }
    
    // Fallback: use tag name
    return { 
        selector: tagName,
        className: '',
        tagName: tagName,
        index: 0
    };
}

function removeAddButtons() {
    const addButtons = document.querySelectorAll('.add-btn, .add-container-btn');
    addButtons.forEach(btn => btn.remove());
    
    const addContainers = document.querySelectorAll('.add-buttons-container');
    addContainers.forEach(container => container.remove());
}

function saveToHtmlFile() {
    if (!window.pendingSaves || window.pendingSaves.size === 0) {
        return;
    }
    
    const changes = [];
    window.pendingSaves.forEach((content, editId) => {
        changes.push({ editId, content });
    });
    
    const filename = getFilenameFromPath();
    
    fetch('php/save_content.php?t=' + Date.now(), {
        method: 'POST',
        headers: createFetchHeaders(),
        body: JSON.stringify({
            pathname: filename,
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
            
            // Show save indicator
            showSaveIndicator('Saved!', 'success');
        } else {
            console.error('Failed to save to HTML:', data.message);
            showSaveIndicator('Save failed!', 'error');
        }
    })
    .catch(error => {
        console.error('Error saving to HTML file:', error);
        showSaveIndicator('Save error!', 'error');
    });
}

// Show save indicator
function showSaveIndicator(message, type) {
    let indicator = document.getElementById('save-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.id = 'save-indicator';
        indicator.style.cssText = 'position: fixed; top: 70px; right: 20px; padding: 10px 20px; border-radius: 5px; font-size: 14px; z-index: 10000; transition: opacity 0.3s;';
        document.body.appendChild(indicator);
    }
    
    indicator.textContent = message;
    indicator.style.backgroundColor = type === 'success' ? '#48bb78' : '#f56565';
    indicator.style.color = 'white';
    indicator.style.opacity = '1';
    indicator.style.display = 'block';
    
    setTimeout(() => {
        indicator.style.opacity = '0';
        setTimeout(() => {
            indicator.style.display = 'none';
        }, CONFIG.EDIT_MODE.ANIMATION_DURATION_MS);
    }, CONFIG.EDIT_MODE.SAVE_INDICATOR_DURATION_MS);
}

// Load saved edited content on page load
function loadEditedContent() {
    // Content is already saved in the HTML file by the server
    // Just assign data-edit-id attributes for edit mode functionality
    let globalIndex = 0;
    
    CONFIG.SELECTORS.EDITABLE.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(element => {
            // Skip excluded elements
            if (!shouldSkipElement(element)) {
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

// Save pending changes before page unload (for Edge and other browsers)
window.addEventListener('beforeunload', function(e) {
    if (window.pendingSaves && window.pendingSaves.size > 0) {
        // Use synchronous XMLHttpRequest for Edge compatibility
        const changes = [];
        window.pendingSaves.forEach((content, editId) => {
            changes.push({ editId, content });
        });
        
        const filename = getFilenameFromPath();
        const data = JSON.stringify({
            pathname: filename,
            changes: changes,
            addAttributes: true
        });
        
        // Synchronous XHR to ensure save completes before unload
        const xhr = new XMLHttpRequest();
        xhr.open('POST', 'php/save_content.php?t=' + Date.now(), false); // false = synchronous
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.setRequestHeader('Cache-Control', 'no-cache');
        try {
            xhr.send(data);
            if (xhr.status === 200) {
                console.log('Changes saved before unload');
                window.pendingSaves.clear();
            }
        } catch (error) {
            console.error('Error saving before unload:', error);
        }
    }
});

// Prevent browser caching issues in Edge
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        // Page was loaded from cache, reload to get fresh content
        window.location.reload();
    }
});

// Save when tab becomes hidden (better for Edge)
document.addEventListener('visibilitychange', function() {
    if (document.hidden && window.pendingSaves && window.pendingSaves.size > 0) {
        // Force immediate save when tab is hidden
        const changes = [];
        window.pendingSaves.forEach((content, editId) => {
            changes.push({ editId, content });
        });
        
        const filename = getFilenameFromPath();
        
        // Use sendBeacon for reliable saving when page is closing
        const data = JSON.stringify({
            pathname: filename,
            changes: changes,
            addAttributes: true
        });
        
        // Try sendBeacon first (modern browsers including Edge)
        if (navigator.sendBeacon) {
            const blob = new Blob([data], { type: 'application/json' });
            navigator.sendBeacon('php/save_content.php?t=' + Date.now(), blob);
            window.pendingSaves.clear();
            console.log('Changes saved via sendBeacon');
        } else {
            // Fallback to synchronous XHR
            const xhr = new XMLHttpRequest();
            xhr.open('POST', 'php/save_content.php?t=' + Date.now(), false);
            xhr.setRequestHeader('Content-Type', 'application/json');
            try {
                xhr.send(data);
                window.pendingSaves.clear();
            } catch (error) {
                console.error('Error saving:', error);
            }
        }
    }
});
