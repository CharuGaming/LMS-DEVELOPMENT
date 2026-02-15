const path = require('path');
// Load env from one level up (lms-backend root)
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const mongoose = require('mongoose');
const admin = require('firebase-admin');
const fs = require('fs');


const checkConnections = async () => {
    console.log('🔍 Starting Connection Checks...\n');

    // 1. Check MongoDB
    console.log('Please wait... Checking MongoDB...');
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB Connection: SUCCESS');
    } catch (err) {
        console.error('❌ MongoDB Connection: FAILED');
        console.error(err.message);
    }

    // 2. Check Firebase
    console.log('\nChecking Firebase Admin...');
    try {
        const serviceAccountPath = path.resolve(__dirname, '..', process.env.FIREBASE_SERVICE_ACCOUNT);

        if (!fs.existsSync(serviceAccountPath)) {
            throw new Error(`Service account file not found at: ${serviceAccountPath}`);
        }

        const serviceAccount = require(serviceAccountPath);

        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        }
        console.log('✅ Firebase Admin Initialization: SUCCESS');

        // Try a simple operation
        try {
            await admin.auth().listUsers(1);
            console.log('✅ Firebase Auth Connectivity: SUCCESS');
        } catch (authErr) {
            console.error('⚠️ Firebase Auth Connectivity: WARNING (Could be permissions, but SDK initialized)');
            console.error(authErr.message);
        }

    } catch (err) {
        console.error('❌ Firebase Connection: FAILED');
        console.error(err.message);
    }

    console.log('\n🏁 Checks Completed.');
    process.exit(0);
};

checkConnections();
