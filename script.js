document.addEventListener('DOMContentLoaded', () => {
  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Hamburger Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    hamburger.classList.toggle('active');
  });

  // Close menu when clicking a link
  const links = document.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      hamburger.classList.remove('active');
    });
  });

  // --- Active Nav Link Highlighting on Scroll ---
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href').substring(1);
      if (href === current) {
        item.classList.add('active');
      }
    });
  });

  // --- Soft Micro-interactions / Sparkles / Orbs Effect ---
  // Generate random dots on the cover background to make it look alive
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = `${Math.random() * 8 + 4}px`;
      particle.style.height = particle.style.width;
      particle.style.background = 'rgba(0, 80, 255, 0.08)';
      particle.style.borderRadius = '50%';
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.top = `${Math.random() * 100}vh`;
      particle.style.pointerEvents = 'none';
      
      // Random animation values
      const duration = Math.random() * 10 + 10;
      const delay = Math.random() * 5;
      particle.style.animation = `floatParticle ${duration}s infinite ease-in-out alternate`;
      particle.style.animationDelay = `${delay}s`;
      
      particlesContainer.appendChild(particle);
    }
  }
});

// Particle Float Keyframe injection dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes floatParticle {
    0% {
      transform: translateY(0) scale(1);
      opacity: 0.2;
    }
    50% {
      opacity: 0.6;
    }
    100% {
      transform: translateY(-80px) scale(1.2);
      opacity: 0.1;
    }
  }
`;
document.head.appendChild(styleSheet);
