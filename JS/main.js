import { gems } from './data.js';

const cardsContainer = document.querySelector('.cards');
const searchInput = document.querySelector('.header__input');
const searchButton = document.querySelector('.button__search');
const clearButton = document.querySelector('.button__clear');
const sortSelect = document.querySelector('#sortBy');
const countButton = document.querySelector('.btn-gems');
const totalGems = document.querySelector('.gems strong');

const homeSection = document.getElementById("homeSection");
const createSection = document.getElementById("createSection");
const editSection = document.getElementById("editSection");
const headerRight = document.getElementsByClassName("header__input_buttons");

// Кнопки
const showCreateBtn = document.getElementById("showCreate"); // кнопка "Add Gemstone"
const showHomeBtn = document.getElementById("showHome");     // кнопка "Home"
const cancelCreate = document.getElementById("cancelCreate"); // кнопка "Cancel" у формі Create
const cancelEdit = document.getElementById("cancelEdit");     // кнопка "Cancel" у формі Edit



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
                <button class="edit" data-index="${index}">Edit</button>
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

    const editButtons = document.querySelectorAll('.edit');
    editButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const i = btn.getAttribute('data-index');
            const gem = gems[i];

            document.getElementById('editName').value = gem.name;
            document.getElementById('editCarats').value = gem.carats;
            document.getElementById('editPrice').value = gem.price;
            document.getElementById('editImg').value = gem.img;

            showEdit();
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

    switch (value) {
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


function showHome() {
    homeSection.style.display = "flex";
    createSection.style.display = "none";
    editSection.style.display = "none";
    showHeaderRight();
}

function showCreate() {
    homeSection.style.display = "none";
    createSection.style.display = "flex";
    editSection.style.display = "none";
    hideHeaderRight();
}

function showEdit() {
    homeSection.style.display = "none";
    createSection.style.display = "none";
    editSection.style.display = "flex";
    hideHeaderRight();
}


function hideHeaderRight() {
    Array.from(headerRight).forEach(el => {
        el.style.display = "none";
    });
}

function showHeaderRight() {
    Array.from(headerRight).forEach(el => {
        el.style.display = "flex";
    });
}



showCreateBtn && showCreateBtn.addEventListener("click", showCreate);
showHomeBtn && showHomeBtn.addEventListener("click", showHome);
cancelCreate && cancelCreate.addEventListener("click", showHome);
cancelEdit && cancelEdit.addEventListener("click", showHome);


const createForm = document.getElementById("createForm");

createForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("createName").value.trim();
    const carats = parseFloat(document.getElementById("createCarats").value);
    const price = parseFloat(document.getElementById("createPrice").value);
    const img = document.getElementById("createImg").value.trim();

    if (!name || !carats || !price || !img) {
        alert("Please fill in all fields correctly!");
        return;
    }

    gems.push({ name, carats, price, img });

    renderGems();

    showHome();

    createForm.reset();
});

