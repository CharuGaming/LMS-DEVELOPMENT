const User = require('../models/User');

// @desc    Sync user from Firebase to MongoDB (Login/Register)
// @route   POST /api/auth/sync
// @access  Private
exports.syncUser = async (req, res) => {
    try {
        const { uid, email, name, picture } = req.firebaseUser;

        // Check if user exists
        let user = await User.findOne({ firebaseUid: uid });

        if (!user) {
            // Create new user
            user = await User.create({
                firebaseUid: uid,
                email,
                displayName: name || 'User',
                photoURL: picture || ''
            });
            console.log(`New user created: ${user.email}`);
        } else {
            // Update existing user info if changed
            // user.displayName = name || user.displayName;
            // user.photoURL = picture || user.photoURL;
            // await user.save();
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error('Sync User Error:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
// Verify User & Get Role
exports.verifyUser = async (req, res) => {
    try {
        const user = await User.findOne({ firebaseUid: req.firebaseUser.uid });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({
            user: {
                name: user.name,
                email: user.email,
                role: user.role,
                photoURL: user.photoURL
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('purchasedCourses');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error('Get Me Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

const admin = require('firebase-admin');

// @desc    Delete current user (Wipe Data)
// @route   DELETE /api/auth/me
// @access  Private
exports.deleteUser = async (req, res) => {
    try {
        const { uid } = req.firebaseUser; // From middleware

        // 1. Delete from MongoDB
        const user = await User.findOneAndDelete({ firebaseUid: uid });

        if (!user) {
            return res.status(404).json({ message: 'User not found in database' });
        }

        // 2. Delete from Firebase Auth
        try {
            await admin.auth().deleteUser(uid);
        } catch (firebaseError) {
            console.error('Firebase Delete Error:', firebaseError);
            // Continue even if Firebase delete fails (might already be deleted), but warn
        }

        res.status(200).json({ success: true, message: 'Account and data deleted successfully' });

    } catch (error) {
        console.error('Delete User Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
