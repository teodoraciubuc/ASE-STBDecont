 const { initializeApp, applicationDefault } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

// Initializarea Firebase Admin SDK
const app = initializeApp({
    credential: applicationDefault(),
    projectId: process.env.FIREBASE_PROJECT_ID
});

// Obtinerea instantei Firestore
const db = getFirestore(app);

// Exportarea conexiunii
module.exports = db;