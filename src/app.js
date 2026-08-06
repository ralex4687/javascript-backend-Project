import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'http';
import { Server as IOServer } from 'socket.io';

import viewsRouter from './routes/views.router.js';
import cartsRouter from './routes/carts.router.js';
import productsRouter from './routes/products.router.js';
import { ProductManager } from './managers/ProductManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = Server(app);
const io = new IOServer(httpServer);

const productManager = new ProductManager(path.join(__dirname, './data/productos.json'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Rutas
app.use('/', viewsRouter);
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Configuración de WebSockets
io.on('connection', async (socket) => {
    console.log("Nuevo cliente conectado via WebSockets");

    const products = await productManager.getProducts();
    socket.emit('updateProducts', products);

    socket.on('newProduct', async (productData) => {
        await productManager.addProduct(productData);
        const updatedProducts = await productManager.getProducts();
        io.emit('updateProducts', updatedProducts);
    });

    socket.on('deleteProduct', async (id) => {
        await productManager.deleteProduct(id);
        const updatedProducts = await productManager.getProducts();
        io.emit('updateProducts', updatedProducts); 
    });
});

httpServer.listen(8080, () => {
    console.log("Servidor escuchando en el puerto 8080");
});