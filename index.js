//array para almacenar las cartas en el localStorage
let cards = JSON.parse(localStorage.getItem('cards')) || [];
let editarIndex = -1;

function guardarLocalStorage(){
    localStorage.setItem('cards', JSON.stringify(cards));
}

function imangenFile(file, callback){
    const reader = new FileReader();
    reader.onloadend = function() {
        callback(reader.result);
    }
    reader.readAsDataURL(file);
}

//funcion para crear cartas dinamicas y mostrarla
function crearCard(title,description,img,index){
    const card = document.createElement('div');
    card.className = 'card p-4';
    card.innerHTML = `
        <img src="${img}" alt="${title}">
        <h3 class="text-xl font-semibold mt-4">${title}</h3>
        <p class="text-gray-600 mt-2">${description}</p>
        <div class="mt-4 flex space-x-4">
        <button class="px-4 py-2 bg-green-500 text-white rounded-lg w-1/2" onclick="modificarCardList(${index})">Editar</button>
        <button class="px-4 py-2 bg-red-500 text-white rounded-lg w-1/2" onclick="eliminarCard(${index})">Eliminar</button>
        </div>
    `;
    return card;
}

// Función para agregar o actualizar una carta
document.getElementById('card-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const title = document.getElementById('card-title').value;
    const description = document.getElementById('card-description').value;
    const img = document.getElementById('card-img').files[0];

    if (img) {
        imangenFile(img, function(imgDataUrl) {
            if (editarIndex === -1) {
                cards.push({ title, description, img: imgDataUrl });
            } else {
                cards[editarIndex] = { title, description, img: imgDataUrl };
                editarIndex = -1;
                document.getElementById('form-title').innerText = "Agregar Nueva Carta";
                document.getElementById('submit-btn').innerText = "Agregar Carta";
            }
            e.target.reset();
            document.getElementById('image-preview').classList.add('hidden');
            guardarLocalStorage();
            mostrarCardList();
        });
    }
});

// Función para mostrar las cartas en el contenedor
function mostrarCardList() {
    const container = document.getElementById('cards-container');
    container.innerHTML = '';

    cards.forEach((card, index) => {
        const cardElement = crearCard(card.title, card.description, card.img, index);
        container.appendChild(cardElement);
    });
}

// Función para modificar una carta
function modificarCardList(index) {
    const card = cards[index];
    document.getElementById('card-title').value = card.title;
    document.getElementById('card-description').value = card.description;
    editarIndex = index;
    document.getElementById('form-title').innerText = "Editar Carta";
    document.getElementById('submit-btn').innerText = "Actualizar Carta";
}

// Función para eliminar una carta
function eliminarCard(index) {
    cards.splice(index, 1);
    guardarLocalStorage();
    mostrarCardList();
}

// Función para eliminar todas las cartas
document.getElementById('clear-btn').addEventListener('click', function() {
    cards = [];
    guardarLocalStorage();
    mostrarCardList();
});

// Mostrar vista previa de la imagen seleccionada
document.getElementById('card-img').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = function() {
            const previewImg = document.getElementById('preview-img');
            previewImg.src = reader.result;
            document.getElementById('image-preview').classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
});

mostrarCardList();
