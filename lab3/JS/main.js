import { gems } from './data.js';

const cardsContainer = document.querySelector('.cards');
const searchInput = document.querySelector('.header__input');
const searchButton = document.querySelector('.button__search');
const clearButton = document.querySelector('.button__clear');
const sortSelect = document.querySelector('#sortBy');
const countButton = document.querySelector('.btn-gems');
const totalGems = document.querySelector('.gems strong');


function renderGems(gemsToRender = gems) {
    cardsContainer.innerHTML = ''; // очищаємо контейнер
    gemsToRender.forEach((gem, index) => {
        const cardHTML = `
            <div class="card">
                <img src="${gem.img}" alt="${gem.name}">
                <h4>${gem.name}</h4>
                <p>Carats: ${gem.carats}</p>
                <p>Price: $${gem.price}</p>
                <div class="card__buttons">
                    <button class="edit">Edit</button>
                    <button class="remove" data-index="${index}">Remove</button>
                </div>
            </div>
        `;
        cardsContainer.insertAdjacentHTML('beforeend', cardHTML);
    });


    const removeButtons = document.querySelectorAll('.remove');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const i = btn.getAttribute('data-index');
            gems.splice(i, 1); // видаляємо камінь з масиву
            renderGems();      // ререндеримо картки
        });
    });
}


renderGems();


searchButton.addEventListener('click', () => {
    const text = searchInput.value.toLowerCase();
    const filtered = gems.filter(gem => gem.name.toLowerCase().includes(text));
    renderGems(filtered);
});


clearButton.addEventListener('click', () => {
    searchInput.value = '';
    renderGems();
});


sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    let sortedGems = [...gems]; // копія масиву

    switch(value) {
        case 'price_low-high':
            sortedGems.sort((a, b) => a.price - b.price); //Якщо результат менше 0 → a має бути перед b
            break;                                        //Якщо результат більше 0 → b має бути перед a
        case 'price_high-low':                            //Якщо результат 0 → порядок не змінюється
            sortedGems.sort((a, b) => b.price - a.price);
            break;
        case 'carats_low-high':
            sortedGems.sort((a, b) => a.carats - b.carats);
            break;
        case 'carats_high-low':
            sortedGems.sort((a, b) => b.carats - a.carats);
            break;
        default:
            sortedGems = [...gems];
            break;
    }

    renderGems(sortedGems);
});


countButton.addEventListener('click', () => {
    totalGems.textContent = gems.length;
});
