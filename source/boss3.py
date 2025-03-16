# Structure de base d'une page

from urllib.parse import parse_qs
import os
import json


def app(environ, start_response):

    # Récupération des données
    users = {}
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


    # ----- Récupération des questions stoquées dans les fichiers ./minigamesDatas/quiz/questionsArt.json -----
    questions = {}

    # Si le joueur a atteint la progression dans le jeu pour jouer au minijeu (après l'introduction)
    if user_datas["gameProgression"] >= 1:
        
        # Si le joueur arrive sur la page de jeu
        if user_datas["bossesDatas"]["boss3"]["actualLevel"] < 1:
            user_datas["bossesDatas"]["boss3"]["actualLevel"] = 1
            users[userIP] = user_datas
            with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
                json.dump(users, users_table, indent=4, ensure_ascii=False)

        # Si le joueur est déjà en train de jouer
        else:
            with open("minigamesDatas/quiz/questionsArt.json", 'r', encoding='utf-8-sig') as questions_file:
                allQuestions = json.loads(questions_file.read())
                questions = json.dumps(allQuestions[f"level{user_datas['bossesDatas']['boss3']['actualLevel']}"], indent=4, ensure_ascii=False)
                


        
    else:
        html = f"""
        <script>
            window.location.href = "map.py";
        </script>
        """
        start_response('200 OK', [('Content-Type', 'text/html')])
        return [html.encode('utf-8')]

    # ----- Création de la page -----
    html = f"""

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
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Boss3.py : Livia Des Fontaines, boss de la culture générale
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div>

        <div id="questions" style="display:none">
            {questions}
        </div>

        <!-- <br><br>
        
        Ce mini jeu est en cours de développement. Vous devrez attendre les prochaines mises à jour pour y jouer !
        Il vous est conseillé de retourner sur <a href="map.py">map.py</a> -->
        
        <div id="level_num"></div>
        <div id="progress_bar">
            <div id="unit1" class="unit" style="border-start-start-radius: 50px; border-end-start-radius: 50px;"></div>
            <div id="unit2" class="unit"></div>
            <div id="unit3" class="unit"></div>
            <div id="unit4" class="unit"></div>
            <div id="unit5" class="unit"></div>
            <div id="unit6" class="unit"></div>
            <div id="unit7" class="unit"></div>
            <div id="unit8" class="unit"></div>
            <div id="unit9" class="unit"></div>
            <div id="unit10" class="unit"  style="border-start-end-radius: 50px; border-end-end-radius: 50px;"></div>
        </div>
        <h1 id="question"></h1>
        <img id="main_image" src="assets\minigames\quiz\\banksy.jpg" alt="image de la question">
        <div id="choices">
            <div id="choice1" class="choice activated" onclick="questionManager.verifChoice(1)"> 
                <div id="choice1_text">1- </div> 
                <img id="choice1_image" alt="image du choix 1">
            </div>
            <div id="choice2" class="choice activated" onclick="questionManager.verifChoice(2)"> 
                <div id="choice2_text">2- </div>
                <img id="choice2_image" alt="image du choix 2">
            </div>
            <div id="choice3" class="choice activated" onclick="questionManager.verifChoice(3)"> 
                <div id="choice3_text">3- </div>
                <img id="choice3_image" alt="image du choix 3">
            </div>
            <div id="choice4" class="choice activated" onclick="questionManager.verifChoice(4)"> 
                <div id="choice4_text">4- </div>
                <img id="choice4_image" alt="image du choix 4">
            </div>
        </div>
        <div id="explications">
            <div id="next_question_button" onclick="questionManager.loadNewQuestion(4)">Prochaine question ➞</div>
            <h2>Bonne ou mauvaise réponse !</h2>
            <p>explication</p>
        </div>
        <script src="code/boss3.js"></script>
        <script>
            const questionManager = new QuestionsManager()
        </script>
        <script src="code/test.js"></script>
    </body>
    </html>



    """

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
