// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', function() {
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Enhanced fade-in animation with staggered effect
  const sections = document.querySelectorAll("section");
  const projectCards = document.querySelectorAll(".project-card");
  const skillCategories = document.querySelectorAll(".skill-category");

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("fade-in");
          
          // Add staggered animation for project cards
          if (entry.target.classList.contains('project-card')) {
            const cards = entry.target.parentElement.querySelectorAll('.project-card');
            cards.forEach((card, cardIndex) => {
              if (card === entry.target) {
                setTimeout(() => {
                  card.style.animation = `slideInLeft 0.8s ease-out forwards`;
                }, cardIndex * 200);
              }
            });
          }
          
          // Add staggered animation for skill categories
          if (entry.target.classList.contains('skill-category')) {
            const categories = entry.target.parentElement.querySelectorAll('.skill-category');
            categories.forEach((category, catIndex) => {
              if (category === entry.target) {
                setTimeout(() => {
                  category.style.animation = `slideInRight 0.8s ease-out forwards`;
                }, catIndex * 150);
              }
            });
          }
        }, index * 100);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  sections.forEach(section => {
    observer.observe(section);
  });

  // Animate skill items on hover
  skillCategories.forEach(category => {
    const skillItems = category.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
      item.style.animationDelay = `${index * 0.1}s`;
      item.addEventListener('mouseenter', () => {
        item.style.animation = 'pulse 0.6s ease-in-out';
      });
      item.addEventListener('animationend', () => {
        item.style.animation = '';
      });
    });
  });

  // Enhanced scroll-to-top button with better styling
  const scrollBtn = document.createElement("button");
  scrollBtn.innerHTML = "↑";
  scrollBtn.id = "scrollTopBtn";
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  document.body.appendChild(scrollBtn);

  scrollBtn.style.display = "none";

  let ticking = false;
  function updateScrollButton() {
    if (window.scrollY > 300) {
      scrollBtn.style.display = "block";
      scrollBtn.style.opacity = "1";
    } else {
      scrollBtn.style.opacity = "0";
      setTimeout(() => {
        if (window.scrollY <= 300) {
          scrollBtn.style.display = "none";
        }
      }, 300);
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollButton);
      ticking = true;
    }
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Contact form enhancement
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const name = formData.get('name');
      const email = formData.get('email');
      const subject = formData.get('subject');
      const message = formData.get('message');
      
      // Create mailto link
      const mailtoLink = `mailto:rajeerajendran004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;
      
      // Open email client
      window.location.href = mailtoLink;
      
      // Show success message
      showNotification('Email compose window opened! Please send your message.', 'success');
      
      // Reset form
      this.reset();
    });
  }

  // Add typing animation to header subtitle
  const subtitle = document.querySelector('.subtitle');
  if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.borderRight = '2px solid #3b82f6';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(() => {
          subtitle.style.borderRight = 'none';
        }, 1000);
      }
    };
    
    setTimeout(typeWriter, 1000);
  }

  // Add parallax effect to header
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');
    if (header) {
      header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });

  // Add hover effects to project cards
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Add click animation to buttons
  document.querySelectorAll('.demo-btn, .code-btn, .submit-btn').forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Notification system
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#4CAF50' : '#3b82f6'};
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
      transform: translateX(400px);
      transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }

  // Add CSS for ripple effect
  const style = document.createElement('style');
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }
    
    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
    
    .demo-btn, .code-btn, .submit-btn {
      position: relative;
      overflow: hidden;
    }
  `;
  document.head.appendChild(style);
});
