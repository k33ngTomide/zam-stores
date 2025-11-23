const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    // Basic fields for a product
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        unique: true
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Bags', 'Jewelry', 'Clothes', 'Other Items'] // Enforced categories
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0.01, 'Price must be greater than zero']
    },
    // Optional fields
    description: {
        type: String,
        default: 'No description provided.',
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    imageUrl: {
        type: String,
        // In a real app, you would use a service like AWS S3 or Google Cloud Storage
        default: 'https://placehold.co/400x300/E5E7EB/6B7280?text=Zam+Store'
    },
    stock: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    }
}, {
    // Add createdAt and updatedAt timestamps automatically
    timestamps: true 
});

// Export the Mongoose model based on the schema
module.exports = mongoose.model('Product', productSchema);