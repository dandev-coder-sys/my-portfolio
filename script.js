// Dark Mode Toggle
// // const themeToggle = document.getElementById('theme-toggle');
// // const body = document.body;

// // themeToggle.addEventListener('click', () => {
// //   body.classList.toggle('dark-mode');
// //   const isDark = body.classList.contains('dark-mode');
// //   themeToggle.textContent = isDark ? '☀️' : '🌙';
// // });

// // Mobile Navigation Toggle
// const menuToggle = document.getElementById('menu-toggle');
// const navLinks = document.getElementById('nav-links');

// menuToggle.addEventListener('click', () => {
//   navLinks.classList.toggle('active');
// });

// document.querySelectorAll('.nav-links a').forEach((link) => {
//   link.addEventListener('click', () => {
//     navLinks.classList.remove('active');
//   });
// });

// // Project Category Filtering
// const filterButtons = document.querySelectorAll('.filter-btn');
// const projectCards = document.querySelectorAll('.project-card');

// filterButtons.forEach((button) => {
//   button.addEventListener('click', () => {
//     filterButtons.forEach((btn) => btn.classList.remove('active'));
//     button.classList.add('active');

//     const filterValue = button.getAttribute('data-filter');

//     projectCards.forEach((card) => {
//       const category = card.getAttribute('data-category');
//       if (filterValue === 'all' || filterValue === category) {
//         card.style.display = 'block';
//       } else {
//         card.style.display = 'none';
//       }
//     });
//   });
// });

// // Contact Form Submission Handling
// const contactForm = document.getElementById('contact-form');
// const formStatus = document.getElementById('form-status');

// contactForm.addEventListener('submit', (e) => {
//   e.preventDefault();
//   const name = document.getElementById('name').value.trim();

//   formStatus.textContent = `Thanks, ${name}! Your message has been sent.`;
//   contactForm.reset();

//   setTimeout(() => {
//     formStatus.textContent = '';
//   }, 5000);
// });
// 8