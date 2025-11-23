const mongoose = require('mongoose');
const Product = require('../models/Product'); // Adjust the path as needed to your Product model
// Note: Assuming your Mongoose connection is handled elsewhere, e.g., in server.js or index.js

// Sample product data
const sampleProducts = [
    {
        name: 'Elegant Leather Clutch',
        category: 'Bags',
        price: 18500.00, // Price in Naira
        description: 'A stylish and compact clutch bag made from premium genuine leather.',
        imageUrl: 'https://picsum.photos/id/21/400/300',
        stock: 15
    },
    {
        name: 'Sapphire Drop Earrings',
        category: 'Jewelry',
        price: 4200.50, // Price in Naira
        description: 'Delicate silver drop earrings featuring a single faux sapphire stone.',
        imageUrl: 'https://picsum.photos/id/26/400/300',
        stock: 50
    },
    {
        name: 'Casual Stripe Shirt',
        category: 'Clothes',
        price: 8999.00, // Price in Naira
        description: 'A comfortable, light cotton shirt with classic blue and white stripes.',
        imageUrl: 'https://picsum.photos/id/111/400/300',
        stock: 30
    },
    {
        name: 'Vintage Reading Glasses',
        category: 'Other Items',
        price: 3500.00, // Price in Naira
        description: 'Retro-style reading glasses with a sleek, tortoiseshell frame.',
        imageUrl: 'https://picsum.photos/id/175/400/300',
        stock: 25
    },
    {
        name: 'Cross-Body Canvas Bag',
        category: 'Bags',
        price: 12500.00, // Price in Naira
        description: 'Durable canvas bag perfect for everyday use, adjustable strap included.',
        imageUrl: 'https://picsum.photos/id/188/400/300',
        stock: 22
    },
    {
        name: 'Gold Plated Necklace',
        category: 'Jewelry',
        price: 6750.00, // Price in Naira
        description: 'Chic gold-plated chain with a minimalist geometric pendant.',
        imageUrl: 'https://picsum.photos/id/201/400/300',
        stock: 45
    },
    {
        name: 'High-Waist Denim Jeans',
        category: 'Clothes',
        price: 15999.50, // Price in Naira
        description: 'Classic fit, high-waist denim jeans with a slight stretch for comfort.',
        imageUrl: 'https://picsum.photos/id/10/400/300',
        stock: 18
    },
    {
        name: 'Wireless Earbuds',
        category: 'Other Items',
        price: 9900.00, // Price in Naira
        description: 'Compact wireless earbuds with noise cancellation and 8-hour battery life.',
        imageUrl: 'https://picsum.photos/id/237/400/300',
        stock: 40
    },
    {
        name: 'Travel Backpack',
        category: 'Bags',
        price: 24000.00, // Price in Naira
        description: 'Large capacity backpack with multiple compartments, perfect for travel.',
        imageUrl: 'https://picsum.photos/id/250/400/300',
        stock: 10
    },
    {
        name: 'Silk Scarf',
        category: 'Other Items',
        price: 5200.00, // Price in Naira
        description: 'Luxurious 100% silk scarf with a vibrant abstract pattern.',
        imageUrl: 'https://picsum.photos/id/270/400/300',
        stock: 60
    }
];

// Function to seed products
const seedProducts = async () => {
    try {
        // 1. Check if products already exist
        const productCount = await Product.countDocuments();
        
        if (productCount > 0) {
            console.log('✅ Product Seeder: Products already exist in the database. Skipping seeding.');
            return;
        }

        // 2. Insert the sample products
        await Product.insertMany(sampleProducts);
        
        console.log(`✅ Product Seeder: Successfully seeded ${sampleProducts.length} sample products.`);
    } catch (error) {
        console.error('❌ Product Seeder: Failed to seed products.', error.message);
        // Do NOT call process.exit(1) here if this is part of a larger server start process.
    }
};

module.exports = seedProducts;