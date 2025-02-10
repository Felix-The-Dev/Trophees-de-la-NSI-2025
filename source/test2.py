from urllib.parse import parse_qs

def app(environ, start_response):
    # Récupère les données POST
    post_data = parse_qs(environ['wsgi.input'].read().decode('utf-8'))

    userName = post_data.get('name', ['?'])[0]
    userAge = post_data.get('age', ['?'])[0]
    e = post_data.get('e', ['?'])[0]
    userFavoriteColor = post_data.get('color', ['?'])[0]
    userIntelligence = post_data.get('intelligence', ['?'])[0]
    userFirstChoice = post_data.get('firstChoice', ['?'])[0]

    joueur_joueuse = "La joueuse" if e == "e" else "Le joueur"

    html = f"""
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document de Test</title>
        <link rel="stylesheet" href="styles/test.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
        <script src="code/test.js"></script>
    </head>
    <body>
        <img src="assets/cat.png" alt="image d'un chat ici">
        <div id="nocss"> CSS inaccessible</div>
        <div id="noJS"> JS inaccessible</div>
        <div>
            <h2> Données reçues en post : </h2>
            {joueur_joueuse} s'appelle {userName}
            {joueur_joueuse} a {userAge} ans
            {joueur_joueuse} a comme couleur préférée le {userFavoriteColor}
            {joueur_joueuse} pense avoir une note d'intelligence de {userIntelligence}
            {joueur_joueuse} a choisi comme premier choix {userFirstChoice}
        </div>
    </body>
    </html>
    """
    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]