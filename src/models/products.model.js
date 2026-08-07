import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    thumbnail: String,
    code: { type: String, unique: true, required: true },
    stock: { type: Number, required: true }
});

export const productModel = mongoose.model('products', productSchema);