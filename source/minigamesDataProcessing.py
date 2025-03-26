from urllib.parse import parse_qs
import json
from datetime import datetime


def app(environ, start_response):
    
    # Vérifie si la méthode de requête est POST (cette page ne sert qu'à traiter les données envoyées en post)
    if environ['REQUEST_METHOD'] == 'POST':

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
            else:
                # Sinon, on le redirige vers index.py
                html = f"""
                <script>
                    window.location.href = "index.py";
                </script>
                """
                start_response('200 OK', [('Content-Type', 'text/html')])
                return [html.encode('utf-8')]
        





        content_length = int(environ.get('CONTENT_LENGTH', 0))
        post_data = environ['wsgi.input'].read(content_length).decode('utf-8')
        post_data = parse_qs(post_data)


        action = post_data.get('action', [None])[0]
        if action == "boss1.py":
            print('Données reçue de boss1.py ! ')

        elif action == "boss2.py":
            print('Données reçue de boss2.py ! ')

        elif action == "boss3.py":
            print('Données reçue de boss3.py ! ')

            # si on reçois un thème de minijeu :
            if isinstance(post_data.get('minigameTheme', [None])[0], str) and post_data.get('minigameTheme', [None])[0] in ["all", "art", "science", "history"]:
                
                print(post_data.get('minigameTheme', [None])[0])
                print(isinstance(post_data.get('minigameTheme', [None])[0], str))

                # On met la page actuelle du joueur à 1 pour que quand il choisira so
                user_datas["bossesDatas"]["boss3"]["actualTheme"] = post_data.get('minigameTheme', [None])[0]
                user_datas["bossesDatas"]["boss3"]["actualLevel"] = 1

            # si on reçois un score :
            if isinstance(post_data.get('levelReached', [None])[0], str):
                levelReached = int(post_data.get('levelReached', [None])[0])
                
                # On met le score du joueur dans son fichier
                user_datas["bossesDatas"]["boss3"]["actualLevel"] = levelReached

                if user_datas["bossesDatas"]["boss3"]["maxLevel"] < levelReached:
                    user_datas["bossesDatas"]["boss3"]["maxLevel"] = levelReached

            # si le joueur a perdu :
            if isinstance(post_data.get('playerLost', [None])[0], str) and post_data.get('playerLost', [None])[0]:
                
                # On met le score du joueur dans son fichier
                user_datas["bossesDatas"]["boss3"]["actualLevel"] = 1
                print("Le joueur a perdu !, réinitialisé à :", user_datas["bossesDatas"]["boss3"]["actualLevel"])


            

        elif action == "boss4.py":
            print('Données reçue de boss4.py ! ')

        elif action == "boss5.py":
            print('Données reçue de boss5.py ! ')



        users[userIP] = user_datas
        with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
            json.dump(users, users_table, indent=4, ensure_ascii=False)




    start_response('200 OK', [])
    return []