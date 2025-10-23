// Blog filtering functionality
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.blog-filters .filter-btn');
  const blogPosts = document.querySelectorAll('.blog-post');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-category');

      blogPosts.forEach(post => {
        const postCategory = post.getAttribute('data-category');

        if (filterValue === 'all' || postCategory === filterValue) {
          post.style.display = 'block';
          post.style.animation = 'fadeIn 0.5s ease-in-out';
        } else {
          post.style.display = 'none';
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

// Blog post click handler
document.querySelectorAll('.blog-post .read-more').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const blogPost = e.target.closest('.blog-post');
    const postTitle = blogPost.querySelector('h3').textContent;

    // For now, just show an alert. In a real app, this would navigate to a full article page
    alert(`Полная статья "${postTitle}" скоро будет доступна!`);

    // Example of how to navigate to a full article page
    // window.location.href = `article.html?title=${encodeURIComponent(postTitle)}`;
  });
});

// Pagination functionality (basic implementation)
document.querySelectorAll('.page-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // Remove active class from all links
    document.querySelectorAll('.page-link').forEach(l => l.classList.remove('active'));

    // Add active class to clicked link
    e.target.classList.add('active');

    const pageNumber = e.target.textContent;

    // In a real app, this would load new content via AJAX
    console.log(`Loading page ${pageNumber}`);

    // For demonstration, just show an alert
    if (pageNumber !== '1') {
      alert(`Страница ${pageNumber} скоро будет доступна!`);
    }
  });
});
