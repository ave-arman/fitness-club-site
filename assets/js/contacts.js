// Contact form handling
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Basic validation
      if (!data.name || !data.phone || !data.email || !data.message) {
        alert('Пожалуйста, заполните все обязательные поля.');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        alert('Пожалуйста, введите корректный email адрес.');
        return;
      }

      // Phone validation (basic)
      const phoneRegex = /^[\+]?[0-9\-\(\)\s]+$/;
      if (!phoneRegex.test(data.phone)) {
        alert('Пожалуйста, введите корректный номер телефона.');
        return;
      }

      try {
        // In a real app, this would send data to the server
        // const response = await window.FitnessClub.apiCall('/api/contact', {
        //   method: 'POST',
        //   body: JSON.stringify(data)
        // });

        // For demonstration, simulate API call
        console.log('Sending contact form data:', data);

        // Show success message
        showMessage('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'success');

        // Reset form
        contactForm.reset();

      } catch (error) {
        console.error('Error sending contact form:', error);
        showMessage('Произошла ошибка при отправке сообщения. Попробуйте еще раз.', 'error');
      }
    });
  }
});

// Utility function to show messages
function showMessage(message, type) {
  // Remove existing messages
  const existingMessage = document.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create new message element
  const messageElement = document.createElement('div');
  messageElement.className = `message ${type}`;
  messageElement.textContent = message;

  // Style the message
  messageElement.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    color: white;
    font-weight: 500;
    z-index: 10000;
    max-width: 300px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;

  if (type === 'success') {
    messageElement.style.backgroundColor = '#27ae60';
  } else {
    messageElement.style.backgroundColor = '#e74c3c';
  }

  // Add to page
  document.body.appendChild(messageElement);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (messageElement.parentNode) {
      messageElement.remove();
    }
  }, 5000);
}

// Social media links (for future enhancement)
document.querySelectorAll('.social-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const platform = e.currentTarget.querySelector('i').className.split(' ')[1].replace('fa-', '');
    const urls = {
      'vk': 'https://vk.com/sportlife',
      'instagram': 'https://instagram.com/sportlife',
      'facebook': 'https://facebook.com/sportlife',
      'telegram': 'https://t.me/sportlife',
      'youtube': 'https://youtube.com/sportlife'
    };

    if (urls[platform]) {
      window.open(urls[platform], '_blank');
    } else {
      alert(`Ссылка на ${platform} скоро будет доступна!`);
    }
  });
});
