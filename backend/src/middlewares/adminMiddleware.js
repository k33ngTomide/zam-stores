// Middleware to ensure the authenticated user is an administrator

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next(); // User is authenticated AND is an admin, proceed to the route handler
    } else {
        res.status(403).json({ 
            message: 'Not authorized as an admin. Access denied.' 
        }); 
    }
};

module.exports = { admin };