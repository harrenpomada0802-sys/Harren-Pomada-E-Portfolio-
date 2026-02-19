Harren Pomada - Portfolio Website

A modern, interactive portfolio website showcasing my journey as a BSIT student and aspiring web developer. This portfolio features a sleek dark-themed design with particle effects, smooth animations, and comprehensive sections highlighting my education, skills, projects, and achievements.

Project Overview This is a personal portfolio web application built to showcase my skills, projects, educational background, and experiences as a BSIT student at Camarines Norte State College. It features an interactive UI with particle animations, a feedback system where visitors can leave comments, and integration with the GitHub API to display my latest repositories. The website serves as a digital resume and a platform to connect with potential employers and collaborators.

Technologies Used

Frontend

HTML5 - Semantic markup structure
CSS3 - Modern styling with gradients, animations, and responsive design
JavaScript (ES6+) - Interactive features and API integrations
Leaflet.js - Interactive map integration
EmailJS - Email functionality for contact form
GitHub API - Dynamic repository display
Features and Libraries

Particle System - Custom-built interactive background particles
LocalStorage API - Feedback storage and retrieval
Intersection Observer - Skill bar animations on scroll
Canvas API - Custom cursor trail effects
Key Features

Interactive UI/UX

Dynamic Particle Background: Interactive particles that respond to mouse movement
3D Card Effects: Hover-enabled 3D tilt effects on cards and containers
Smooth Scrolling: Seamless navigation between sections
Cursor Trail: Visual effect following mouse movements
Typing Animation: Dynamic subtitle text animation
Active Navigation: Real-time section highlighting in navbar
User Interaction Systems

Feedback System (The Transaction Feature)

Submission: Any visitor can submit feedback through the form without login required
Storage: Feedback entries are stored in the browser's LocalStorage
Display: Recent feedback appears in real-time on the right panel
Persistence: All feedback persists across browser sessions
Contact Form

Email Integration: Powered by EmailJS for direct message delivery
Validation: Client-side form validation with regex
Feedback: Success/error notifications with visual indicators
GitHub Integration

API Integration: Fetches repositories from GitHub API
Dynamic Display: Shows repository name, description, stars, forks, and language
Error Handling: Graceful fallback states for API failures
Project Structure

portfolio/
├── index.html          # Main HTML structure with all sections
├── styles.css          # Complete styling and animations
├── script.js           # All JavaScript functionality
├── images/             # Project screenshots and profile picture
│   ├── harrenpic.jpg
│   ├── gymsystem.png
│   ├── paradisoWeb.png
│   ├── SnakeHunt.png
│   ├── MonkeyGame.jpg
│   ├── TurboCarWash.jpg
│   ├── Alamatiko.png
│   └── printToBeeSystem.png
Sections Breakdown

Home - Introduction with profile picture and call-to-action
About - Personal background, LinkedIn link, and focus areas
Education - Academic timeline from primary to college (4 cards)
Skills - Technical skills with animated progress bars
Experiences - Leadership roles and extracurricular activities (4 cards)
Projects - Showcase of 7 software development projects with screenshots
GitHub - Dynamically loaded repositories from GitHub API
Achievements - Academic awards and recognitions (timeline style)
Contact - Contact form, social links, and interactive Leaflet map
Feedback - User feedback collection and display system
How to Run the Project

Prerequisites

Modern web browser (Chrome, Firefox, Safari, Edge)
Internet connection for CDN resources
Text editor (VS Code recommended) for modifications
Step 1: Clone or Download

git clone https://github.com/harrenpomada0802-sys/portfolio.git
cd portfolio
Step 2: Open in Browser

Simply open index.html in your preferred browser
For development, use a local server (Live Server extension for VS Code recommended)
Step 3: Configuration (Optional)

EmailJS Setup (For Contact Form)

Create an account at EmailJS
Create an email service and template
Update the service ID and template ID in script.js:
emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    from_name: name,
    from_email: email,
    message: message,
    to_name: "Harren Pomada",
    reply_to: email
})
GitHub API The portfolio automatically loads repositories from:

const githubUsername = "harrenpomada0802-sys";
No API key is required for public repository access.

Responsive Design

The website is fully responsive across all devices:

Breakpoint	Device	Navigation	Layout
> 768px	Desktop	Full menu	Multi-column
481px - 768px	Tablet	Compact menu	Adjusted spacing
< 480px	Mobile	Simplified	Single column
Transaction Feature: Feedback System

The core interactive feature is the Feedback System:

Submission: Any visitor can submit feedback through the form. The system validates inputs and stores the entry with:

Name
Message
Timestamp (automatically added)
Storage: All feedback entries are saved in the browser's LocalStorage, ensuring persistence across sessions without requiring a backend database.

Display: The right panel shows recent feedback entries in reverse chronological order (newest first). Each entry displays:

User's name
Submission time
Feedback message
Moderation: While this version doesn't have admin approval, the feedback system demonstrates:

Data persistence
Real-time updates
Form validation
Error handling
API Endpoints Used

GitHub API (Public)

GET https://api.github.com/users/{username}/repos - Fetches public repositories
EmailJS API

emailjs.send() - Handles contact form submissions
Leaflet.js

L.map() - Renders interactive map
L.tileLayer() - Loads OpenStreetMap tiles
L.marker() - Places location marker
Customization Guide

Colors The color scheme uses purple gradients. Modify in styles.css:

/* Primary gradient */
background: linear-gradient(135deg, #8a2be2, #9333ea, #a855f7);

/* Navigation active state */
color: #a855f7;
Content Update in index.html:

Personal information and bio
Education history
Skills and percentages
Project descriptions and images
Social media links
Particle System Adjust in script.js:

// Particle density (line 28)
const count = Math.floor((this.canvas.width * this.canvas.height) / 15000);

// Mouse interaction radius (line 49)
if (dist < 150) { ... }
Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the issues page.

License

This project is open source and available under the MIT License.

Contact

Email: harrenpomada0802@gmail.com
Facebook: https://www.facebook.com/harrenpomada.1234
GitHub: https://github.com/harrenpomada0802-sys
LinkedIn: https://www.linkedin.com/in/harren-pomada-b9b0583b1
Acknowledgments

EmailJS for email functionality
Leaflet for map integration
OpenStreetMap for map tiles
GitHub API for repository data
All visitors who take time to provide feedback
Built with by Harren Pomada BSIT Student | Aspiring Web Developer