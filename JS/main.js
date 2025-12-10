import * as api from './api.js';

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

const showCreateBtn = document.getElementById("showCreate");
const showHomeBtn = document.getElementById("showHome");
const cancelCreate = document.getElementById("cancelCreate");
const cancelEdit = document.getElementById("cancelEdit");

const createCaratsInput = document.getElementById('createCarats');
const editCaratsInput = document.getElementById('editCarats');

const validateCarats = (event) => {
    const inputField = event.target;
    if (inputField.value < 0.1) {
        inputField.setCustomValidity('Value must be greater than or equal to 0.1');
    } else {
        inputField.setCustomValidity('');
    }
};

createCaratsInput.addEventListener('input', validateCarats);
editCaratsInput.addEventListener('input', validateCarats);


let allGems = [];

async function refetchAllGems() {
    try {
        allGems = await api.getAllGems();
        renderGems(allGems);

    } catch (error) {
        alert("Failed to load data from the server. Make sure the server is running.");
    }
}


function renderGems(gemsToRender) {
    cardsContainer.innerHTML = ''; // очищаємо контейнер
    gemsToRender.forEach((gem, index) => {
        const cardHTML = `
            <div class="card">
                <img src="${gem.img}" alt="${gem.name}">
                <h4>${gem.name}</h4>
                <p>Carats: ${gem.carats}</p>
                <p>Price: $${gem.price}</p>
                <div class="card__buttons">
                <button class="edit" data-id="${gem.id}">Edit</button>
                <button class="remove" data-id="${gem.id}">Remove</button>
                </div>
            </div>
        `;
        cardsContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

}


searchButton.addEventListener('click', () => {
    const text = searchInput.value.toLowerCase();
    const filtered = allGems.filter(gem => gem.name.toLowerCase().includes(text));
    renderGems(filtered);
});

clearButton.addEventListener('click', () => {
    searchInput.value = '';
    renderGems(allGems);
});


sortSelect.addEventListener('change', () => {
    const value = sortSelect.value;
    let sortedGems = [...allGems]; // копія масиву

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
            sortedGems = [...allGems];
            break;
    }

    renderGems(sortedGems);
});


countButton.addEventListener('click', () => {
    totalGems.textContent = allGems.length;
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

createForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("createName").value.trim();
    const carats = parseFloat(document.getElementById("createCarats").value);
    const price = parseFloat(document.getElementById("createPrice").value);
    const img = document.getElementById("createImg").value.trim();

    if (!name || !carats || !price || !img) {
        alert("Please fill in all fields correctly!");
        return;
    }

    const newGem = { name, carats, price, img };

    try {
        await api.createGem(newGem);
        await refetchAllGems();
        showHome();
        createForm.reset();
    } catch (error) {
        alert("Failed to create the gem.");
    }
});

cardsContainer.addEventListener('click', async (event) => {
    if (event.target.classList.contains('remove')) {
        const id = event.target.dataset.id;

        if (!confirm('Are you sure you want to delete this gem?')) {
            return; // Якщо користувач натиснув "Cancel", нічого не робимо
        }

        try {
            await api.deleteGem(id);
            await refetchAllGems();
        } catch (error) {
            alert("Failed to delete the gem.");
        }
    }
    else if (event.target.classList.contains('edit')) { // <-- Ось цей новий блок
        const id = event.target.dataset.id;

        const gemToEdit = allGems.find(gem => gem.id == id);

        document.getElementById('editName').value = gemToEdit.name;
        document.getElementById('editCarats').value = gemToEdit.carats;
        document.getElementById('editPrice').value = gemToEdit.price;
        document.getElementById('editImg').value = gemToEdit.img;

        document.getElementById('editForm').dataset.editingId = id;

        showEdit();
    }
});


const editForm = document.getElementById("editForm");

editForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = editForm.dataset.editingId;
    
    const updatedData = {
        name: document.getElementById("editName").value.trim(),
        carats: parseFloat(document.getElementById("editCarats").value),
        price: parseFloat(document.getElementById("editPrice").value),
        img: document.getElementById("editImg").value.trim()
    };
    
    if (!updatedData.name || !updatedData.carats || !updatedData.price || !updatedData.img) {
        alert("Please fill in all fields correctly!");
        return;
    }

    try {
        await api.updateGem(id, updatedData);
        await refetchAllGems();
        showHome();
    } catch (error) {
        alert("Failed to update the gem.");
    }
});

refetchAllGems();
