import fs from 'fs/promises';
import path from 'path';

export class ProductManager {
    constructor(filePath) {
        this.path = filePath;
    }

    // Método para obtener todos los productos
    async getProducts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            // Si el archivo no existe todavía, devolvemos un array vacío
            return [];
        }
    }

    // Método para agregar un producto nuevo
    async addProduct(product) {
        const products = await this.getProducts();
        
        // Generar un ID autoincrementable simple
        const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
        
        const newProduct = {
            id: newId,
            ...product
        };

        products.push(newProduct);

        await fs.writeFile(this.path, JSON.stringify(products, null, 2), 'utf-8');
        return newProduct;
    }

    // Método para buscar un producto por su ID
    async getProductById(id) {
        const products = await this.getProducts();
        const product = products.find(p => p.id === Number(id));
        return product || null;
    }
}