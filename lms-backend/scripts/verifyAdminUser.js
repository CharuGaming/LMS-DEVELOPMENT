const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const admin = require('firebase-admin');
const User = require('../models/User');
const fs = require('fs');

const verifyAdmin = async () => {
    try {
        // 1. Initialize Firebase Admin
        const serviceAccountPath = path.resolve(__dirname, '../config/serviceAccountKey.json');
        if (!fs.existsSync(serviceAccountPath)) {
            console.error('Service account not found');
            process.exit(1);
        }
        const serviceAccount = require(serviceAccountPath);

        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        }

        // 2. Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);

        const email = 'admin@lms.com';

        // Check Firebase
        let firebaseUser;
        try {
            firebaseUser = await admin.auth().getUserByEmail(email);
            console.log(`[FIREBASE] User found: ${firebaseUser.email} (UID: ${firebaseUser.uid})`);
        } catch (e) {
            console.error(`[FIREBASE] User NOT found: ${e.message}`);
        }

        // Check MongoDB
        const mongoUser = await User.findOne({ email });
        if (mongoUser) {
            console.log(`[MONGODB] User found: ${mongoUser.email} (Role: ${mongoUser.role})`);
        } else {
            console.error('[MONGODB] User NOT found');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

verifyAdmin();
