from urllib.parse import parse_qs
import os
import json

 
def app(environ, start_response):

    #  On récupère l'adresse IP du client
    userIP = environ.get('REMOTE_ADDR')
    # Si l'application est derrière un proxy, l'adresse IP réelle peut être dans l'en-tête X-Forwarded-For
    if environ.get('HTTP_X_FORWARDED_FOR'):
        userIP = environ.get('HTTP_X_FORWARDED_FOR').split(',')[0].strip()  # Prendre la première adresse IP de la liste

    # ------- Récupération des données du joueur -------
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


    # On enregistre dans les données du joueur que la dernière page visitée est celle ci
    user_datas["lastPageOpened"] = "map.py"
    users[userIP] = user_datas
    with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
        json.dump(users, users_table, indent=4, ensure_ascii=False)




    # ----- Récupération des dialogues stoqués dans les fichiers de /dialogue -----
    dialogues = {} 

    # table pour transformer les mentions de valeurs comme le nom du player "{player_name}" par leur vrai valeur
    replacements = {"{player_name}": user_datas["userName"], "{player_age}": user_datas["userAge"]}
    
    # Liste tous les fichiers dans le dossier
    for nom_fichier in os.listdir("character_dialogs"):
        chemin_fichier = os.path.join("character_dialogs/", nom_fichier)

        # Vérifie si c'est un fichier (et non un sous-dossier)
        if os.path.isfile(chemin_fichier):
            with open(chemin_fichier, 'r', encoding='utf-8') as fichier:
                contenu = fichier.read()

                for what, to in replacements.items():
                    contenu = contenu.replace(what, to)

                dialogues[nom_fichier] = contenu

    dialogues_str = ""
    for nom_fichier, dialogue in dialogues.items():

        dialogues_str+= f" <div id='{nom_fichier}'> {dialogue} </div>"


    html = f"""

    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <title>Carte - NSIgame</title>

        <link rel="stylesheet" href="styles/test.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    </head>
    <body>
        <div id="tests" style="display:none">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Map.py
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br><br>

        <div id="game" style="text-align:center"></div>
        
        <div id="player_datas" style="display:none">
            <h2> Données détectées du joueur : </h2>
            {joueur_joueuse} s'appelle {user_datas["userName"]} <br>
            {joueur_joueuse} a {user_datas["userAge"]} ans <br>
            {joueur_joueuse} a comme couleur préférée le {user_datas["userFavoriteColor"]} <br>
            {joueur_joueuse} pense avoir une note d'intelligence de {user_datas["userIntelligence"]} <br>
            {joueur_joueuse} a choisi comme premier choix {user_datas["userFirstChoice"]} <br>
        </div>

        <div id="dialogs" style="display:none">
            <h2> Dialogues :  </h2>
            {dialogues_str}
        </div>
        <div id="player-positionx" style="display:none">{user_datas["userPosition"][0]}</div>
        <div id="player-positiony" style="display:none">{user_datas["userPosition"][1]}</div>

        

        <script src="code/global.js"></script>
        <script type="module" src="code/map.js"></script>
        <script src="code/test.js"></script>
    </body>
    </html>



    """

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
