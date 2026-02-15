const admin = require('../config/firebase');
const User = require('../models/User');

// Middleware to verify Firebase ID Token
exports.verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify token with Firebase Admin
        const decodedToken = await admin.auth().verifyIdToken(token);
        req.firebaseUser = decodedToken;

        // Find user in MongoDB
        const user = await User.findOne({ firebaseUid: decodedToken.uid });

        if (!user) {
            // If user doesn't exist in MongoDB but has valid Firebase Token,
            // we might want to force them to hit a /login endpoint to sync,
            // or just return 404 User Not Found until they register.
            // For now, let's attach what we have or return error.
            return res.status(401).json({ message: 'User not registered in database' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error('Auth Error:', error);
        return res.status(401).json({ message: 'Invalid token' });
    }
};

// Middleware to checking roles
exports.checkRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Access denied: Insufficient permissions' });
        }
        next();
    };
};
