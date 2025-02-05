def handle_request(environ):
    from urllib.parse import parse_qs

    form_data = parse_qs(environ['QUERY_STRING'])
    userName = form_data.get('userName', [''])[0]
    userAge = form_data.get('userAge', [''])[0]
    e = form_data.get('e', [''])[0]
    userFavoriteColor = form_data.get('userFavoriteColor', [''])[0]
    userIntelligence = form_data.get('userIntelligence', [''])[0]
    userFirstChoice = form_data.get('userFirstChoice', [''])[0]

    joueur_joueuse = "Le joueur" if e == "" else "La joueuse"

    html = f"""
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Carte - NSIgame</title>
        <link rel="stylesheet" href="styles/styles.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
        <script src="code/map.js"></script>
    </head>
    <body>
        Map.py
        <br><br>
        Activez Phasers
        <br><br>
        <div id="nocss">fichiers CSS inaccessible</div>
        <div id="noJS">fichiers JS inaccessible</div>
        {joueur_joueuse} s'appelle {userName}
        {joueur_joueuse} a {userAge} ans
        {joueur_joueuse} a comme couleur préférée le {userFavoriteColor}
        {joueur_joueuse} pense avoir une note d'intelligence de {userIntelligence}
        {joueur_joueuse} a choisi comme premier choix {userFirstChoice}
    </body>
    </html>
    """
    return html.encode('utf-8')