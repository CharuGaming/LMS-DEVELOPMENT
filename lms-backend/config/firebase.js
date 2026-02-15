const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

try {
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (!serviceAccountPath) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT environment variable is not set.');
    }

    // Resolve path relative to the process cwd
    const resolvedPath = path.resolve(process.cwd(), serviceAccountPath);

    const serviceAccount = JSON.parse(
        fs.readFileSync(resolvedPath, 'utf8')
    );

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log("Firebase Admin Initialized");
} catch (error) {
    console.warn("Firebase Admin Initialization Failed:", error.message);
}

module.exports = admin;
