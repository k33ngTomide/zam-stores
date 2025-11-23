const User = require('../models/User');

// Use hardcoded values for initial admin setup
// You can remove these defaults once you move to a production environment
const ADMIN_NAME = process.env.ADMIN_NAME || 'Zam Admin';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@zamstores.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '123456'; 

/**
 * Initializes the database by ensuring a default admin user exists.
 */
const initializeAdmin = async () => {
    try {
        // 1. Check if an admin user already exists
        const adminUser = await User.findOne({ email: ADMIN_EMAIL, isAdmin: true });

        if (adminUser) {
            console.log('Admin user already exists. Skipping initialization.');
            return;
        }

        // 2. If no admin found, create the default admin user
        await User.create({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD, // Hashing occurs automatically via the pre-save hook in the User model
            isAdmin: true, // Mark this user as an administrator
        });

        console.log('Default Admin user created successfully!');

    } catch (error) {
        console.error('!!! Failed to initialize Admin user:', error.message);
        // Do not exit the process, allow the server to start even if admin creation fails
    }
};

module.exports = initializeAdmin;