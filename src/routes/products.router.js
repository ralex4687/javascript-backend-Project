import { Router } from 'express';

const router = Router();

console.log("--> EL ROUTER DE PRODUCTS SE ESTÁ EJECUTANDO <--");

router.get('/', (req, res) => {
    res.json({ status: 'success', payload: [] });
});

export default router;