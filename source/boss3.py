# Structure de base d'une page

from urllib.parse import parse_qs
import os
import json


def app(environ, start_response):


    #  On récupère l'adresse IP du client
    userIP = environ.get('REMOTE_ADDR')
    # Si l'application est derrière un proxy, l'adresse IP réelle peut être dans l'en-tête X-Forwarded-For
    if environ.get('HTTP_X_FORWARDED_FOR'):
        userIP = environ.get('HTTP_X_FORWARDED_FOR').split(',')[0].strip()  # Prendre la première adresse IP de la liste

    # Récupération des données
    users = {}
    with open('userDatas/users.json', 'r', encoding='utf-8') as users_table:
        users = json.load(users_table)
        
        # Si l'utilisateur s'est bien déjà "connecté" via le fichier index.py
        if userIP in users:
            user_datas = users[userIP]
            joueur_joueuse = "La joueuse" if user_datas["e"] == "e" else "Le joueur"
        else:
            # Sinon, on le redirige vers index.py
            html = f"""
            <script>
                window.location.href = "index.py";
            </script>
            """
            start_response('200 OK', [('Content-Type', 'text/html')])
            return [html.encode('utf-8')]
    
        # On met la page actuelle du joueur à 1 pour que quand il choisira so
        user_datas["bossesDatas"]["boss3"]["actualLevel"] = 1
        users[userIP] = user_datas
        with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
            json.dump(users, users_table, indent=4, ensure_ascii=False)


    # ----- Création de la page d'accueil du minijeu -----
    html = """

    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Boss 3 : Livia Des Fontaines</title>

        <link rel="stylesheet" href="styles/test.css">
        <link rel="stylesheet" href="styles/boss3.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    </head>
    <body>
        
        <!--Ce mini jeu est en cours de développement. Vous devrez attendre les prochaines mises à jour pour y jouer !
        Il vous est conseillé de retourner sur <a href="map.py">map.py</a>--> <br><br> 
        
        <h1>Choisissez le thème de votre quiz : </h1><br>
        
        <button id="all-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'all'}, 'minigamesDataProcessing.py');window.location.href = 'boss3 ingame.py';"> Tous les thèmes</button>
        <button id="art-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'art'}, 'minigamesDataProcessing.py');window.location.href = 'boss3 ingame.py';"> Art</button>
        <button id="science-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'science'}, 'minigamesDataProcessing.py');window.location.href = 'boss3 ingame.py';"> Sciences</button>
        <button id="history-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'history'}, 'minigamesDataProcessing.py');window.location.href = 'boss3 ingame.py';"> Histoire</button>
    


        <script src="code/global.js"></script>
        <script src="code/boss3.js"></script>
        <script src="code/test.js"></script>
    </body>
    </html>



    """





    # On enregistre dans les données du joueur que la dernière page visitée est celle ci
    user_datas["lastPageOpened"] = "boss3.py"
    users[userIP] = user_datas
    with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
        json.dump(users, users_table, indent=4, ensure_ascii=False)



    

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
