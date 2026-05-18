function showPage(pageId) {

  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.style.display = 'none';
  });

  document.getElementById(pageId).style.display = 'block';
}

/* Hide all pages except Home initially */
document.addEventListener('DOMContentLoaded', () => {

  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.style.display = 'none';
  });

  document.getElementById('home').style.display = 'flex';
});