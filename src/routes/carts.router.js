import { Router } from 'express';

const router = Router();

// Ruta POST /api/carts
router.post('/', (req, res) => {
    res.json({ status: 'success', message: 'Carrito creado con éxito' });
});

export default router;