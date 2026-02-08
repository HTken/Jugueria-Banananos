const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://TU-PROYECTO.firebaseio.com" // Cámbialo por tu URL de Firebase
});

const db = admin.firestore();

module.exports = { admin, db };