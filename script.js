const navItems = document.querySelectorAll('.mn-item');
const phaseCards = document.querySelectorAll('.curriculum-wrap .card-content');

navItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    
    item.classList.add('active');
    
    if (phaseCards[index]) {
      const yOffset = -90; 
      const y = phaseCards[index].getBoundingClientRect().top + window.scrollY + yOffset;
      
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  root.setAttribute('data-theme', 'dark');
}

themeToggle.addEventListener('click', () => {
  if (root.getAttribute('data-theme') === 'dark') {
    root.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  } else {
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }
});