import admin from 'firebase-admin'
import  serviceAccount  from '../../firebase-service-account.json';

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DB_URL
})

const db = admin.database();
export default db;
