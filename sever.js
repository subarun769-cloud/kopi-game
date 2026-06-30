const express = require('express');
const path = require('path');

const app = express();
app.use(express.static('public'));

// Mengarahkan halaman utama ke index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Jalankan server lokal (untuk testing sebelum dipublish)
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

module.exports = app;