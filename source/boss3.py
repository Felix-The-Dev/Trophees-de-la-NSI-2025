# Structure de base d'une page

from urllib.parse import parse_qs
import os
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


    # ----- Récupération des questions stoqués dans les fichiers ./minigames datas/quiz minigame/questions.json -----
    questions = {}
    
    if os.path.isfile("minigames datas/quiz minigame/questions.json"):
        with open("minigames datas/quiz minigame/questions.json", 'r', encoding='utf-8') as fichier:
            questions = json.loads(fichier.read())



    html = f"""

    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Boss 3 : Livia Des Fontaines</title>

        <link rel="stylesheet" href="styles/test.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    </head>
    <body>
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Boss3.py : Livia Des Fontaines, boss de la culture générale
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br>
        
        <div id="player_datas">
            <h2> Données détectées du joueur : </h2>
            {joueur_joueuse} s'appelle {user_datas["userName"]} <br>
            {joueur_joueuse} a {user_datas["userAge"]} ans <br>
            {joueur_joueuse} a comme couleur préférée le {user_datas["userFavoriteColor"]} <br>
            {joueur_joueuse} pense avoir une note d'intelligence de {user_datas["userIntelligence"]} <br>
            {joueur_joueuse} a choisi comme premier choix {user_datas["userFirstChoice"]} <br>
        </div><br>

        Ce mini jeu est en cours de développé. Vous devrez attendre les prochaines mises à jour pour y jouer !
        Il vous est conseillé de retourner sur <a href="map.py">map.py</a>

        

        


        <script src="code/test.js"></script>
    </body>
    </html>



    """

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
