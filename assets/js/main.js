// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

// Smooth Scrolling for Anchor Links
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

// Login modal functionality
function showLoginModal() {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content login-modal">
      <span class="modal-close" onclick="this.closest('.modal').remove()">&times;</span>
      <h2>Вход в аккаунт</h2>
      <div class="auth-tabs">
        <button class="auth-tab active" onclick="switchTab('login')">Войти</button>
        <button class="auth-tab" onclick="switchTab('register')">Зарегистрироваться</button>
      </div>
      <div id="login-form" class="auth-form active">
        <form onsubmit="handleLogin(event)">
          <div class="form-group">
            <label for="login-email">Email</label>
            <input type="email" id="login-email" required>
          </div>
          <div class="form-group">
            <label for="login-password">Пароль</label>
            <input type="password" id="login-password" required>
          </div>
          <button type="submit" class="btn-primary">Войти</button>
        </form>
      </div>
      <div id="register-form" class="auth-form">
        <form onsubmit="handleRegister(event)">
          <div class="form-group">
            <label for="register-name">Имя</label>
            <input type="text" id="register-name" required>
          </div>
          <div class="form-group">
            <label for="register-email">Email</label>
            <input type="email" id="register-email" required>
          </div>
          <div class="form-group">
            <label for="register-phone">Телефон</label>
            <input type="tel" id="register-phone" required>
          </div>
          <div class="form-group">
            <label for="register-password">Пароль</label>
            <input type="password" id="register-password" required>
          </div>
          <button type="submit" class="btn-primary">Зарегистрироваться</button>
        </form>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

function switchTab(tab) {
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');

  tabs.forEach(t => t.classList.remove('active'));
  forms.forEach(f => f.classList.remove('active'));

  document.querySelector(`[onclick="switchTab('${tab}')"]`).classList.add('active');
  document.getElementById(`${tab}-form`).classList.add('active');
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      alert('Вход выполнен успешно!');
      document.querySelector('.modal').remove();
    } else {
      alert('Ошибка входа. Проверьте данные.');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Ошибка подключения');
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const phone = document.getElementById('register-phone').value;
  const password = document.getElementById('register-password').value;

  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });

    if (response.ok) {
      alert('Регистрация выполнена успешно!');
      document.querySelector('.modal').remove();
    } else {
      alert('Ошибка регистрации. Попробуйте снова.');
    }
  } catch (error) {
    console.error('Register error:', error);
    alert('Ошибка подключения');
  }
}

// Membership selection function
function selectMembership(type, months, totalPrice) {
  const isLoggedIn = localStorage.getItem('userToken'); // Simple check for demo

  if (!isLoggedIn) {
    showLoginModal();
    return;
  }

  // Show confirmation modal
  const confirmModal = document.createElement('div');
  confirmModal.className = 'modal';
  confirmModal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close" onclick="this.closest('.modal').remove()">&times;</span>
      <h2>Подтверждение покупки</h2>
      <div class="membership-summary">
        <p><strong>Тип абонемента:</strong> ${type}</p>
        <p><strong>Срок:</strong> ${months} месяцев</p>
        <p><strong>Общая стоимость:</strong> ${totalPrice} ₽</p>
      </div>
      <div class="modal-actions">
        <button onclick="confirmPurchase('${type}', ${months}, ${totalPrice})" class="btn-primary">Подтвердить</button>
        <button onclick="this.closest('.modal').remove()" class="btn-secondary">Отмена</button>
      </div>
    </div>
  `;

  document.body.appendChild(confirmModal);

  // Close modal when clicking outside
  confirmModal.addEventListener('click', (e) => {
    if (e.target === confirmModal) {
      confirmModal.remove();
    }
  });
}

async function confirmPurchase(type, months, totalPrice) {
  try {
    const response = await fetch('/api/purchase-membership', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('userToken')}`
      },
      body: JSON.stringify({ type, months, totalPrice })
    });

    if (response.ok) {
      alert('Абонемент успешно приобретен!');
      document.querySelector('.modal').remove();
    } else {
      alert('Ошибка при покупке. Попробуйте снова.');
    }
  } catch (error) {
    console.error('Purchase error:', error);
    alert('Ошибка подключения');
  }
}

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
  } else {
    navbar.style.backgroundColor = '#2c3e50';
  }
});

// Active Navigation Link
const currentLocation = window.location.pathname;
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(item => {
  if (item.getAttribute('href') === currentLocation || item.getAttribute('href') === currentLocation.replace('/pages/', '/')) {
    item.classList.add('active');
  }
});

// Form Validation
const forms = document.querySelectorAll('form');

forms.forEach(form => {
  form.addEventListener('submit', (e) => {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        isValid = false;
      } else {
        field.style.borderColor = '#ddd';
      }
    });

    if (!isValid) {
      e.preventDefault();
      alert('Пожалуйста, заполните все обязательные поля.');
    }
  });
});

// Image Lazy Loading
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));

// Animation on Scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.advantage-card, .service-card, .membership-card, .blog-post, .branch-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
};

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  animateOnScroll();
});

// Modal functionality (for future use)
const createModal = (content) => {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <span class="modal-close">&times;</span>
      ${content}
    </div>
  `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('.modal-close');
  closeBtn.addEventListener('click', () => {
    modal.remove();
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });

  return modal;
};

// Utility function for API calls
const apiCall = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Export functions for use in other scripts
window.FitnessClub = {
  createModal,
  apiCall
};
