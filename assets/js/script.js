const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const year = document.querySelector('#current-year');

if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
        siteNav.classList.toggle('is-open', !isOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menu');
            siteNav.classList.remove('is-open');
        });
    });
}

if (year) {
    year.textContent = String(new Date().getFullYear());
}

const projectList = document.querySelector('#project-list');

if (projectList) {
    const searchInput = document.querySelector('#project-search');
    const filterButtons = document.querySelectorAll('.project-filter');
    const cards = [...projectList.querySelectorAll('.gallery-card')];
    const count = document.querySelector('#gallery-count');
    const emptyState = document.querySelector('#no-projects');
    let activeCategory = 'all';

    const filterProjects = () => {
        const searchTerm = searchInput.value.trim().toLocaleLowerCase('pt-BR');
        let visibleCount = 0;

        cards.forEach((card) => {
            const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
            const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase('pt-BR');
            const matchesSearch = searchableText.includes(searchTerm);
            const isVisible = matchesCategory && matchesSearch;

            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        count.textContent = `${visibleCount} ${visibleCount === 1 ? 'projeto' : 'projetos'}`;
        emptyState.hidden = visibleCount > 0;
    };

    searchInput.addEventListener('input', filterProjects);

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            activeCategory = button.dataset.filter;

            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle('is-active', isActive);
                filterButton.setAttribute('aria-pressed', String(isActive));
            });

            filterProjects();
        });
    });

    filterProjects();
}
