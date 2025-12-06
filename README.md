# Stephany R. Artieda - E-Portfolio
### BSCPE-3B | Elective 1: Scripting Languages

## 📋 Project Overview

This is a comprehensive personal E-Portfolio website created as the final requirement for **Elective 1: Scripting Languages**. The portfolio demonstrates proficiency in HTML, CSS, JavaScript, and PHP through a fully functional, responsive, and interactive website.

## 🎯 Project Requirements Met

### 1. Five Required Pages ✅
- **Homepage (index.html)** - Welcome page with overview and contact form
- **About Me (about.html)** - Personal information and academic journey
- **Skills and Competencies (skills.html)** - Technical skills showcase
- **Projects/Activities (projects.html)** - Course outputs and projects
- **Reflection/Conclusion (reflection.html)** - Personal insights and reflections

### 2. Technology Stack ✅

#### HTML5
- Semantic markup (header, nav, section, footer)
- Forms with validation attributes
- Proper document structure
- Accessibility features

#### CSS3
- Modern layouts with Flexbox and Grid
- Responsive design (mobile-first approach)
- Animations and transitions
- Custom properties (CSS variables)
- Gradient backgrounds

#### JavaScript
- Form validation (client-side)
- Image slideshow with automatic rotation
- Smooth scrolling navigation
- Progress bar animations
- Mobile menu toggle
- Back-to-top button functionality
- Intersection Observer API

#### PHP
- Contact form processing
- Server-side validation
- Data sanitization (XSS prevention)
- File handling (saving submissions)
- Dynamic content display

## 📁 File Structure

```
step_port/
│
├── index.html              # Homepage
├── about.html              # About Me page
├── skills.html             # Skills & Competencies page
├── projects.html           # Projects & Activities page
├── reflection.html         # Reflection & Conclusion page
├── README.md              # This file
│
├── css/
│   └── style.css          # Main stylesheet (comprehensive)
│
├── js/
│   └── script.js          # JavaScript functionality
│
├── php/
│   └── contact.php        # Contact form handler
│
└── images/                # Placeholder for images
```

## 🚀 Setup Instructions

### Prerequisites
- **XAMPP** (or any local server with PHP support)
- Web browser (Chrome, Firefox, Edge, etc.)

### Installation Steps

1. **Copy the project folder** to your XAMPP htdocs directory:
   ```
   C:\xampp\htdocs\step_port\
   ```

2. **Start XAMPP**:
   - Open XAMPP Control Panel
   - Start **Apache** module
   - (Optional) Start **MySQL** if you plan to add database functionality

3. **Access the website**:
   - Open your web browser
   - Navigate to: `http://localhost/step_port/`

## ✨ Key Features

### Interactive Elements
- ✅ Responsive navigation menu with mobile hamburger
- ✅ Smooth scroll animations
- ✅ Animated progress bars on Skills page
- ✅ Auto-rotating image slideshow (5 seconds interval)
- ✅ Form validation (both client-side and server-side)
- ✅ Back-to-top button with smooth scroll
- ✅ Fade-in animations on scroll
- ✅ Hover effects on cards

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible layouts for all screen sizes
- Touch-friendly navigation

### PHP Functionality
- Form data validation
- XSS attack prevention
- Data sanitization
- Saves submissions to text file
- Displays success/error messages
- Shows submitted data for confirmation

## 🎨 Design Highlights

- Modern gradient color scheme (Purple to Pink)
- Clean, professional layout
- Intuitive navigation
- Accessible color contrasts
- Font Awesome icons
- Smooth transitions and animations

## 📝 Content Sections

### Homepage
- Hero section with call-to-action buttons
- Quick overview of portfolio sections
- Featured scripting languages
- Contact form

### About Me
- Personal introduction
- Academic journey timeline
- Educational goals
- Interests and hobbies

### Skills & Competencies
- Core scripting languages with progress bars
- Additional technical skills
- Soft skills showcase
- Learning achievements

### Projects & Activities
- Featured E-Portfolio project
- Course activities by technology (HTML, CSS, JS, PHP)
- Interactive image slideshow
- Learning outcomes

### Reflection
- Personal growth journey
- Real-world applications
- Key takeaways
- Conclusion and signature

## 🔧 Customization Guide

### Updating Personal Information
1. Open HTML files in a text editor
2. Search for "Stephany R. Artieda" and replace with your name
3. Update BSCPE-3B to your course/section
4. Modify educational background in about.html

### Adding Your Own Images
1. Place images in the `images/` folder
2. Update image references in HTML:
   ```html
   <img src="images/your-photo.jpg" alt="Description">
   ```

### Changing Colors
1. Open `css/style.css`
2. Modify CSS variables at the top:
   ```css
   :root {
       --primary-color: #667eea;  /* Change this */
       --secondary-color: #764ba2; /* Change this */
   }
   ```

### Email Configuration
1. Open `php/contact.php`
2. Find the `send_email()` function
3. Replace `your-email@example.com` with your actual email
4. Uncomment the email sending line if your server supports it

## 📊 Testing Checklist

- [ ] All pages load correctly
- [ ] Navigation works on all pages
- [ ] Contact form validates input
- [ ] Contact form submits successfully
- [ ] Slideshow auto-rotates
- [ ] Mobile menu works
- [ ] Progress bars animate
- [ ] Responsive on mobile devices
- [ ] All links work properly
- [ ] Back-to-top button appears on scroll

## 🌐 Browser Compatibility

Tested and working on:
- Google Chrome (recommended)
- Mozilla Firefox
- Microsoft Edge
- Safari

## 📚 Learning Outcomes Demonstrated

### HTML
- Semantic HTML5 elements
- Form structure and attributes
- Proper nesting and hierarchy
- Accessibility considerations

### CSS
- Flexbox and Grid layouts
- Responsive design techniques
- Animations and transitions
- Modern CSS features (variables, gradients)

### JavaScript
- DOM manipulation
- Event handling
- Form validation
- Asynchronous operations
- ES6+ syntax

### PHP
- Form processing
- Data validation
- Security practices
- File operations
- Error handling

## 🎓 Academic Information

**Student:** Stephany R. Artieda  
**Course:** BSCPE-3B  
**Subject:** Elective 1 - Scripting Languages  
**Project Type:** Personal Web-Based E-Portfolio  
**Submission Format:** Website folder (HTML/CSS/JS/PHP files)

## 📄 License

This project is created for educational purposes as part of the Elective 1 course requirements.

## 👤 Author

**Stephany R. Artieda**
- Course: Bachelor of Science in Computer Engineering
- Year Level: 3rd Year, Section B

---

## 🆘 Troubleshooting

### Contact Form Not Working
- Ensure Apache is running in XAMPP
- Check that PHP files have proper permissions
- Verify the form action path: `php/contact.php`

### Styles Not Loading
- Clear browser cache
- Check file paths are correct
- Ensure CSS file exists in `css/` folder

### JavaScript Not Working
- Check browser console for errors (F12)
- Ensure script.js is loaded
- Verify file path in HTML

### Page Not Found
- Ensure XAMPP Apache is running
- Check URL: `http://localhost/step_port/`
- Verify files are in correct htdocs folder

---

**Last Updated:** December 2024  
**Status:** ✅ Complete and Ready for Submission
