const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Temporary route to create admin user in MongoDB
router.post('/admin', async (req, res) => {
    try {
        const email = 'admin@lms.com';
        const name = 'System Admin';
        // We know the UID from the script output: FJdw6B9sQ9YHPQUucuzCBfhyseH2
        // Or if not, we can just put a placeholder and it might fail verify, 
        // BUT the verify logic checks: User.findOne({ firebaseUid: decodedToken.uid })
        // So the UID in Mongo MUST match the one in Firebase.
        // I will use the one I saw in the logs, OR I can accept it in the body.

        let { firebaseUid } = req.body;

        // Fallback or use the one from logs if not provided
        if (!firebaseUid) firebaseUid = 'FJdw6B9sQ9YHPQUucuzCBfhyseH2';

        const user = await User.findOneAndUpdate(
            { email: email },
            {
                firebaseUid: firebaseUid,
                name: name,
                role: 'admin',
                email: email,
                photoURL: `https://ui-avatars.com/api/?name=${name}&background=random`
            },
            { upsert: true, new: true }
        );

        res.json({ message: 'Admin created', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
