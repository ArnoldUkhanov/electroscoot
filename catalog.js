document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('.model-card'));
    const container = document.querySelector('.models-grid');

    function parseValue(text) {
        return parseInt(text.replace(/\D/g, '')) || 0;
    }

    function applyFilters() {
        const priceLimit = document.getElementById('filter-price').value;
        const speedLimit = document.getElementById('filter-speed').value;
        const rangeLimit = document.getElementById('filter-range').value;

        cards.forEach(card => {
            const price = parseValue(card.querySelector('.price').textContent);
            const speed = parseValue(card.querySelector('p:nth-child(2)').textContent);
            const range = parseValue(card.querySelector('p:nth-child(1)').textContent);

            let visible = true;

            if (priceLimit !== 'all' && price > Number(priceLimit)) visible = false;
            if (speedLimit !== 'all' && speed > Number(speedLimit)) visible = false;
            if (rangeLimit !== 'all' && range > Number(rangeLimit)) visible = false;

            card.style.display = visible ? 'block' : 'none';
        });

        applySort();
    }

    function applySort() {
        const sortValue = document.getElementById('sort-by').value;

        let sortedCards = cards.slice().filter(card => card.style.display !== 'none');

        sortedCards.sort((a, b) => {
            const priceA = parseValue(a.querySelector('.price').textContent);
            const priceB = parseValue(b.querySelector('.price').textContent);

            const rangeA = parseValue(a.querySelector('p:nth-child(1)').textContent);
            const rangeB = parseValue(b.querySelector('p:nth-child(1)').textContent);

            const speedA = parseValue(a.querySelector('p:nth-child(2)').textContent);
            const speedB = parseValue(b.querySelector('p:nth-child(2)').textContent);

            switch (sortValue) {
                case 'price-asc': return priceA - priceB;
                case 'price-desc': return priceB - priceA;
                case 'range-asc': return rangeA - rangeB;
                case 'range-desc': return rangeB - rangeA;
                case 'speed-asc': return speedA - speedB;
                case 'speed-desc': return speedB - speedA;
                default: return 0;
            }
        });

        sortedCards.forEach(card => container.appendChild(card));
    }

    document.querySelectorAll('#filter-price, #filter-speed, #filter-range')
        .forEach(el => el.addEventListener('change', applyFilters));

    document.getElementById('sort-by').addEventListener('change', applySort);
});
