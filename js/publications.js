const publicationFilters = document.querySelector('.pub-filters');
const yearButtons = publicationFilters.querySelectorAll('button[data-year]');
const publicationGroups = document.querySelectorAll('[data-publication-year]');

function showPublicationYear(year) {
  publicationGroups.forEach(group => {
    group.hidden = year !== 'all' && group.dataset.publicationYear !== year;
  });
  yearButtons.forEach(button => {
    const active = button.dataset.year === year;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

yearButtons.forEach(button => {
  button.addEventListener('click', () => showPublicationYear(button.dataset.year));
});

window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target?.closest('[data-publication-year]')?.hidden) {
    showPublicationYear('all');
    target.scrollIntoView();
  }
});

publicationFilters.hidden = false;
