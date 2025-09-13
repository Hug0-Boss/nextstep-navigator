function renderContent(jsonPath, gridSelector, filterSelector, filterKey, templateFn, searchSelector = null) {
    fetch(jsonPath)
        .then(res => res.json())
        .then(data => {
            const grid = document.querySelector(gridSelector);
            const buttons = document.querySelectorAll(filterSelector);
            const searchInput = searchSelector ? document.querySelector(searchSelector) : null;

            let currentFilter = 'All';
            let currentSearch = '';

            function render() {
                grid.innerHTML = '';
                data.filter(item =>
                    (currentFilter === 'All' || item[filterKey] === currentFilter) &&
                    (item.title?.toLowerCase().includes(currentSearch) || item.name?.toLowerCase().includes(currentSearch))
                )
                    .forEach(item => grid.innerHTML += templateFn(item));
            }

            buttons.forEach(btn =>
                btn.addEventListener('click', () => {
                    currentFilter = btn.dataset[filterKey];
                    render();
                })
            );

            if (searchInput) {
                searchInput.addEventListener('input', e => {
                    currentSearch = e.target.value.toLowerCase();
                    render();
                });
            }

            render();
        });
}
