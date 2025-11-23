const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect } = require('../middlewares/authMiddleware'); // Existing Auth
const { admin } = require('../middlewares/adminMiddleware'); // NEW Admin Check


router.get('/', productController.getProducts);     // GET /api/products (Public)
router.get('/:id', productController.getProductById); // GET /api/products/:id (Public)

router.route('/')
    .post(protect, admin, productController.createProduct); // POST /api/products (Protected by Admin)

router.route('/:id')
    .put(protect, admin, productController.updateProduct); // PUT /api/products/:id (Protected by Admin)


module.exports = router;