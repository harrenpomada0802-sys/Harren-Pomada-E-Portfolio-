// ============================================
// PARTICLE SYSTEM
// ============================================
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement("canvas");
        this.canvas.id = "particle-canvas";
        this.ctx = this.canvas.getContext("2d");
        this.particles = [];
        this.mouse = { x: 0, y: 0 };

        document.body.prepend(this.canvas);
        this.resize();
        this.init();
        this.animate();

        window.addEventListener("resize", () => this.resize());
        document.addEventListener("mousemove", e => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        const count = Math.floor((this.canvas.width * this.canvas.height) / 15000);
        this.particles = [];
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                hue: 270 + Math.random() * 30
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            const dx = this.mouse.x - p.x;
            const dy = this.mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 150) {
                const force = (150 - dist) / 150;
                p.x -= dx * force * 0.02;
                p.y -= dy * force * 0.02;
                this.ctx.shadowBlur = 20;
                this.ctx.shadowColor = `hsla(${p.hue},80%,60%,${force})`;
            } else {
                this.ctx.shadowBlur = 0;
            }

            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `hsla(${p.hue},70%,70%,${p.opacity})`;
            this.ctx.fill();

            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const d = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (d < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `hsla(280,70%,60%,${0.3 * (1 - d / 100)})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

new ParticleSystem();

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth"
            });
        }
    });
});

// ============================================
// NAVIGATION ACTIVE STATE - FIXED
// ============================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {
    const scrollPos = window.pageYOffset + 150; // Offset for navbar height
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

// Update on scroll
window.addEventListener("scroll", updateActiveNav);

// Update on page load
window.addEventListener("load", updateActiveNav);

// Initial update
updateActiveNav();

// ============================================
// CARD 3D HOVER EFFECT
// ============================================
document.querySelectorAll(
    ".card,.project-card,.education-card,.experience-card,.skill-category,.achievement-content"
).forEach(card => {
    // Skip 3D tilt on cards that contain form inputs — it breaks click targeting
    if (card.querySelector("input, textarea, select, button, form")) return;

    card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.transform =
            `perspective(1000px) rotateX(${(y - r.height / 2) / 30}deg)
             rotateY(${(r.width / 2 - x) / 30}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) scale(1)";
    });
});

// ============================================
// SKILL BAR ANIMATION
// ============================================
const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.querySelectorAll(".skill-progress").forEach(bar => {
                bar.style.width =
                    bar.parentElement.previousElementSibling
                        .querySelector(".skill-percent").textContent;
            });
            skillObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll(".skill-category").forEach(c => skillObserver.observe(c));

// ============================================
// TYPING EFFECT
// ============================================
const subtitle = document.querySelector(".subtitle");
if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = "";
    let i = 0;
    (function type() {
        if (i < text.length) {
            subtitle.textContent += text[i++];
            setTimeout(type, 80);
        }
    })();
}

// ============================================
// CURSOR TRAIL
// ============================================
document.addEventListener("mousemove", e => {
    const t = document.createElement("div");
    t.className = "cursor-trail";
    t.style.left = e.clientX + "px";
    t.style.top = e.clientY + "px";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 500);
});

// ============================================
// CONTACT FORM WITH EMAILJS
// ============================================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const btn = contactForm.querySelector(".btn");

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        btn.textContent = "Sending...";
        btn.disabled = true;

        emailjs.send("service_bjbustc", "template_yr8pr6q", {
            from_name: name,
            from_email: email,
            message: message,
            to_name: "Harren Pomada",
            reply_to: email
        }).then(
            (response) => {
                console.log("✅ EmailJS Success:", response);
                showSuccess("Message sent successfully! ✈️");
                contactForm.reset();
                btn.textContent = "Send Message ✈️";
                btn.disabled = false;
            },
            (error) => {
                console.error("❌ EmailJS Error details:", JSON.stringify(error));
                // Show specific error info to help debug
                const errMsg = error.text || error.message || JSON.stringify(error);
                console.error("Error message:", errMsg);

                // User-friendly message based on error type
                if (errMsg.includes("service") || error.status === 400) {
                    showError("EmailJS Service ID is incorrect. Check your EmailJS dashboard.");
                } else if (errMsg.includes("template") || error.status === 404) {
                    showError("EmailJS Template ID is incorrect. Check your EmailJS dashboard.");
                } else if (errMsg.includes("Public Key") || errMsg.includes("user_id") || error.status === 401) {
                    showError("EmailJS Public Key is incorrect. Check your EmailJS dashboard.");
                } else {
                    showError("Failed to send. Check console (F12) for details.");
                }

                btn.textContent = "Send Message ✈️";
                btn.disabled = false;
            }
        );
    });
}

// ============================================
// SUCCESS MESSAGE
// ============================================
function showSuccess(text) {
    const msg = document.createElement("div");
    msg.className = "form-success-message show";
    msg.textContent = "✓ " + text;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 4000);
}

function showError(text) {
    const msg = document.createElement("div");
    msg.className = "form-success-message show";
    msg.style.background = "linear-gradient(135deg, rgba(220,38,38,0.9), rgba(185,28,28,0.9))";
    msg.style.boxShadow = "0 8px 32px rgba(220,38,38,0.4)";
    msg.textContent = "✗ " + text;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 5000);
}

// ============================================
// HELP BUTTON
// ============================================
const helpBtn = document.querySelector(".help-btn");
if (helpBtn) {
    helpBtn.addEventListener("click", () => {
        const tip = document.createElement("div");
        tip.className = "help-tooltip show";
        tip.innerHTML = `
            <strong>Welcome! ✨</strong><br><br>
            • Use the navigation menu<br>
            • Hover cards for effects<br>
            • Contact me anytime
        `;
        document.body.appendChild(tip);
        setTimeout(() => tip.remove(), 5000);
    });
}

// ============================================
// FEEDBACK SYSTEM
// ============================================
function loadFeedback() {
    const feedbackList = document.getElementById("feedbackList");
    if (!feedbackList) return;

    try {
        const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
        
        if (feedbacks.length === 0) {
            feedbackList.innerHTML = '<p style="color:#9ca3af; text-align:center; padding:20px;">No feedback yet. Be the first to share!</p>';
        } else {
            feedbackList.innerHTML = feedbacks.map(f => `
                <div class="feedback-item">
                    <strong>${escapeHtml(f.name)}</strong>
                    <small style="color:#9ca3af; display:block; margin-top:5px;">${escapeHtml(f.time || 'Just now')}</small>
                    <p style="margin-top:10px;">${escapeHtml(f.message)}</p>
                </div>
            `).join("");
        }
    } catch (error) {
        console.error("Error loading feedback:", error);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function submitFeedback(e) {
    e.preventDefault();
    e.stopPropagation();

    const fbName = document.getElementById("fbName");
    const fbMessage = document.getElementById("fbMessage");
    const btn = document.getElementById("fbSubmit");
    
    if (!fbName || !fbMessage) return;

    const name = fbName.value.trim();
    const message = fbMessage.value.trim();

    if (!name || !message) {
        alert("Please fill in all fields.");
        return;
    }

    try {
        const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
        feedbacks.unshift({ 
            name, 
            message,
            time: new Date().toLocaleString()
        });
        localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

        fbName.value = "";
        fbMessage.value = "";
        loadFeedback();
        showSuccess("Feedback submitted!");
    } catch (error) {
        console.error("Error saving feedback:", error);
        alert("Could not save feedback. Please try again.");
    }
}

function initFeedbackSystem() {
    const feedbackForm = document.getElementById("feedbackForm");
    if (feedbackForm) {
        // Remove any existing listeners by using a named handler on the element
        feedbackForm.onsubmit = submitFeedback;
    }
    loadFeedback();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFeedbackSystem);
} else {
    initFeedbackSystem();
}

// ============================================
// GITHUB API INTEGRATION
// ============================================
const githubUsername = "harrenpomada0802-sys"; // Your GitHub username

async function loadGitHubRepos() {
    const loading = document.getElementById("githubLoading");
    const empty = document.getElementById("githubEmpty");
    const error = document.getElementById("githubError");
    const repoList = document.getElementById("repoList");

    try {
        console.log("🔄 Fetching GitHub repos...");
        
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const repos = await response.json();
        console.log(`✅ Found ${repos.length} repos`);

        // Hide loading
        if (loading) loading.style.display = "none";

        // Show empty state if no repos
        if (repos.length === 0) {
            if (empty) empty.style.display = "block";
            return;
        }

        // Sort by stars, then by date
        repos.sort((a, b) => {
            const starDiff = b.stargazers_count - a.stargazers_count;
            if (starDiff !== 0) return starDiff;
            return new Date(b.updated_at) - new Date(a.updated_at);
        });

        // Display repos
        repoList.innerHTML = repos.slice(0, 6).map(repo => `
            <div class="project-card">
                <div class="project-content">
                    <h3 class="project-title">${escapeHtml(repo.name)}</h3>
                    <p class="project-description">
                        ${escapeHtml(repo.description || "No description provided.")}
                    </p>
                    <div style="display: flex; gap: 15px; margin-bottom: 15px; color: #9ca3af; font-size: 0.9em;">
                        <span>⭐ ${repo.stargazers_count}</span>
                        <span>🍴 ${repo.forks_count}</span>
                        ${repo.language ? `<span>📝 ${escapeHtml(repo.language)}</span>` : ''}
                    </div>
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn">
                        View on GitHub →
                    </a>
                </div>
            </div>
        `).join("");

        console.log("✅ GitHub repos displayed");

    } catch (err) {
        console.error("❌ GitHub API Error:", err);
        if (loading) loading.style.display = "none";
        if (error) {
            error.style.display = "block";
            const errorMsg = error.querySelector(".error-message");
            if (errorMsg) errorMsg.textContent = `Unable to load repositories. ${err.message}`;
        }
    }
}

// Load GitHub repos when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadGitHubRepos);
} else {
    loadGitHubRepos();
}