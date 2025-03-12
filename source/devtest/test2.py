from urllib.parse import parse_qs

def app(environ, start_response):
    # Vérifie si la méthode de requête est POST
    if environ['REQUEST_METHOD'] == 'POST':
        content_length = int(environ.get('CONTENT_LENGTH', 0))
        post_data = environ['wsgi.input'].read(content_length).decode('utf-8')
        post_data = parse_qs(post_data)

        userName = post_data.get('name', ['Utilisateur inconnu'])[0]
        userAge = post_data.get('age', ['unknown'])[0]
        e = post_data.get('e', [''])[0]
        userFavoriteColor = post_data.get('color', ['unknown'])[0]
        userIntelligence = post_data.get('intelligence', ['unknown'])[0]
        userFirstChoice = post_data.get('firstChoice', ['unknown'])[0]
    else:
        # Si ce n'est pas une requête POST, définir des valeurs par défaut
        userName = "Utilisateur inconnu"
        userAge = "unknown"
        e = ""
        userFavoriteColor = "unknown"
        userIntelligence = "unknown"
        userFirstChoice = "unknown"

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
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Test2.py
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br>
        <div>
            <h2> Données reçues en post : </h2>
            {joueur_joueuse} s'appelle {userName} <br>
            {joueur_joueuse} a {userAge} ans <br>
            {joueur_joueuse} a comme couleur préférée le {userFavoriteColor} <br>
            {joueur_joueuse} pense avoir une note d'intelligence de {userIntelligence} <br>
            {joueur_joueuse} a choisi comme premier choix {userFirstChoice} <br>
        </div>
    </body>
    </html>
    """
    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]