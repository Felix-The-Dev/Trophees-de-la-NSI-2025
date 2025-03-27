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
        if action == "map.py":
            print('Données reçue de map.py ! ')
                

            # On met la page actuelle du joueur à 1 pour que quand il choisira so
            user_datas["userPosition"] = [post_data.get('userPositionX', [None])[0], post_data.get('userPositionY', [None])[0]]

            

        elif action == "boss4.py":
            print('Données reçue de boss4.py ! ')

        elif action == "boss5.py":
            print('Données reçue de boss5.py ! ')



        users[userIP] = user_datas
        with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
            json.dump(users, users_table, indent=4, ensure_ascii=False)




    start_response('200 OK', [])
    return []