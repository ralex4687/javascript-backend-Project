import { Router } from 'express';
import { ProductManager } from '../managers/ProductManager.js';
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();

// Configuración de rutas relativas con ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../data/productos.json');

const productManager = new ProductManager(filePath);

// Ruta GET /api/products
router.get('/', async (req, res) => {
    try {
        const products = await productManager.getProducts();
        res.json({ status: 'success', payload: products });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error al leer los productos' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productManager.getProductById(id);

        if (!product) {
            return res.status(404).json({ 
                status: 'error', 
                message: `El producto con el ID ${id} no fue encontrado` 
            });
        }

        res.json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error al buscar el producto' });
    }
});

// Ruta POST /api/products
router.post('/', async (req, res) => {
    try {
        const body = req.body;
        const newProduct = await productManager.addProduct(body);
        res.json({ status: 'success', payload: newProduct });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error al guardar el producto' });
    }
});

export default router;