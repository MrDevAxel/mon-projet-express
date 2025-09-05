function checkBusinessHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // 0 (dimanche) à 6 (samedi)
    const hour = now.getHours();
    
    // Vérifier si c'est un jour ouvré (lundi à vendredi) et heure ouvrable (9h à 17h)
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // Continuer vers la route
    } else {
        // Renvoyer une page d'indisponibilité
        res.send(`
            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Hors horaires d'ouverture</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <header>
                    <h1>Application Web</h1>
                </header>
                <main class="closed-message">
                    <h2>Hors des heures d'ouverture</h2>
                    <p>Notre application web est disponible uniquement du lundi au vendredi, de 9h à 17h.</p>
                    <p>Veuillez revenir pendant nos heures d'ouverture.</p>
                </main>
            </body>
            </html>
        `);
    }
}

module.exports = checkBusinessHours;