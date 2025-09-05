const express = require('express');
const router = express.Router();
const path = require('path');

router.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, '../views', 'services.html'));
});

module.exports = router;