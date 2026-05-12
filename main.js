// Arreglo corregido con las comas faltantes
let pets = [
    { id: 1, nombre: "Pug", contacto: "987654321 | fox@mail.com", pais: "Perú", info: "Me gusta correr por el campo.", foto: "img/perro1.jpg" },
    { id: 2, nombre: "Chiguagua", contacto: "912345678 | pug@mail.com", pais: "Chile", info: "Soy muy tranquilo y dormilón.", foto: "img/perro2.jpg" }, // <-- Coma aquí
    { id: 3, nombre: "Golden", contacto: "973665414 | pug@mail.com", pais: "Ecuador", info: "Soy juguetón.", foto: "img/perro3.jpg" }, // <-- Coma aquí
    { id: 4, nombre: "Pastor Alemán", contacto: "123478965 | pug@mail.com", pais: "Bolivia", info: "Soy dormilón.", foto: "img/perro4.jpg" }, // <-- Coma aquí
    { id: 5, nombre: "Chitzu", contacto: "987654321 | pug@mail.com", pais: "Colombia", info: "Soy travieso.", foto: "img/perro5.jpg" }, // <-- Coma aquí
    { id: 6, nombre: "Pitbull", contacto: "897456321| pug@mail.com", pais: "Mexico", info: "Soy alegre y amoroso.", foto: "img/perro6.jpg" }, // <-- Coma aquí
    { id: 7, nombre: "Rotwailer", contacto: "968574321 | pug@mail.com", pais: "Perú", info: "Soy bondadoso.", foto: "img/perro7.jpg" }, // <-- Coma aquí
    { id: 8, nombre: "Sanbernardo", contacto: "963852741 | pug@mail.com", pais: "Brazil", info: "Soy curioso.", foto: "img/perro8.jpg" }
];

const container = document.getElementById('dog-container');
const formModal = new bootstrap.Modal(document.getElementById('formModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
const petForm = document.getElementById('petForm');
let petIdToDelete = null;

function renderPets() {
    container.innerHTML = "";
    pets.forEach(pet => {
        container.innerHTML += `
            <div class="col">
                <div class="card h-100 text-center p-3 dog-card bg-white shadow-sm position-relative">
                    <div class="position-absolute top-0 start-0 p-2 btn-edit" style="cursor:pointer" onclick="openModal(${pet.id})">✎ <small>Edit</small></div>
                    <div class="position-absolute top-0 end-0 p-2 btn-delete" style="cursor:pointer" onclick="showDeleteModal(${pet.id})">✖ <small>Delete</small></div>
                    
                    <div class="img-container mt-4">
                        <img src="${pet.foto}" alt="${pet.nombre}" onerror="this.src='https://via.placeholder.com/150?text=No+Image'">
                    </div>
                    <div class="card-body">
                        <h5 class="card-title fw-bold mb-1">${pet.nombre}</h5>
                        <p class="text-muted small mb-1">${pet.contacto}</p>
                        <p class="fw-bold small text-secondary">${pet.pais}</p>
                        <p class="card-text small text-muted">${pet.info}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

window.openModal = (id = null) => {
    petForm.reset();
    document.getElementById('petId').value = id || "";
    
    if (id) {
        document.getElementById('modalTitle').innerText = "Editar Mascota";
        const pet = pets.find(p => p.id === id);
        if (pet) {
            document.getElementById('nombre').value = pet.nombre;
            document.getElementById('contacto').value = pet.contacto;
            document.getElementById('pais').value = pet.pais;
            document.getElementById('info').value = pet.info;
            document.getElementById('foto').value = pet.foto; 
        }
    } else {
        document.getElementById('modalTitle').innerText = "Agregar Mascota";
    }
    formModal.show();
};

window.savePet = () => {
    const id = document.getElementById('petId').value;
    const nombre = document.getElementById('nombre').value;
    const contacto = document.getElementById('contacto').value;
    const pais = document.getElementById('pais').value;
    const info = document.getElementById('info').value;
    const foto = document.getElementById('foto').value;

    if (!nombre) return alert("El nombre es obligatorio");

    if (id) {
        const index = pets.findIndex(p => p.id == id);
        if (index !== -1) {
            pets[index] = { 
                ...pets[index], 
                nombre, 
                contacto, 
                pais, 
                info, 
                foto: foto || "img/perro1.jpg" 
            };
        }
    } else {
        const newPet = {
            id: Date.now(),
            nombre,
            contacto,
            pais,
            info,
            foto: foto || "img/perro1.jpg"
        };
        pets.push(newPet);
    }

    renderPets();
    formModal.hide();
};

window.showDeleteModal = (id) => {
    petIdToDelete = id;
    deleteModal.show();
};

document.getElementById('confirmDelete').onclick = () => {
    pets = pets.filter(p => p.id !== petIdToDelete);
    renderPets();
    deleteModal.hide();
};

renderPets();