// ===== Mobile Navigation Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ===== Typing Animation =====
const typingText = document.getElementById('typingText');
const phrases = [
  'Specializing in Cybersecurity.',
  'Building scalable web applications.',
  'Automating legacy workflows.',
  'Engineering digital solutions.'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];
  
  if (isDeleting) {
    typingText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 50;
  } else {
    typingText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 100;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }

  setTimeout(typeEffect, typingSpeed);
}

// Initialize typing effect
typeEffect();

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scrollProgress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  scrollProgress.style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ===== Particle Field System (Constellation) =====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouseX = 0;
let mouseY = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.color = '#9ca3af';
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Mouse repulsion effect (subtle)
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < 120) {
      const force = (120 - distance) / 120;
      this.x += (dx / distance) * force * 1;
      this.y += (dy / distance) * force * 1;
    }

    // Wrap around edges
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// Initialize particles - count based on screen size
function getParticleCount() {
  const width = window.innerWidth;
  if (width < 480) return 30;
  if (width < 768) return 40;
  if (width < 1024) return 60;
  return 80;
}

for (let i = 0; i < getParticleCount(); i++) {
  particles.push(new Particle());
}

function drawConstellationLines() {
  const connectionDistance = 120;
  
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < connectionDistance) {
        const opacity = (1 - distance / connectionDistance) * 0.3;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = '#9ca3af';
        ctx.globalAlpha = opacity;
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw constellation lines first (behind particles)
  drawConstellationLines();
  
  // Draw particles on top
  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

// Track mouse position
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// ===== Mouse Reactive Parallax for Blobs =====
const blobs = document.querySelectorAll('.blob');
const blobData = [
  { el: blobs[0], x: 0, y: 0, targetX: 0, targetY: 0 },
  { el: blobs[1], x: 0, y: 0, targetX: 0, targetY: 0 },
  { el: blobs[2], x: 0, y: 0, targetX: 0, targetY: 0 }
];

document.addEventListener('mousemove', (e) => {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  
  blobData.forEach((blob, index) => {
    const factor = (index + 1) * 8;
    blob.targetX = (e.clientX - centerX) / centerX * factor;
    blob.targetY = (e.clientY - centerY) / centerY * factor;
  });
});

function animateBlobs() {
  blobData.forEach(blob => {
    blob.x += (blob.targetX - blob.x) * 0.05;
    blob.y += (blob.targetY - blob.y) * 0.05;
    
    blob.el.style.transform = `translate(${blob.x}px, ${blob.y}px)`;
  });

  requestAnimationFrame(animateBlobs);
}

animateBlobs();

// ===== Scroll Animations (Enhanced) =====
const fadeElements = document.querySelectorAll('.fade-in');
const timelineItems = document.querySelectorAll('.timeline-item');
const sectionTitles = document.querySelectorAll('.section-title');
const skillBadges = document.querySelectorAll('.skill-badge');
const projectCards = document.querySelectorAll('.project-card');

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const fadeObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(el => {
  fadeObserver.observe(el);
});

// Section titles animation
const titleObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      titleObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

sectionTitles.forEach(title => {
  titleObserver.observe(title);
});

// Timeline slide-in animation
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animationPlayState = 'running';
      timelineObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

timelineItems.forEach((item, index) => {
  item.style.opacity = '0';
  item.style.animationPlayState = 'paused';
  item.style.animationDelay = `${index * 0.2}s`;
  timelineObserver.observe(item);
});

// Skill badge stagger animation
const badgeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const badges = entry.target.querySelectorAll('.skill-badge');
      badges.forEach((badge, index) => {
        badge.style.animationDelay = `${index * 0.08}s`;
        badge.classList.add('visible');
      });
      badgeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

// Apply stagger animation to skills container
const skillsContainer = document.querySelector('.skills');
if (skillsContainer) {
  badgeObserver.observe(skillsContainer);
}

// ===== 3D Tilt Effect on Project Cards =====
projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -8;
    const rotateY = (x - centerX) / centerX * 8;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ===== Magnetic Button Effect =====
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== Initialize Skill Badge Visibility =====
skillBadges.forEach(badge => {
  badge.classList.remove('visible');
});

// ===== Projects Data & Render System =====
const projects = [
  {
    title: "HRIS Application",
    description: "Developed custom web interfaces to digitize technical assessment pipelines. Integrated third-party assessment tools via REST APIs and designed custom DocTypes and database schemas to capture granular performance metrics.",
    tags: ["REST APIs", "Database Design", "Web Dev"],
    image: "img/coco-preview.png",
    github: null,
    demo: null
  },
  {
    title: "TruSight: Phishing Detection App",
    description: "Sole architect and full-stack developer for a mobile app empowering users to detect online fraud. Engineered an automated scam detection engine and real-time AI chatbot using Capacitor.js.",
    tags: ["Capacitor.js", "JS/HTML/CSS", "AI Chatbot"],
    image: "img/tru-sight-preview.png",
    github: "https://github.com/menunri/TruSight",
    demo: "https://menunri.github.io/TruSight/"
  },
  {
    title: "Virtual Tours & AI Chatbot App",
    description: "Lead developer for a web app featuring 360-degree virtual tours and a Narrow AI chatbot for Hiyori Suites and others. Optimized database schemas and multi-property booking workflows.",
    tags: ["Electron.js", "Supabase", "Virtual Tours"],
    image: "img/virtual-tour-preview.png",
    github: "https://github.com/menunri/Windsor",
    demo: "https://menunri.github.io/Windsor/#"
  },
  {
    title: "BIBLIOTICA: Online Library System",
    description: "Engineered a comprehensive online library platform with an administrative dashboard, secure checkout pipelines, and a real-time inventory management engine.",
    tags: ["React 18", "Express.js", "PostgreSQL"],
    image: "img/bibliotica-preview.png",
    github: "https://github.com/menunri/bibliotica",
    demo: "https://bibiliotica.vercel.app/"
  },
  {
    title: "Windsor Residence - Inquiry Website",
    description: "A modern inquiry-based website for Windsor Residence where public users can browse rooms and submit inquiries without registration, while administrators can manage rooms and respond to user inquiries.",
    tags: ["React 18", "Vite", "TailwindCSS", "Express.js", "Supabase"],
    image: "img/windsor-inquiry-preview.png",
    github: "https://github.com/windsoradmin0-cmd/Windsor",
    demo: "https://windsor-lilac.vercel.app/"
  }
];

// ===== Project Modal Portal System =====
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.querySelector('.modal-backdrop');

function openProjectModal(project) {
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalTags = document.getElementById('modalTags');
  const modalLinks = document.getElementById('modalLinks');

  // Populate modal content
  modalImage.innerHTML = project.image 
    ? `<img src="${project.image}" alt="${project.title} preview">` 
    : '';
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  
  modalTags.innerHTML = project.tags.map(tag => `<span class="tag glass-tag">${tag}</span>`).join('');
  
  modalLinks.innerHTML = (project.github || project.demo)
    ? `
        ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary glass-btn"><i class="fa-brands fa-github"></i> View Code</a>` : ''}
        ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary glass-btn"><i class="fa-solid fa-external-link"></i> Live Demo</a>` : ''}
      `
    : '';

  // Open modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal event listeners
modalClose.addEventListener('click', closeProjectModal);
modalBackdrop.addEventListener('click', closeProjectModal);

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeProjectModal();
  }
});

function renderProjects() {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;
  
  projectsGrid.innerHTML = projects.map(project => {
    const imageHtml = project.image 
      ? `<div class="project-image"><img src="${project.image}" alt="${project.title} preview" loading="lazy"></div>` 
      : '';
    
    const tagsHtml = project.tags.map(tag => `<span class="tag glass-tag">${tag}</span>`).join('');
    
    return `
      <article class="project-card glass-card" data-project-index="${projects.indexOf(project)}">
        ${imageHtml}
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tags">${tagsHtml}</div>
        </div>
      </article>
    `;
  }).join('');
  
  // Add click handlers to open modal
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const index = parseInt(card.dataset.projectIndex);
      openProjectModal(projects[index]);
    });
  });
  
  // Re-initialize 3D tilt for new cards
  initProjectCardTilt();
}

function initProjectCardTilt() {
  const newCards = document.querySelectorAll('.project-card:not(.tilt-initialized)');
  newCards.forEach(card => {
    card.classList.add('tilt-initialized');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -8;
      const rotateY = (x - centerX) / centerX * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// Render projects on page load
renderProjects();

// ===== Inquiry Form with EmailJS =====
const inquiryForm = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = inquiryForm.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('span');
    const btnIcon = submitBtn.querySelector('i');
    
    // Set loading state
    submitBtn.classList.add('loading');
    btnIcon.className = 'fa-solid fa-spinner';
    btnText.textContent = 'Sending...';
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };
    
    try {
      await emailjs.send('service_9u36zmo', 'template_k3f55vw', formData);
      
      // Success state
      formStatus.className = 'form-status success';
      formStatus.innerHTML = '<i class="fa-solid fa-check-circle"></i> Message sent successfully! I\'ll get back to you soon.';
      inquiryForm.reset();
      
    } catch (error) {
      // Error state
      formStatus.className = 'form-status error';
      formStatus.innerHTML = '<i class="fa-solid fa-exclamation-circle"></i> Oops! Something went wrong. Please try again or email me directly.';
      console.error('EmailJS Error:', error);
    }
    
    // Reset button state
    submitBtn.classList.remove('loading');
    btnIcon.className = 'fa-solid fa-paper-plane';
    btnText.textContent = 'Send Message';
    
    // Clear status message after 5 seconds
    setTimeout(() => {
      formStatus.className = 'form-status';
      formStatus.innerHTML = '';
    }, 5000);
  });
}