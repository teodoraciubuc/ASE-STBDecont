const express = require('express');
const db = require('../firestore');

const router = express.Router();

// citire cereri decontare
router.get('/', async (req, res) => {
    try {
        const { month, status } = req.query;

        let query = db.collection('requests');
        // Validarea lunii
        if (month !== undefined &&
            (typeof month !== 'string' ||
                !/^\d{4}-(0[1-9]|1[0-2])$/.test(month))) {

            return res.status(400).json({
                message: 'Luna trebuie sa fie in formatul AAAA-LL.'
            });
        }

        // Statusurile permise
        const validStatuses = [
            'draft',
            'submitted',
            'needs_changes',
            'approved',
            'rejected'
        ];

        // Validarea statusului
        if (status !== undefined && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Status invalid.'
            });
        }
        // Filtrare dupa luna
        if (month) {
            query = query.where('month', '==', month);
        }

        // Filtrare dupa status
        if (status) {
            query = query.where('status', '==', status);
        }

        const snapshot = await query.get();
        const requests = snapshot.docs.map(doc => ({
            ...doc.data(),
            id: doc.id
        }));

        res.status(200).json(requests);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Eroare la citirea cererilor.'
        });
    }
});
// Citirea unei cereri dupa ID
router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const doc = await db.collection('requests').doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({
                message: 'Cererea nu a fost gasita.'
            });
        }

        res.status(200).json({
            ...doc.data(),
            id: doc.id
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Eroare la citirea cererii.'
        });
    }
});
module.exports = router;