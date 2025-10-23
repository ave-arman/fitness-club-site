// Services filtering functionality
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'block';
          card.style.animation = 'fadeIn 0.5s ease-in-out';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Add fadeIn animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
});

// Service card click handler (for future modal or page navigation)
document.querySelectorAll('.service-card .btn-primary').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const serviceCard = e.target.closest('.service-card');
    const serviceTitle = serviceCard.querySelector('h3').textContent;

    // For now, just show an alert. In a real app, this would open a modal or navigate to a detail page
    alert(`Подробная информация о услуге "${serviceTitle}" скоро будет доступна!`);

    // Example of how to use the modal from main.js
    // const modalContent = `<h2>${serviceTitle}</h2><p>Подробное описание услуги...</p>`;
    // window.FitnessClub.createModal(modalContent);
  });
});
