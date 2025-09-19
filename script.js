// ==================== GLOBAL VARIABLES ====================
let currentTheme = 'light';
let typingInterval;
let isScrolling = false;

// ==================== THEME MANAGEMENT ====================
class ThemeManager {
  constructor() {
    this.themeToggle = document.getElementById('themeToggle');
    this.init();
  }

  init() {
    // Check for saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    this.setTheme(savedTheme);
    
    // Add event listener
    this.themeToggle.addEventListener('click', () => this.toggleTheme());
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update button icon
    const icon = this.themeToggle.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    
    // Update theme toggle button with smooth animation
    this.themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
      this.themeToggle.style.transform = 'scale(1)';
    }, 150);
    
    // Update hamburger menu colors to match theme
    this.updateHamburgerTheme();
  }

  updateHamburgerTheme() {
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(span => {
        span.style.background = 'var(--text-primary)';
      });
    }
  }

  toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }
}

// ==================== NAVIGATION ====================
class Navigation {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger');
    this.navMenu = document.getElementById('navMenu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.sections = document.querySelectorAll('section[id]');
    
    this.init();
  }

  init() {
    // Hamburger menu toggle
    this.hamburger.addEventListener('click', () => this.toggleMobileMenu());
    this.hamburger.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.toggleMobileMenu();
    });
    
    // Close mobile menu when clicking on links
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMobileMenu());
    });
    
    // Smooth scrolling for navigation links
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => this.handleNavClick(e));
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.navbar.contains(e.target) && this.navMenu.classList.contains('active')) {
        this.closeMobileMenu();
      }
    });
    
    // Navbar scroll effect with throttling
    window.addEventListener('scroll', Utils.throttle(() => this.handleScroll(), 16));
    
    // Update active nav link on scroll
    window.addEventListener('scroll', Utils.throttle(() => this.updateActiveNavLink(), 100));
  }

  toggleMobileMenu() {
    this.navMenu.classList.toggle('active');
    this.hamburger.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (this.navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
      // Add backdrop blur effect
      document.body.style.backdropFilter = 'blur(5px)';
    } else {
      document.body.style.overflow = '';
      document.body.style.backdropFilter = '';
    }
    
    // Animate hamburger with improved transitions
    const spans = this.hamburger.querySelectorAll('span');
    if (this.hamburger.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      spans[0].style.background = 'var(--accent-primary)';
      spans[1].style.opacity = '0';
      spans[1].style.transform = 'scaleX(0)';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
      spans[2].style.background = 'var(--accent-primary)';
    } else {
      spans[0].style.transform = 'none';
      spans[0].style.background = 'var(--text-primary)';
      spans[1].style.opacity = '1';
      spans[1].style.transform = 'scaleX(1)';
      spans[2].style.transform = 'none';
      spans[2].style.background = 'var(--text-primary)';
    }
  }

  closeMobileMenu() {
    this.navMenu.classList.remove('active');
    this.hamburger.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.backdropFilter = '';
    
    const spans = this.hamburger.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[0].style.background = 'var(--text-primary)';
    spans[1].style.opacity = '1';
    spans[1].style.transform = 'scaleX(1)';
    spans[2].style.transform = 'none';
    spans[2].style.background = 'var(--text-primary)';
  }

  handleNavClick(e) {
    e.preventDefault();
    const href = e.target.getAttribute('href');
    
    if (href.startsWith('#')) {
      const targetSection = document.querySelector(href);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - this.navbar.offsetHeight;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }
  }

  handleScroll() {
    if (isScrolling) return;
    
    isScrolling = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      
      // Add/remove scrolled class
      if (scrollY > 50) {
        this.navbar.classList.add('scrolled');
      } else {
        this.navbar.classList.remove('scrolled');
      }
      
      isScrolling = false;
    });
  }

  updateActiveNavLink() {
    let current = '';
    
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop - this.navbar.offsetHeight - 100;
      const sectionHeight = section.offsetHeight;
      
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    this.navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
}

// ==================== TYPING ANIMATION ====================
class TypingAnimation {
  constructor() {
    this.typingElement = document.getElementById('typingText');
    this.words = [
      'digital experiences',
      'scalable applications',
      'innovative solutions',
      'user interfaces',
      'web applications',
      'modern websites'
    ];
    this.currentWordIndex = 0;
    this.currentCharIndex = 0;
    this.isDeleting = false;
    
    this.init();
  }

  init() {
    if (this.typingElement) {
      this.type();
    }
  }

  type() {
    const currentWord = this.words[this.currentWordIndex];
    
    if (this.isDeleting) {
      this.typingElement.textContent = currentWord.substring(0, this.currentCharIndex - 1);
      this.currentCharIndex--;
    } else {
      this.typingElement.textContent = currentWord.substring(0, this.currentCharIndex + 1);
      this.currentCharIndex++;
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.currentCharIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
      typeSpeed = 500; // Pause before next word
    }

    typingInterval = setTimeout(() => this.type(), typeSpeed);
  }
}

// ==================== CODE EDITOR ANIMATION ====================
class CodeEditorAnimation {
  constructor() {
    this.codeElement = document.getElementById('codeContent');
    this.lineNumbersElement = document.getElementById('lineNumbers');
    this.codeLines = [
      'const developer = {',
      '  name: "Aryan Bhattarai",',
      '  skills: ["React", "Node.js", "Python"],',
      '  passion: "Building amazing web apps",',
      '  currentlyLearning: "AI & Machine Learning",',
      '  motto: "Clean code, great UX",',
      '  contact: {',
      '    email: "aryan@example.com",',
      '    location: "Nepal"',
      '  }',
      '};',
      '',
      'developer.code();'
    ];
    
    this.init();
  }

  init() {
    if (this.codeElement && this.lineNumbersElement) {
      this.setupLineNumbers();
      this.animateCode();
    }
  }

  setupLineNumbers() {
    const lineNumbers = this.codeLines.map((_, index) => index + 1).join('\n');
    this.lineNumbersElement.textContent = lineNumbers;
  }

  animateCode() {
    let currentLine = 0;
    const animateNextLine = () => {
      if (currentLine < this.codeLines.length) {
        const existingCode = this.codeElement.textContent;
        const newLine = currentLine === 0 ? this.codeLines[currentLine] : '\n' + this.codeLines[currentLine];
        
        this.codeElement.textContent = existingCode + newLine;
        currentLine++;
        
        setTimeout(animateNextLine, 300);
      }
    };
    
    // Start animation after hero loads
    setTimeout(animateNextLine, 1500);
  }
}

// ==================== SCROLL ANIMATIONS ====================
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.animateCounters();
    this.animateSkillBars();
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          
          // Trigger specific animations
          if (entry.target.classList.contains('highlight-number')) {
            this.animateCounter(entry.target);
          }
          
          if (entry.target.classList.contains('skill-progress')) {
            this.animateSkillBar(entry.target);
          }
        }
      });
    }, this.observerOptions);

    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll(
      '.about-card, .highlight-item, .skill-category, .project-card, .timeline-item'
    );
    
    elementsToAnimate.forEach(el => observer.observe(el));
  }

  animateCounters() {
    const counters = document.querySelectorAll('.highlight-number');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });

    counters.forEach(counter => observer.observe(counter));
  }

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 100;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        element.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateSkillBar(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });

    skillBars.forEach(bar => observer.observe(bar));
  }

  animateSkillBar(element) {
    const width = element.getAttribute('data-width');
    setTimeout(() => {
      element.style.width = width;
    }, 200);
  }
}

// ==================== PROJECT FILTERING ====================
class ProjectFilter {
  constructor() {
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.projectCards = document.querySelectorAll('.project-card');
    
    this.init();
  }

  init() {
    this.filterButtons.forEach(button => {
      button.addEventListener('click', (e) => this.handleFilterClick(e));
    });
  }

  handleFilterClick(e) {
    const filter = e.target.getAttribute('data-filter');
    
    // Update active button
    this.filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter projects
    this.filterProjects(filter);
  }

  filterProjects(filter) {
    this.projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 100);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }
}

// ==================== FORM HANDLING ====================
class ContactForm {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      
      // Add input validation
      this.setupValidation();
    }
  }

  setupValidation() {
    const inputs = this.form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearErrors(input));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    // Remove existing error
    this.clearErrors(field);
    
    // Validation rules
    if (field.hasAttribute('required') && !value) {
      this.showError(field, `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`);
      return false;
    }
    
    if (fieldName === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        this.showError(field, 'Please enter a valid email address');
        return false;
      }
    }
    
    return true;
  }

  showError(field, message) {
    field.style.borderColor = '#ef4444';
    
    // Create error message if it doesn't exist
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('span');
      errorElement.className = 'error-message';
      errorElement.style.color = '#ef4444';
      errorElement.style.fontSize = '0.875rem';
      errorElement.style.marginTop = '0.25rem';
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  }

  clearErrors(field) {
    field.style.borderColor = '';
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
      errorElement.remove();
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const inputs = this.form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    if (!isValid) {
      this.showNotification('Please fix the errors above', 'error');
      return;
    }
    
    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    submitBtn.disabled = true;
    
    try {
      // Simulate form submission (replace with actual API call)
      await this.simulateFormSubmission();
      
      // Reset form
      this.form.reset();
      this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
      
    } catch (error) {
      this.showNotification('Failed to send message. Please try again.', 'error');
    } finally {
      // Reset loading state
      btnText.style.display = 'inline';
      btnLoading.style.display = 'none';
      submitBtn.disabled = false;
    }
  }

  simulateFormSubmission() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(), 2000);
    });
  }

  showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
      position: fixed;
      top: 2rem;
      right: 2rem;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 0.75rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease-in-out;
      max-width: 400px;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }
}

// ==================== GREETING PERSONALIZATION ====================
class GreetingPersonalization {
  constructor() {
    this.greetingElement = document.getElementById('greeting');
    this.init();
  }

  init() {
    if (this.greetingElement) {
      this.updateGreeting();
    }
  }

  updateGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Hello, World! 👋';
    
    if (hour < 12) {
      greeting = 'Good Morning! ☀️';
    } else if (hour < 17) {
      greeting = 'Good Afternoon! 🌤️';
    } else if (hour < 22) {
      greeting = 'Good Evening! 🌅';
    } else {
      greeting = 'Good Night! 🌙';
    }
    
    this.greetingElement.textContent = greeting;
  }
}

// ==================== PERFORMANCE OPTIMIZATION ====================
class PerformanceOptimizer {
  constructor() {
    this.init();
  }

  init() {
    this.lazyLoadImages();
    this.preloadCriticalResources();
    this.optimizeForMobile();
  }

  lazyLoadImages() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }

  preloadCriticalResources() {
    // Preload fonts
    const fontUrls = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap'
    ];

    fontUrls.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'style';
      link.href = url;
      document.head.appendChild(link);
    });
  }

  optimizeForMobile() {
    // Detect mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // Reduce animation complexity on mobile
      document.documentElement.style.setProperty('--transition-fast', '0.1s ease-in-out');
      document.documentElement.style.setProperty('--transition-normal', '0.2s ease-in-out');
      document.documentElement.style.setProperty('--transition-slow', '0.3s ease-in-out');
      
      // Optimize scroll performance
      document.body.style.webkitOverflowScrolling = 'touch';
      
      // Reduce motion for better performance
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-fast', '0s');
        document.documentElement.style.setProperty('--transition-normal', '0s');
        document.documentElement.style.setProperty('--transition-slow', '0s');
      }
    }
  }
}

// ==================== ANALYTICS & TRACKING ====================
class AnalyticsTracker {
  constructor() {
    this.init();
  }

  init() {
    this.trackPageView();
    this.trackInteractions();
    this.trackScrollDepth();
  }

  trackPageView() {
    // Simulate analytics tracking
    console.log('Page view tracked:', window.location.pathname);
  }

  trackInteractions() {
    // Track button clicks
    document.querySelectorAll('.btn, .project-link, .social-links a').forEach(element => {
      element.addEventListener('click', (e) => {
        const action = e.target.textContent || e.target.getAttribute('aria-label') || 'Unknown';
        console.log('Interaction tracked:', action);
      });
    });

    // Track form submissions
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      form.addEventListener('submit', () => {
        console.log('Form submission tracked:', form.id || 'Unknown form');
      });
    });
  }

  trackScrollDepth() {
    let maxScroll = 0;
    const trackingPoints = [25, 50, 75, 100];
    const trackedPoints = new Set();

    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      
      maxScroll = Math.max(maxScroll, scrollPercent);
      
      trackingPoints.forEach(point => {
        if (scrollPercent >= point && !trackedPoints.has(point)) {
          trackedPoints.add(point);
          console.log(`Scroll depth tracked: ${point}%`);
        }
      });
    });
  }
}

// ==================== ACCESSIBILITY ENHANCEMENTS ====================
class AccessibilityEnhancements {
  constructor() {
    this.init();
  }

  init() {
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupReducedMotion();
  }

  setupKeyboardNavigation() {
    // Skip to main content
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.className = 'skip-link sr-only';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 6px;
      background: var(--accent-primary);
      color: white;
      padding: 8px;
      border-radius: 4px;
      text-decoration: none;
      z-index: 1000;
      transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  setupFocusManagement() {
    // Trap focus in mobile menu when open
    const navMenu = document.getElementById('navMenu');
    const focusableElements = 'a, button, input, textarea, select';
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        const navigation = new Navigation();
        navigation.closeMobileMenu();
      }
    });
  }

  setupReducedMotion() {
    // Check for reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.style.setProperty('--transition-fast', '0s');
      document.documentElement.style.setProperty('--transition-normal', '0s');
      document.documentElement.style.setProperty('--transition-slow', '0s');
    }
  }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  new ThemeManager();
  new Navigation();
  new TypingAnimation();
  new CodeEditorAnimation();
  new ScrollAnimations();
  new ProjectFilter();
  new ContactForm();
  new GreetingPersonalization();
  new PerformanceOptimizer();
  new AnalyticsTracker();
  new AccessibilityEnhancements();

  // Add loading complete class
  document.body.classList.add('loaded');
  
  // Show page after critical resources load
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// ==================== ERROR HANDLING ====================
window.addEventListener('error', (e) => {
  console.error('JavaScript error:', e.error);
  // In production, you might want to send this to an error tracking service
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
  // In production, you might want to send this to an error tracking service
});

// ==================== SERVICE WORKER REGISTRATION ====================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered: ', registration);
      })
      .catch((registrationError) => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// ==================== UTILITY FUNCTIONS ====================
const Utils = {
  // Debounce function for performance
  debounce: (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function for scroll events
  throttle: (func, limit) => {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  },

  // Smooth scroll polyfill for older browsers
  smoothScrollTo: (element, duration = 1000) => {
    const targetPosition = element.offsetTop - document.querySelector('.navbar').offsetHeight;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ThemeManager,
    Navigation,
    TypingAnimation,
    CodeEditorAnimation,
    ScrollAnimations,
    ProjectFilter,
    ContactForm,
    Utils
  };
}
