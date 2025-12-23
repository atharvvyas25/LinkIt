// Configuration Data
const config = {
  profile: {
    name: "Sarah Martinez",
    role: "UX Designer & Product Strategist",
    value: "Helping tech companies create intuitive, user-centered digital experiences",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face"
  },
  
  services: [
    {
      title: "Product Design Sprint",
      description: "Complete MVP design in 2 weeks with user research, wireframes, and high-fidelity prototypes.",
      outcome: "Launch-ready product design",
      icon: "🚀",
      url: "https://calendly.com/sarahmartinez/design-sprint",
      featured: true
    },
    {
      title: "Design System Setup",
      description: "Scalable component library and design tokens for growing teams and consistent user experiences.",
      outcome: "Faster development cycles",
      icon: "🎨",
      url: "https://calendly.com/sarahmartinez/design-system",
      featured: false
    },
    {
      title: "UX Audit & Strategy",
      description: "Comprehensive analysis of your current product with actionable recommendations for improvement.",
      outcome: "Clear roadmap for better UX",
      icon: "🔍",
      url: "https://calendly.com/sarahmartinez/ux-audit",
      featured: false
    },
    {
      title: "1:1 Strategy Call",
      description: "60-minute consultation to discuss your product challenges and explore design solutions.",
      outcome: "Strategic clarity & next steps",
      icon: "💡",
      url: "https://calendly.com/sarahmartinez/strategy",
      featured: false
    }
  ],
  
  proofItems: [
    {
      title: "SaaS Dashboard",
      metric: "40% ↑ engagement",
      icon: "📊",
      image: "dashboard"
    },
    {
      title: "Mobile App",
      metric: "4.8★ rating",
      icon: "📱",
      image: "mobile"
    },
    {
      title: "E-commerce",
      metric: "25% ↑ conversion",
      icon: "🛒",
      image: "ecommerce"
    },
    {
      title: "Design System",
      metric: "50+ components",
      icon: "🎯",
      image: "system"
    }
  ],
  
  projects: [
    {
      title: "FinTech Dashboard Redesign",
      description: "Complete UX overhaul for a B2B financial platform serving 10,000+ users daily.",
      tag: "SaaS",
      icon: "💳",
      url: "https://sarahmartinez.design/case-study-fintech"
    },
    {
      title: "Healthcare Mobile App",
      description: "Patient management system with telemedicine features and HIPAA compliance.",
      tag: "Mobile",
      icon: "🏥",
      url: "https://sarahmartinez.design/case-study-healthcare"
    },
    {
      title: "E-learning Platform",
      description: "Interactive learning experience with progress tracking and gamification elements.",
      tag: "EdTech",
      icon: "📚",
      url: "https://sarahmartinez.design/case-study-edtech"
    }
  ],
  
  contact: [
    {
      title: "WhatsApp",
      subtitle: "Quick chat",
      icon: "💬",
      url: "https://wa.me/1234567890"
    },
    {
      title: "Email",
      subtitle: "hello@sarahmartinez.design",
      icon: "📧",
      url: "mailto:hello@sarahmartinez.design"
    },
    {
      title: "LinkedIn",
      subtitle: "Professional network",
      icon: "💼",
      url: "https://linkedin.com/in/sarahmartinez"
    },
    {
      title: "Dribbble",
      subtitle: "Design portfolio",
      icon: "🎨",
      url: "https://dribbble.com/sarahmartinez"
    }
  ]
};

// DOM Elements
const elements = {
  heroName: document.getElementById('heroName'),
  heroRole: document.getElementById('heroRole'),
  heroValue: document.getElementById('heroValue'),
  profileImage: document.getElementById('profileImage'),
  servicesGrid: document.getElementById('servicesGrid'),
  proofGrid: document.getElementById('proofGrid'),
  projectsGrid: document.getElementById('projectsGrid'),
  contactGrid: document.getElementById('contactGrid'),
  ctaButton: document.getElementById('ctaButton'),
  floatingAction: document.getElementById('floatingAction'),
  bottomNav: document.getElementById('bottomNav'),
  menuBtn: document.getElementById('menuBtn'),
  menuOverlay: document.getElementById('menuOverlay'),
  menuClose: document.getElementById('menuClose')
};

// Initialize Application
function init() {
  loadProfile();
  loadServices();
  loadProofItems();
  loadProjects();
  loadContact();
  setupNavigation();
  setupHamburgerMenu();
  setupCTAActions();
  setupFooterTracking();
  addAnimations();
}

// Load Profile Information
function loadProfile() {
  elements.heroName.textContent = config.profile.name;
  elements.heroRole.textContent = config.profile.role;
  elements.heroValue.textContent = config.profile.value;
  elements.profileImage.src = config.profile.image;
  elements.profileImage.alt = config.profile.name;
}

// Load Services
function loadServices() {
  elements.servicesGrid.innerHTML = '';
  
  config.services.forEach(service => {
    const serviceCard = document.createElement('a');
    serviceCard.href = service.url;
    serviceCard.className = `service-card ${service.featured ? 'featured' : ''}`;
    serviceCard.target = '_blank';
    serviceCard.rel = 'noopener noreferrer';
    
    serviceCard.innerHTML = `
      <div class="service-header">
        <div class="service-icon">${service.icon}</div>
        <div class="service-title">${service.title}</div>
      </div>
      <div class="service-description">${service.description}</div>
      <div class="service-outcome">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${service.outcome}
      </div>
    `;
    
    elements.servicesGrid.appendChild(serviceCard);
  });
}

// Load Proof Items
function loadProofItems() {
  elements.proofGrid.innerHTML = '';
  
  config.proofItems.forEach(item => {
    const proofItem = document.createElement('div');
    proofItem.className = 'proof-item';
    
    proofItem.innerHTML = `
      <div class="proof-image">${item.icon}</div>
      <div class="proof-title">${item.title}</div>
      <div class="proof-metric">${item.metric}</div>
    `;
    
    elements.proofGrid.appendChild(proofItem);
  });
}

// Load Projects
function loadProjects() {
  elements.projectsGrid.innerHTML = '';
  
  config.projects.forEach(project => {
    const projectCard = document.createElement('a');
    projectCard.href = project.url;
    projectCard.className = 'project-card';
    projectCard.target = '_blank';
    projectCard.rel = 'noopener noreferrer';
    
    projectCard.innerHTML = `
      <div class="project-image">
        <div class="project-tag">${project.tag}</div>
        ${project.icon}
      </div>
      <div class="project-content">
        <div class="project-title">${project.title}</div>
        <div class="project-description">${project.description}</div>
      </div>
    `;
    
    elements.projectsGrid.appendChild(projectCard);
  });
}

// Load Contact Options
function loadContact() {
  elements.contactGrid.innerHTML = '';
  
  config.contact.forEach(contact => {
    const contactItem = document.createElement('a');
    contactItem.href = contact.url;
    contactItem.className = 'contact-item';
    contactItem.target = '_blank';
    contactItem.rel = 'noopener noreferrer';
    
    contactItem.innerHTML = `
      <div class="contact-icon">${contact.icon}</div>
      <div class="contact-info">
        <h4>${contact.title}</h4>
        <p>${contact.subtitle}</p>
      </div>
    `;
    
    elements.contactGrid.appendChild(contactItem);
  });
}

// Setup Hamburger Menu
function setupHamburgerMenu() {
  // Open menu
  elements.menuBtn.addEventListener('click', () => {
    elements.menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    trackEvent('menu_open', 'hamburger_click');
  });
  
  // Close menu
  elements.menuClose.addEventListener('click', closeMenu);
  
  // Close menu when clicking overlay
  elements.menuOverlay.addEventListener('click', (e) => {
    if (e.target === elements.menuOverlay) {
      closeMenu();
    }
  });
  
  // Close menu with escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && elements.menuOverlay.classList.contains('active')) {
      closeMenu();
    }
  });
  
  // Handle menu scroll actions
  const menuScrollActions = document.querySelectorAll('[data-menu-action="scroll"]');
  menuScrollActions.forEach(action => {
    action.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = action.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        closeMenu();
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    });
  });
}

// Close Menu Function
function closeMenu() {
  elements.menuOverlay.classList.remove('active');
  document.body.style.overflow = '';
  trackEvent('menu_close', 'user_action');
}

// Setup Navigation
function setupNavigation() {
  const navItems = elements.bottomNav.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      scrollToSection(section);
      updateActiveNav(item);
    });
  });
  
  // Update active nav on scroll
  window.addEventListener('scroll', updateNavOnScroll);
}

// Scroll to Section
function scrollToSection(sectionName) {
  const sectionMap = {
    'hero': '.hero-section',
    'services': '.services-section',
    'projects': '.projects-section',
    'contact': '.contact-section'
  };
  
  const selector = sectionMap[sectionName];
  if (selector) {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

// Update Active Navigation
function updateActiveNav(activeItem) {
  const navItems = elements.bottomNav.querySelectorAll('.nav-item');
  navItems.forEach(item => item.classList.remove('active'));
  activeItem.classList.add('active');
}

// Update Navigation on Scroll
function updateNavOnScroll() {
  const sections = [
    { name: 'hero', element: document.querySelector('.hero-section') },
    { name: 'services', element: document.querySelector('.services-section') },
    { name: 'projects', element: document.querySelector('.projects-section') },
    { name: 'contact', element: document.querySelector('.contact-section') }
  ];
  
  const scrollPosition = window.scrollY + 100;
  
  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    if (section.element && scrollPosition >= section.element.offsetTop) {
      const navItem = elements.bottomNav.querySelector(`[data-section="${section.name}"]`);
      if (navItem && !navItem.classList.contains('active')) {
        updateActiveNav(navItem);
      }
      break;
    }
  }
}

// Setup CTA Actions
function setupCTAActions() {
  // Main CTA Button
  elements.ctaButton.addEventListener('click', () => {
    window.open('https://calendly.com/sarahmartinez/strategy-call', '_blank');
    trackEvent('cta_click', 'main_button');
  });
  
  // Floating Action Button
  elements.floatingAction.addEventListener('click', () => {
    window.open('https://wa.me/1234567890?text=Hi%20Sarah!%20I%27d%20like%20to%20discuss%20a%20project', '_blank');
    trackEvent('cta_click', 'floating_whatsapp');
  });
}

// Setup Footer Tracking
function setupFooterTracking() {
  // Track footer CTA clicks
  const footerButtons = document.querySelectorAll('.footer-btn');
  footerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.classList.contains('primary') ? 'create_linkit' : 'view_demo';
      trackEvent('footer_cta', action);
    });
  });
  
  // Track footer link clicks
  const footerLinks = document.querySelectorAll('.footer-links a');
  footerLinks.forEach(link => {
    link.addEventListener('click', () => {
      const linkText = link.textContent.toLowerCase();
      trackEvent('footer_link', linkText);
    });
  });
  
  // Track main LinkIt link
  const linkitLink = document.querySelector('.footer-bottom a[href="https://linkit.pro"]');
  if (linkitLink) {
    linkitLink.addEventListener('click', () => {
      trackEvent('footer_branding', 'linkit_pro_click');
    });
  }
}

// Add Animations
function addAnimations() {
  const animatedElements = document.querySelectorAll('.service-card, .proof-item, .project-card, .contact-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// Analytics Tracking
function trackEvent(eventName, eventLabel) {
  console.log(`Event: ${eventName} - ${eventLabel}`);
  
  // Add your analytics code here
  // Example: Google Analytics 4
  // gtag('event', eventName, {
  //   event_category: 'engagement',
  //   event_label: eventLabel
  // });
}

// Utility Functions
function updateProfile(newProfile) {
  Object.assign(config.profile, newProfile);
  loadProfile();
}

function addService(service) {
  config.services.push(service);
  loadServices();
}

function updateColors(colors) {
  const root = document.documentElement;
  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  init();
});

// Export API
window.LinkIt = {
  updateProfile,
  addService,
  updateColors,
  config,
  trackEvent
};