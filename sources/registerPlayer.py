from urllib.parse import parse_qs
import json
from datetime import datetime

# à terme, faire avec des cookies ?

def app(environ, start_response):
    user_datas = {}
    
    # Vérifie si la méthode de requête est POST
    if environ['REQUEST_METHOD'] == 'POST':
        content_length = int(environ.get('CONTENT_LENGTH', 0))
        post_data = environ['wsgi.input'].read(content_length).decode('utf-8')
        post_data = parse_qs(post_data)


        user_datas["userName"] = post_data.get('userName', ['Utilisateur inconnu'])[0]
        user_datas["Date"] = post_data.get('Date', ['Date inconnue'])[0]
        user_datas["userAge"] = post_data.get('userAge', ['unknown'])[0]
        user_datas["e"] = post_data.get('e', [''])[0]
        user_datas["userFavoriteColor"] = post_data.get('userFavoriteColor', ['unknown'])[0]
        user_datas["userIntelligence"] = post_data.get('userIntelligence', ['unknown'])[0]
        user_datas["userFirstChoice"] = post_data.get('userFirstChoice', ['unknown'])[0]
    
    else:
        # Si ce n'est pas une requête POST, définir des valeurs par défaut
        user_datas["userName"] = "Utilisateur inconnu"
        user_datas["Date"] = "unknown"
        user_datas["userAge"] = "unknown"
        user_datas["e"] = ""
        user_datas["userFavoriteColor"] = "unknown"
        user_datas["userIntelligence"] = "unknown"
        user_datas["userFirstChoice"] = "unknown"

    user_datas["gameProgression"] = 1
    user_datas["userPosition"] = [3000, 5600]
    print("postion changée : ", user_datas["userPosition"])
    user_datas["lastPageOpened"] = "index.py"
    user_datas["bossesDatas"] = {
            "boss1":{
                "maxLevel":0,
                "actualLevel":0
            },
            "boss2":{
                "maxLevel":0,
                "actualLevel":0
            },
            "boss3":{
                "maxLevel":0,
                "actualTheme":"undefined",
                "actualLevel":0
            },
            "boss4":{
                "maxLevel":0,
                "actualLevel":0
            },
            "boss5":{
                "maxLevel":0,
                "actualLevel":0
            }
        }



    # On récupère les données de tous les utilisateurs
    with open("userDatas/users.json", "r", encoding='utf-8') as original:
        users = json.load(original)
        
        
    # On enregistre ou modifie les donnée de notree utilisateur
    with open("userDatas/users.json", "w", encoding='utf-8') as modified, open("userDatas/logs.txt", "w", encoding='utf-8') as logs:
        #  L'adresse IP du client sert d'id
        userIP = environ.get('REMOTE_ADDR')
        # Si l'application est derrière un proxy, l'adresse IP réelle peut être dans l'en-tête X-Forwarded-For
        if environ.get('HTTP_X_FORWARDED_FOR'):
            userIP = environ.get('HTTP_X_FORWARDED_FOR').split(',')[0].strip()  # Prendre la première adresse IP de la liste
        

        # Si l'utilisateur s'est déjà enregistré, on ne modifie pas la date de sa première "connection" au jeu
        # if userIP in users:
        #     user_datas["Date"] = users[userIP]["Date"]
        users[userIP] = user_datas

        json.dump(users, modified, indent=4, ensure_ascii=False)
        

        actual_hour_date = datetime.now()
        logs.write(f"{actual_hour_date} : User \"{user_datas['userName']}\" registered !")
        

    print("nouveau joueur enregistré !")

    start_response('200 OK', [])
    return []