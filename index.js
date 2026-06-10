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