const express = require('express');
const db = require('../firestore');

const router = express.Router();

// perioadelor de depunere
router.get('/', async (req, res) => {
    try {
        const snapshot = await db.collection('periods').get();

        const periods = snapshot.docs.map(doc => {
            const data = doc.data();

            return {
                id: doc.id,
                month: data.month,
                opensAt: data.opensAt.toDate().toISOString(),
                closesAt: data.closesAt.toDate().toISOString()
            };
        });

        res.status(200).json(periods);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Eroare la citirea perioadelor.'
        });
    }
});
// Citirea unei perioade dupa ID
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const doc = await db.collection('periods').doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({
                message: 'Perioada nu a fost gasita.'
            });
        }

        const data = doc.data();

        res.status(200).json({
            id: doc.id,
            month: data.month,
            opensAt: data.opensAt.toDate().toISOString(),
            closesAt: data.closesAt.toDate().toISOString()
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Eroare la citirea perioadei.'
        });
    }
});
module.exports = router;