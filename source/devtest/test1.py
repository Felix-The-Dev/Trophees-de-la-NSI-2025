# Structure de base d'une page

from urllib.parse import parse_qs
import json


def app(environ, start_response):
    # Récupération des données
    with open('userDatas/users.json', 'r', encoding='utf-8') as users_table:
        users = json.load(users_table)

        #  On récupère l'adresse IP du client
        userIP = environ.get('REMOTE_ADDR')
        # Si l'application est derrière un proxy, l'adresse IP réelle peut être dans l'en-tête X-Forwarded-For
        if environ.get('HTTP_X_FORWARDED_FOR'):
            userIP = environ.get('HTTP_X_FORWARDED_FOR').split(',')[0].strip()  # Prendre la première adresse IP de la liste
        
        # Si l'utilisateur s'est bien déjà "connecté" via le fichier index.py
        if userIP in users:
            user_datas = users[userIP]
        else:
            # Sinon, on le redirige vers index.py
            html = f"""
            <script>
                window.location.href = "map.py";
            </script>
            """
            start_response('200 OK', [('Content-Type', 'text/html')])
            return [html.encode('utf-8')]
        
        joueur_joueuse = "La joueuse" if user_datas["e"] == "e" else "Le joueur"



    html = f"""

    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Titre de la Page</title>

        <link rel="stylesheet" href="styles/test.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    </head>
    <body>
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Test1.py
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br>


        


        <script src="code/test.js"></script>
    </body>
    </html>



    """

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
