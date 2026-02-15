const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const admin = require('firebase-admin');
const fs = require('fs');

const resetPassword = async () => {
    try {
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

        const email = 'admin@lms.com';
        const newPassword = 'admin123';

        const user = await admin.auth().getUserByEmail(email);
        await admin.auth().updateUser(user.uid, {
            password: newPassword
        });

        console.log(`Password for ${email} has been reset to: ${newPassword}`);
        process.exit();
    } catch (error) {
        console.error('Error resetting password:', error);
        process.exit(1);
    }
};

resetPassword();
