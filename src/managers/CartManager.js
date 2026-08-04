import fs from 'fs/promises';

export class CartManager {
    constructor(filePath) {
        this.path = filePath;
    }

    // Obtener todos los carritos
    async getCarts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    // Buscar un carrito por ID
    async getCartById(id) {
        const carts = await this.getCarts();
        return carts.find(c => c.id === Number(id)) || null;
    }

    // Crear un carrito nuevo vacío
    async createCart() {
        const carts = await this.getCarts();
        const newId = carts.length > 0 ? carts[carts.length - 1].id + 1 : 1;
        
        const newCart = {
            id: newId,
            products: [] // Cada carrito empieza con un array de productos vacío
        };

        carts.push(newCart);
        await fs.writeFile(this.path, JSON.stringify(carts, null, 2), 'utf-8');
        return newCart;
    }

    // Agregar un producto a un carrito específico
    async addProductToCart(cartId, productId) {
        const carts = await this.getCarts();
        const cartIndex = carts.findIndex(c => c.id === Number(cartId));

        if (cartIndex === -1) return null;

        const cart = carts[cartIndex];
        const existingProductIndex = cart.products.findIndex(p => p.product === Number(productId));

        if (existingProductIndex !== -1) {
            // Si el producto ya está en el carrito, sumamos cantidad
            cart.products[existingProductIndex].quantity += 1;
        } else {
            // Si no está, lo agregamos con cantidad 1
            cart.products.push({
                product: Number(productId),
                quantity: 1
            });
        }

        await fs.writeFile(this.path, JSON.stringify(carts, null, 2), 'utf-8');
        return cart;
    }
}