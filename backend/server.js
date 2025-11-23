const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db'); 
const productRoutes = require('./src/routes/productRoutes');
const userRoutes = require('./src/routes/userRoutes');
const initializeAdmin = require('./src/seeder/seeder');
const seedProducts = require('./src/seeder/productsSeeder');


// --- Configuration & Initialization ---
require('dotenv').config()
const app = express();
const PORT = process.env.PORT || 4000; // Standard practice is to use port 5000 for backend

connectDB();

initializeAdmin();
seedProducts();


app.use(cors({
    origin: '*', // Assuming Next.js runs on 3000
    methods: 'GET,POST,PUT,DELETE',
}));

app.use(express.json());


// --- Routes ---
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Zam Stores API is running. Access routes via /api/products');
});


app.listen(PORT, () => {
    console.log(`Express server listening on port ${PORT}`);
    console.log(`Product routes available at http://localhost:${PORT}/api/products`);
});