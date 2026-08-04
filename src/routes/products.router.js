import { Router } from 'express';

const router = Router();

// Ruta GET /api/products
router.get('/', (req, res) => {
    res.json({ status: 'success', payload: 'Aquí se listarán los productos' });
});

export default router;