const express = require('express');
const path = require('path');
const checkBusinessHours = require('./middleware/timeCheck');

// Import des routes
const indexRouter = require('./routes/index');
const servicesRouter = require('./routes/services');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration du middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(checkBusinessHours); // Appliquer le contrôle horaire à toutes les routes

// Utilisation des routes
app.use('/', indexRouter);
app.use('/', servicesRouter);
app.use('/', contactRouter);

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});