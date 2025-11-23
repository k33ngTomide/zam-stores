const Product = require('../models/Product');

/**
 * @desc Get all products
 * @route GET /api/products
 * @access Public
 */
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        // Success response
        res.status(200).json(products);
    } catch (error) {
        console.error('Error fetching products:', error.message);
        res.status(500).json({ message: 'Server error while fetching products.' });
    }
};

/**
 * @desc Get a single product by ID
 * @route GET /api/products/:id
 * @access Public
 */
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        res.status(200).json(product);
    } catch (error) {
        // Handle invalid ID format
        if (error.kind === 'ObjectId') {
             return res.status(400).json({ message: 'Invalid product ID format' });
        }
        console.error('Error fetching single product:', error.message);
        res.status(500).json({ message: 'Server error while fetching product.' });
    }
};

/**
 * @desc Create a new product
 * @route POST /api/products
 * @access Private (Requires User Login) - Admin check to be added later
 */
exports.createProduct = async (req, res) => {
    // We now have req.user thanks to the 'protect' middleware on the route!
    
    // Simple check: Only allow if a user is logged in
    if (!req.user) {
        return res.status(401).json({ message: 'Not authorized to create product' });
    }

    try {
        // We can optionally use req.user._id to track who created the product
        const newProduct = new Product({
            ...req.body,
            // createdBy: req.user._id, // Add this field to the Product model later
        });
        const savedProduct = await newProduct.save();

        res.status(201).json(savedProduct); 

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                message: 'Validation failed', 
                errors: Object.values(error.errors).map(val => val.message) 
            });
        }
        console.error('Error creating product:', error.message);
        res.status(500).json({ message: 'Server error while creating product.' });
    }
};

/**
 * @desc Update an existing product
 * @route PUT /api/products/:id
 * @access Private (Requires User Login)
 */
exports.updateProduct = async (req, res) => {
    // Requires req.user from 'protect' middleware
     if (!req.user) {
        return res.status(401).json({ message: 'Not authorized to update product' });
    }

    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(product);

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                message: 'Validation failed', 
                errors: Object.values(error.errors).map(val => val.message) 
            });
        }
        console.error('Error updating product:', error.message);
        res.status(500).json({ message: 'Server error while updating product.' });
    }
};