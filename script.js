// Navigation and Scroll Effects
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all features
  initNavigation();
  initScrollEffects();
  initAnimations();
  initInteractiveFeatures();
  initFloatingCards();
  
  console.log('Remote Work Revolution website loaded successfully!');
});

// Navigation functionality
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (!navbar || !hamburger || !navMenu) return;

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Smooth scrolling for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Scroll effects and active navigation
function initScrollEffects() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const hero = document.querySelector('.hero');

  // Update active nav link on scroll
  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 100) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Parallax effect for hero section
    if (hero) {
      const scrolled = window.pageYOffset;
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
}

// Animation and intersection observer
function initAnimations() {
  // Simple AOS (Animate On Scroll) implementation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, observerOptions);

  // Observe all elements with data-aos attribute
  document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
  });

  // Add loading animation
  window.addEventListener('load', function() {
    document.body.classList.add('loaded');
  });
}

// Interactive features
function initInteractiveFeatures() {
  // CTA button animation
  const ctaButton = document.querySelector('.cta-button');
  if (ctaButton) {
    ctaButton.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    ctaButton.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });

    // Add click effect
    ctaButton.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'translateY(-2px) scale(1.05)';
      }, 150);
    });
  }

  // Add click effects to cards
  const cards = document.querySelectorAll('.benefit-card, .tech-card, .podcast-card');
  cards.forEach(card => {
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });

  // Audio player enhancements
  const audioPlayers = document.querySelectorAll('audio');
  audioPlayers.forEach(audio => {
    audio.addEventListener('play', function() {
      this.parentElement.classList.add('playing');
    });
    
    audio.addEventListener('pause', function() {
      this.parentElement.classList.remove('playing');
    });
  });

  // Add typing effect to hero title (optional)
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && false) { // Set to true to enable typing effect
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }
    typeWriter();
  }
}

// Enhanced floating cards interaction
function initFloatingCards() {
  const floatingCards = document.querySelectorAll('.floating-card');
  
  if (floatingCards.length === 0) return;

  floatingCards.forEach((card) => {
    // Add click interaction
    card.addEventListener('click', function() {
      const originalTransform = this.style.transform;
      this.style.animationPlayState = 'paused';
      this.style.transform = 'scale(1.2)';
      this.style.zIndex = '10';
      
      setTimeout(() => {
        this.style.animationPlayState = 'running';
        this.style.transform = originalTransform;
        this.style.zIndex = '';
      }, 1000);
    });
    
    // Add mouse enter/leave effects
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = '5';
    });
    
    card.addEventListener('mouseleave', function() {
      if (!this.style.animationPlayState || this.style.animationPlayState !== 'paused') {
        this.style.zIndex = '';
      }
    });
  });
  
  // Random slight movement for more natural feel
  let animationInterval = setInterval(() => {
    floatingCards.forEach(card => {
      if (card.style.animationPlayState !== 'paused') {
        const randomX = (Math.random() - 0.5) * 8;
        const randomY = (Math.random() - 0.5) * 8;
        const currentTransform = card.style.transform;
        card.style.transform = `${currentTransform} translate(${randomX}px, ${randomY}px)`;
        
        setTimeout(() => {
          card.style.transform = currentTransform;
        }, 2000);
      }
    });
  }, 5000);

  // Clean up interval on page unload
  window.addEventListener('beforeunload', () => {
    clearInterval(animationInterval);
  });
}

// Error handling for missing elements
window.addEventListener('error', function(e) {
  console.warn('Script error:', e.error);
});

// Export functions for potential module use (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initNavigation,
    initScrollEffects,
    initAnimations,
    initInteractiveFeatures,
    initFloatingCards
  };
}// Audio segment management
function initAudioSegments() {
  const audioPlayers = document.querySelectorAll('.audio-player');
  
  // Time display updates
  audioPlayers.forEach(audio => {
    audio.addEventListener('loadedmetadata', function() {
      const duration = this.duration;
      const timeDisplay = this.nextElementSibling;
      if (timeDisplay && timeDisplay.classList.contains('audio-time')) {
        const durationText = formatTime(duration);
        timeDisplay.querySelector('span').textContent = `0:00 / ${durationText}`;
      }
    });
    
    audio.addEventListener('timeupdate', function() {
      const timeDisplay = this.nextElementSibling;
      if (timeDisplay && timeDisplay.classList.contains('audio-time')) {
        const currentTime = formatTime(this.currentTime);
        const duration = formatTime(this.duration);
        timeDisplay.querySelector('span').textContent = `${currentTime} / ${duration}`;
      }
    });
    
    audio.addEventListener('play', function() {
      this.parentElement.classList.add('playing');
      // Pause other audio players
      audioPlayers.forEach(otherAudio => {
        if (otherAudio !== this && !otherAudio.paused) {
          otherAudio.pause();
          otherAudio.parentElement.classList.remove('playing');
        }
      });
    });
    
    audio.addEventListener('pause', function() {
      this.parentElement.classList.remove('playing');
    });
  });
}

// Format time helper function
function formatTime(seconds) {
  if (isNaN(seconds)) return '0:00';
  
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Video enhancements
function initVideoPlayer() {
  const video = document.querySelector('.custom-video');
  if (video) {
    video.addEventListener('play', function() {
      console.log('Video started playing');
    });
    
    video.addEventListener('ended', function() {
      console.log('Video completed');
    });
  }
}

// Update your DOMContentLoaded to include these
document.addEventListener('DOMContentLoaded', function() {
  initAudioSegments();
  initVideoPlayer();
  // ... your existing code
});