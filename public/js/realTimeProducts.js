const socket = io();

// Escuchamos la lista actualizada desde el servidor
socket.on('updateProducts', (products) => {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    products.forEach(product => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${product.title}</strong> - $${product.price} <button onclick="deleteProduct(${product.id})">Eliminar</button>`;
        productList.appendChild(li);
    });
});

// Capturar formulario para enviar producto nuevo
const productForm = document.getElementById('productForm');
productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newProduct = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        price: Number(document.getElementById('price').value),
        code: document.getElementById('code').value,
        stock: Number(document.getElementById('stock').value),
        category: document.getElementById('category').value,
        status: true
    };

    socket.emit('newProduct', newProduct);
    productForm.reset();
});

// Función para eliminar producto por socket
function deleteProduct(id) {
    socket.emit('deleteProduct', id);
}