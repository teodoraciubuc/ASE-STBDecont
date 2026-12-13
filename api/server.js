const express = require('express');
const db = require('./firestore');

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware pentru procesarea datelor JSON
app.use(express.json());

// Middleware pentru afisarea cererilor in terminal
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

// Ruta de verificare a serverului
app.get('/api/health', (req, res) => {
    res.status(200).json({
        message: 'Serverul functioneaza!'
    });
});

app.listen(PORT, () => {
    console.log(`Serverul ruleaza pe http://localhost:${PORT}`);
});