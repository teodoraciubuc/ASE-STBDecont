const express = require('express');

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
// Rutele pentru perioadele de depunere
app.use('/api/periods', require('./routes/periods'));
// Rutele pentru cererile de decontare
app.use('/api/requests', require('./routes/requests'));
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Serverul ruleaza pe http://localhost:${PORT}`);
});