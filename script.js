/**
 * Sangadi Chiru Sameera - Portfolio Javascript
 * Premium interactive features and animations.
 */

// --- 1. Configuration ---
const CONFIG = {
  // Contact Form EmailJS Credentials
  // Register at https://www.emailjs.com/ to get your keys
  EMAILJS_PUBLIC_KEY: "YOUR_PUBLIC_KEY",      // Replace with your Public Key
  EMAILJS_SERVICE_ID: "YOUR_SERVICE_ID",      // Replace with your Service ID
  EMAILJS_TEMPLATE_ID: "YOUR_TEMPLATE_ID",    // Replace with your Template ID
  
  // Profile Info
  NAME: "Sangadi Chiru Sameera",
  EMAIL: "sameerasangadi@gmail.com",
  PHONE: "+91 8019140806",
  LOCATION: "Visakhapatnam, Andhra Pradesh",
  CGPA: "9.55",
  LEETCODE_COUNT: "600+"
};

// Initialize EmailJS if key is configured
if (CONFIG.EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({
    publicKey: CONFIG.EMAILJS_PUBLIC_KEY,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all features
  initTheme();
  initMobileMenu();
  initTypingEffect();
  initScrollAnimations();
  initActiveNavLink();
  initStatsCounters();
  initContactForm();
  initResumeDownload();
  initBackToTop();
});

// --- 2. Theme Toggler (Light / Dark Mode) ---
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  
  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
  const currentTheme = savedTheme || (prefersDark ? "dark" : "light");
  
  // Apply theme
  document.documentElement.setAttribute("data-theme", currentTheme);
  
  themeToggle.addEventListener("click", () => {
    const activeTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = activeTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    
    // Subtle button rotation animation on click
    themeToggle.style.transform = "rotate(360deg)";
    setTimeout(() => {
      themeToggle.style.transform = "none";
    }, 300);
  });
}


// --- 3. Mobile Menu Navigation ---
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    // Toggle menu icon state
    if (navLinks.classList.contains("open")) {
      menuBtn.innerHTML = `
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      `;
    } else {
      menuBtn.innerHTML = `
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      `;
    }
  });

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuBtn.innerHTML = `
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        `;
      }
    });
  });
}

// --- 4. Typing Effect for Hero Subtitle ---
function initTypingEffect() {
  const typingTextElement = document.getElementById("typing-text");
  const roles = [
    "MERN Stack Developer",
    "Software Engineer",
    "AI Enthusiast",
    "DevOps Learner",
    "Problem Solver"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Erasing characters
      typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster when erasing
    } else {
      // Typing characters
      typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Standard typing speed
    }

    // Word completely typed
    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing
  if (typingTextElement) {
    type();
  }
}

// --- 5. Scroll Animations (Fade-in on scroll) ---
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll(".animate-on-scroll");
  
  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        
        // Trigger skill progress bars loading inside this section
        if (entry.target.classList.contains("skills")) {
          animateSkillBars();
        }
        
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
}

// Animate the widths of skill bars when section enters viewport
function animateSkillBars() {
  const skillBars = document.querySelectorAll(".skill-bar");
  skillBars.forEach(bar => {
    const targetWidth = bar.getAttribute("data-width");
    bar.style.width = targetWidth;
  });
}

// --- 6. Active Nav Link on Scroll ---
function initActiveNavLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    let currentSectionId = "";
    const scrollPosition = window.scrollY + 100; // Offset for sticky navbar

    // Add scrolled class to navbar
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });
}

// --- 7. Statistics / Achievements Counters ---
function initStatsCounters() {
  const statsSection = document.querySelector(".about");
  const numElements = document.querySelectorAll(".stat-num[data-target]");
  const achievementNums = document.querySelectorAll(".achievement-num[data-target]");
  
  let animated = false;

  const countUp = (element) => {
    const target = parseFloat(element.getAttribute("data-target"));
    const isDecimal = element.getAttribute("data-decimal") === "true";
    const duration = 2000; // Animation duration in milliseconds
    const frameRate = 1000 / 60; // 60 frames per second
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const count = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quadratic function
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * target;

      if (isDecimal) {
        element.textContent = currentValue.toFixed(2);
      } else {
        element.textContent = Math.floor(currentValue);
      }

      if (frame < totalFrames) {
        requestAnimationFrame(count);
      } else {
        element.textContent = isDecimal ? target.toFixed(2) : target;
      }
    };

    count();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        numElements.forEach(el => countUp(el));
        achievementNums.forEach(el => countUp(el));
        animated = true;
      }
    });
  }, { threshold: 0.2 });

  if (statsSection) {
    observer.observe(statsSection);
  }
  
  // Also observe achievements section just in case
  const achievementsSec = document.querySelector(".achievements");
  if (achievementsSec) {
    const achObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          numElements.forEach(el => countUp(el));
          achievementNums.forEach(el => countUp(el));
          animated = true;
        }
      });
    }, { threshold: 0.2 });
    achObserver.observe(achievementsSec);
  }
}

// --- 8. Contact Form Handling ---
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const submitBtn = document.getElementById("submit-btn");
  const inputs = form.querySelectorAll(".form-control");

  // Validate on blur/input
  inputs.forEach(input => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        validateField(input);
      }
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Check Honeypot Field (Bot Prevention)
    const honeypot = document.getElementById("honeypot").value;
    if (honeypot) {
      console.warn("Spam submission detected via Honeypot.");
      showToast("Message sent successfully!", "success"); // Silently ignore bot but show success
      form.reset();
      return;
    }

    // Validate all fields
    let isFormValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      showToast("Please fill out all fields correctly.", "error");
      return;
    }

    // Capture Form Data
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Show loading state
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;

    try {
      if (CONFIG.EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
        // --- Simulated Submission (Demo/Development Mode) ---
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API network latency
        
        console.log("DEMO MODE: Sending email...");
        console.log(`From: ${name} <${email}>`);
        console.log(`Subject: ${subject}`);
        console.log(`Body: ${message}`);
        
        showToast("Message sent successfully (Demo Mode)! To enable real emails, configure script.js.", "success");
      } else {
        // --- Actual EmailJS Integration ---
        const templateParams = {
          from_name: name,
          from_email: email,
          subject: subject,
          message: message,
          reply_to: email
        };

        const result = await emailjs.send(
          CONFIG.EMAILJS_SERVICE_ID,
          CONFIG.EMAILJS_TEMPLATE_ID,
          templateParams
        );

        if (result.status === 200) {
          showToast("Thank you! Your message has been sent successfully.", "success");
        } else {
          throw new Error("EmailJS service rejected submission.");
        }
      }

      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
      showToast("Oops! Failed to send message. Please try again later.", "error");
    } finally {
      // Remove loading state
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    }
  });
}

function validateField(input) {
  const errorElement = document.getElementById(`${input.id}-error`);
  let isValid = true;

  if (input.required && !input.value.trim()) {
    isValid = false;
    if (errorElement) errorElement.textContent = "This field is required.";
  } else if (input.type === "email" && input.value.trim()) {
    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.value.trim())) {
      isValid = false;
      if (errorElement) errorElement.textContent = "Please enter a valid email address.";
    }
  }

  if (isValid) {
    input.classList.remove("invalid");
    if (errorElement) errorElement.style.display = "none";
  } else {
    input.classList.add("invalid");
    if (errorElement) errorElement.style.display = "block";
  }

  return isValid;
}

// --- 9. Toast Notifications ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let icon = "";
  if (type === "success") {
    icon = `
      <svg class="toast-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
    `;
  } else {
    icon = `
      <svg class="toast-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
      </svg>
    `;
  }

  toast.innerHTML = `
    ${icon}
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation frame for CSS sliding transition
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  // Remove toast after 4.5 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4500);
}

// --- 10. Resume Print/Download Generator ---
function initResumeDownload() {
  const downloadBtn = document.getElementById("download-resume-btn");
  const heroDownloadBtn = document.getElementById("hero-resume-btn");

  const generateAndPrintResume = () => {
    // Create a new temporary window with a clean, print-friendly styling of the resume
    const printWindow = window.open("", "_blank", "width=850,height=1100");
    
    const resumeHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Resume - ${CONFIG.NAME}</title>
        <style>
          body {
            font-family: 'Inter', sans-serif;
            color: #1F2937;
            padding: 40px;
            line-height: 1.5;
            background: #fff;
          }
          .header {
            border-bottom: 2px solid #6C63FF;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }
          .name {
            font-size: 28px;
            font-weight: 800;
            margin: 0;
            color: #111827;
          }
          .title {
            font-size: 16px;
            color: #6C63FF;
            font-weight: 600;
            margin: 5px 0 0;
          }
          .contact-info {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            font-size: 13px;
            color: #6B7280;
            margin-top: 10px;
          }
          .contact-info a {
            color: #6B7280;
            text-decoration: none;
          }
          .section {
            margin-bottom: 20px;
          }
          .section-title {
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #111827;
            border-bottom: 1px solid #E5E7EB;
            padding-bottom: 5px;
            margin-bottom: 10px;
          }
          .grid-2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .entry {
            margin-bottom: 12px;
          }
          .entry-header {
            display: flex;
            justify-content: space-between;
            font-weight: 700;
            font-size: 14px;
          }
          .entry-sub {
            font-style: italic;
            color: #4B5563;
            font-size: 13px;
            margin-bottom: 4px;
          }
          .entry-desc {
            font-size: 13px;
            color: #4B5563;
            margin: 0;
            padding-left: 15px;
          }
          .skills-list {
            font-size: 13px;
          }
          .skills-category {
            margin-bottom: 6px;
          }
          .skills-category strong {
            color: #111827;
          }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
      </head>
      <body>
        <div class="header">
          <h1 class="name">${CONFIG.NAME}</h1>
          <p class="title">IT Student | MERN Stack Developer | Aspiring Software Engineer</p>
          <div class="contact-info">
            <span>Email: <a href="mailto:${CONFIG.EMAIL}">${CONFIG.EMAIL}</a></span>
            <span>Phone: ${CONFIG.PHONE}</span>
            <span>Location: ${CONFIG.LOCATION}</span>
            <span>GitHub: github.com/sameera1406</span>
            <span>LinkedIn: linkedin.com/in/sameera-sangadi-1549322b8/</span>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Professional Summary</h2>
          <p style="font-size: 13px; margin: 0; color: #4B5563;">
            Motivated Information Technology engineering student with strong foundations in Data Structures and Algorithms, Computer Networks, and Full Stack Development. Passionate about building scalable applications, workflow automation systems, and AI-powered solutions.
          </p>
        </div>

        <div class="section">
          <h2 class="section-title">Education</h2>
          <div class="entry">
            <div class="entry-header">
              <span>Anil Neerukonda Institute of Technology and Sciences</span>
              <span>Visakhapatnam, AP</span>
            </div>
            <div class="entry-sub">B.Tech in Information Technology | Cumulative CGPA: ${CONFIG.CGPA}/10</div>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Work Experience</h2>
          <div class="entry">
            <div class="entry-header">
              <span>MERN Stack Developer Intern</span>
              <span>June 2025</span>
            </div>
            <div class="entry-sub">Brainovision</div>
            <ul class="entry-desc">
              <li>Developed AI-powered Mental Health Chatbot.</li>
              <li>Built conversational workflows using N8N integration workflows.</li>
              <li>Integrated frontend and backend components and managed chatbot state.</li>
            </ul>
          </div>
          <div class="entry">
            <div class="entry-header">
              <span>Java Developer Intern</span>
              <span>May 2025</span>
            </div>
            <div class="entry-sub">Cognify Tech</div>
            <ul class="entry-desc">
              <li>Built Java backend systems and JDBC integration.</li>
              <li>Developed Employee Management System, Parking Management, and Mini Banking System.</li>
            </ul>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Key Projects</h2>
          <div class="entry">
            <div class="entry-header">
              <span>SpotAndSolve — Civic Issue Reporting Platform</span>
              <span>MERN Stack, Geolocation API</span>
            </div>
            <ul class="entry-desc">
              <li>Implemented user/admin interfaces, geo-tagged image uploads, and community voting system.</li>
            </ul>
          </div>
          <div class="entry">
            <div class="entry-header">
              <span>AI Search Algorithm Visualizer</span>
              <span>Python, Flask, Matplotlib</span>
            </div>
            <ul class="entry-desc">
              <li>Visualized BFS, DFS, IDS, A*, and Minimax simulations dynamically.</li>
            </ul>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Technical Skills</h2>
          <div class="skills-list">
            <div class="skills-category"><strong>Languages:</strong> Java, JavaScript, C, Python (Basics)</div>
            <div class="skills-category"><strong>Frontend:</strong> ReactJS, HTML5, CSS3, ES6 JavaScript</div>
            <div class="skills-category"><strong>Backend & DB:</strong> Node.js, Express.js, MongoDB, MySQL, SQL</div>
            <div class="skills-category"><strong>Tools & automation:</strong> Git, GitHub, N8N, Flask</div>
            <div class="skills-category"><strong>Core CS:</strong> Data Structures & Algorithms, OOP, DBMS, Computer Networks</div>
          </div>
        </div>

        <div class="section">
          <h2 class="section-title">Achievements</h2>
          <ul class="entry-desc" style="margin-bottom:0;">
            <li>Solved ${CONFIG.LEETCODE_COUNT} problems on LeetCode demonstrating algorithmic efficiency.</li>
            <li>Participated in Smart India Hackathon and Technova Hackathon.</li>
            <li>Recognized as a High Academic Performer with a CGPA of 9.55/10.</li>
          </ul>
        </div>
      </body>
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
      </html>
    `;

    printWindow.document.write(resumeHTML);
    printWindow.document.close();
  };

  if (downloadBtn) downloadBtn.addEventListener("click", generateAndPrintResume);
  if (heroDownloadBtn) heroDownloadBtn.addEventListener("click", generateAndPrintResume);
}

// --- 11. Back to Top Button ---
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
