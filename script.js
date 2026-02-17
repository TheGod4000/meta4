// Ejercicio 1: Selección y Modificación
const titulo = document.getElementById('titulo');
titulo.textContent = '¡Manipulación del DOM!';

const parrafos = document.querySelectorAll('.parrafo');
parrafos.forEach(p => p.style.color = 'blue');

const primerLi = document.querySelector('ul#lista li');
primerLi.textContent = 'Elemento Modificado';

// Ejercicio 2: Creación y Eliminación
const lista = document.getElementById('lista');

// Crear y agregar "Elemento 3"
const nuevoLi = document.createElement('li');
nuevoLi.textContent = 'Elemento 3';
lista.appendChild(nuevoLi);

// Crear párrafo nuevo y ponerlo tras el segundo párrafo
const nuevoP = document.createElement('p');
nuevoP.textContent = 'Este es un párrafo nuevo';
parrafos[1].after(nuevoP);

// Eliminar el segundo elemento original (Elemento 2)
const segundoLi = lista.children[1]; 
lista.removeChild(segundoLi);

// Ejercicio 3: Eventos
const boton = document.getElementById('boton');

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

boton.addEventListener('click', () => {
    document.body.style.backgroundColor = getRandomColor();
});

// Ejercicio 4: Manipulación de Estilos
// 1. Tamaño de fuente h1
titulo.style.fontSize = '48px';

// 2. Borde al primer párrafo
parrafos[0].style.border = '2px solid red';

// 3. Lista en línea (horizontal)
const itemsActuales = lista.querySelectorAll('li');
itemsActuales.forEach(li => {
    li.style.display = 'inline-block';
    li.style.marginRight = '10px'; // Un poco de espacio para que se vea mejor
});