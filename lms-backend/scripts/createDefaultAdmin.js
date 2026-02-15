const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const admin = require('firebase-admin');
const User = require('../models/User');
const fs = require('fs');

const createAdmin = async () => {
    console.log('--- STARTING ADMIN CREATION ---');

    // 1. Check Env Vars
    const mongoUri = process.env.MONGO_URI;
    console.log(`MONGO_URI: ${mongoUri}`);

    if (!mongoUri) {
        console.error('ERROR: MONGO_URI is undefined. Check .env path.');
        process.exit(1);
    }

    try {
        // 2. Initialize Firebase Admin
        const serviceAccountPath = path.resolve(__dirname, '../config/serviceAccountKey.json');
        console.log(`Service Account Path: ${serviceAccountPath}`);

        if (!fs.existsSync(serviceAccountPath)) {
            throw new Error(`Service account not found at ${serviceAccountPath}`);
        }

        const serviceAccount = require(serviceAccountPath);

        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        }
        console.log('Firebase Admin Initialized');

        const email = 'admin@lms.com';
        const password = 'admin123';
        const name = 'System Admin';
        let firebaseUid;

        // 3. Create Firebase User (Independent of Mongo)
        try {
            console.log(`Checking Firebase for ${email}...`);
            const userRecord = await admin.auth().getUserByEmail(email);
            console.log('Firebase user exists:', userRecord.uid);
            firebaseUid = userRecord.uid;

            // Force update password
            await admin.auth().updateUser(firebaseUid, { password: password });
            console.log('Password updated.');
        } catch (error) {
            if (error.code === 'auth/user-not-found') {
                console.log('Creating new Firebase user...');
                const userRecord = await admin.auth().createUser({
                    email,
                    password,
                    displayName: name,
                    emailVerified: true
                });
                firebaseUid = userRecord.uid;
                console.log('Firebase user created:', firebaseUid);
            } else {
                throw error; // Rethrow other errors
            }
        }

        // 4. Connect to MongoDB
        console.log('Connecting to MongoDB...');
        await mongoose.connect(mongoUri);
        console.log('MongoDB Connected');

        // 5. Create/Update MongoDB User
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

        console.log('-----------------------------------');
        console.log('SUCCESS: ADMIN ACCOUNT READY');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
        console.log(`Role: ${user.role}`);
        console.log('-----------------------------------');

        process.exit(0);
    } catch (error) {
        console.error('FATAL ERROR:', error);
        process.exit(1);
    }
};

createAdmin();
