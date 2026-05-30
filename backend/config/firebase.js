const admin = require('firebase-admin');
require('dotenv').config();

admin.initializeApp({
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
});

const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };
