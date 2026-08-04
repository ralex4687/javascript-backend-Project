import express from 'express';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import productsRouter from './routes/products.router.js';

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
    res.json({ status: 'success', message: 'Servidor funcionando correctamente' });
});

// Rutas de la API (Punto 1 de la consigna)
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Único inicio del servidor en el puerto 8080
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto: ${PORT}`);
});