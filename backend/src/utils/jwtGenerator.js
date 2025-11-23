const jwt = require('jsonwebtoken');

require('dotenv').config(); // Load environment variables from .env file

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

module.exports = generateToken;