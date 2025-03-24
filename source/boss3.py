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
        





    # Si le joueur a atteint la progression dans le jeu pour jouer au minijeu (après l'introduction)
    if user_datas["gameProgression"] >= 1:
        








        # Si le joueur arrive sur la page d'accueil du minijeu
        if user_datas["bossesDatas"]["boss3"]["actualLevel"] < 1 or user_datas["lastPageOpened"] != "boss3.py":
            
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
                <div id="tests" style="display:none">
                    <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Boss3.py : Livia Des Fontaines, boss de la culture générale
                    <div id="nocss"> CSS inaccessible</div>
                    <div id="noJS"> JS inaccessible</div>
                </div>
                
                <!--Ce mini jeu est en cours de développement. Vous devrez attendre les prochaines mises à jour pour y jouer !
                Il vous est conseillé de retourner sur <a href="map.py">map.py</a>--> <br><br> 
                
                Choisissez le thème de votre quiz : <br>
                
                <button id="all-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'all'}, 'minigamesDataProcessing.py', true)"> Tous les thèmes</button>
                <button id="art-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'art'}, 'minigamesDataProcessing.py', true)"> Art</button>
                <button id="science-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'science'}, 'minigamesDataProcessing.py', true)"> Sciences</button>
                <button id="history-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'history'}, 'minigamesDataProcessing.py', true)"> Histoire</button>
            


                <script src="code/global.js"></script>
                <script src="code/boss3.js"></script>
                <script src="code/test.js"></script>
            </body>
            </html>



            """



        



        # Si le joueur est déjà en train de jouer
        else:
            questions = {}

            # ----- Récupération des questions stoquées dans les fichiers ./minigamesDatas/quiz/questionsArt.json -----
            questionsArt = {}
            with open("minigamesDatas/quiz/questionsArt.json", 'r', encoding='utf-8-sig') as questions_file:
                questionsArt = json.loads(questions_file.read())
            
            questionsScience = {}
            with open("minigamesDatas/quiz/questionsSciences.json", 'r', encoding='utf-8-sig') as questions_file:
                questionsScience = json.loads(questions_file.read())
        
            questionsHistory = {}
            with open("minigamesDatas/quiz/questionsHistory.json", 'r', encoding='utf-8-sig') as questions_file:
                questionsHistory = json.loads(questions_file.read())

            if (user_datas["bossesDatas"]["boss3"]["actualTheme"] == "all"):
                # Fusionner les questions par niveau
                for level in questionsArt.keys():
                    # Combiner les dictionnaires de questions pour chaque niveau
                    questions[level] = {**questionsArt[level], **questionsScience[level], **questionsHistory[level]}
                
            elif (user_datas["bossesDatas"]["boss3"]["actualTheme"] == "art"):
                questions = questionsArt
            elif (user_datas["bossesDatas"]["boss3"]["actualTheme"] == "science"):
                questions = questionsScience
            elif (user_datas["bossesDatas"]["boss3"]["actualTheme"] == "history"):
                questions = questionsHistory

            questions_str = json.dumps(questions[f"level{user_datas['bossesDatas']['boss3']['actualLevel']}"], indent=4, ensure_ascii=False)

            # ----- Création de la page in game -----
            html = f"""

            <!DOCTYPE html>
            <html lang="fr">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">

                <title>Boss 3 : Livia Des Fontaines</title>

                <link rel="stylesheet" href="styles/test.css">
                <link rel="stylesheet" href="styles/fireworks.css">
                <link rel="stylesheet" href="styles/boss3.css">
                <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
            </head>
            <body>
                <div id="tests" style="display:none">
                    <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Boss3.py : Livia Des Fontaines, boss de la culture générale
                    <div id="nocss"> CSS inaccessible</div>
                    <div id="noJS"> JS inaccessible</div>
                </div>

                <div id="questions" style="display:none">
                    {questions_str}
                </div>

                Thème actuel : {user_datas["bossesDatas"]["boss3"]["actualTheme"]}

                <header>
                    <div id="level_num">{user_datas["bossesDatas"]["boss3"]["actualLevel"]}</div>
                    <div id="progress_bar">
                        <!--<div id="unit1" class="unit" style="border-start-start-radius: 50px; border-end-start-radius: 50px;"></div>
                        <div id="unit2" class="unit"></div>
                        <div id="unit3" class="unit"></div>
                        <div id="unit4" class="unit"></div>
                        <div id="unit5" class="unit"></div>
                        <div id="unit6" class="unit"></div>
                        <div id="unit7" class="unit"></div>
                        <div id="unit8" class="unit"></div>
                        <div id="unit9" class="unit"></div>
                        <div id="unit10" class="unit"  style="border-start-end-radius: 50px; border-end-end-radius: 50px;"></div>-->
                    </div>
                </header>
                <h1 id="question"></h1>
                <img id="main_image" src="assets\minigames\quiz\\banksy.jpg" alt="image de la question">
                <div id="choices">
                    <div id="choice1" class="choice activated"> 
                        <div id="choice1_text">1- </div> 
                        <img id="choice1_image" alt="image du choix 1">
                    </div>
                    <div id="choice2" class="choice activated"> 
                        <div id="choice2_text">2- </div>
                        <img id="choice2_image" alt="image du choix 2">
                    </div>
                    <div id="choice3" class="choice activated"> 
                        <div id="choice3_text">3- </div>
                        <img id="choice3_image" alt="image du choix 3">
                    </div>
                    <div id="choice4" class="choice activated"> 
                        <div id="choice4_text">4- </div>
                        <img id="choice4_image" alt="image du choix 4">
                    </div>
                    <!-- Onclicks dans le javascript -->
                </div>
                <div id="explications">
                    <div id="next_question_button">Prochaine question ➞</div>
                    <h2>Bonne ou mauvaise réponse !</h2>
                    <p>explication</p>
                </div>

                <script src="code/global.js"></script>
                <script src="code/fireworks.js"></script>
                <script src="code/boss3.js"></script>
                <script>
                    const questionManager = new QuestionsManager()
                </script>
                <script src="code/test.js"></script>
            </body>
            </html>



            """




       
    else:
        html = f"""
        <script>
            window.location.href = "map.py";
        </script>
        """
        start_response('200 OK', [('Content-Type', 'text/html')])
        return [html.encode('utf-8')]




    # On enregistre dans les données du joueur que la dernière page visitée est celle ci
    user_datas["lastPageOpened"] = "boss3.py"
    users[userIP] = user_datas
    with open("userDatas/users.json", 'w', encoding='utf-8') as users_table:
        json.dump(users, users_table, indent=4, ensure_ascii=False)



    

    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]
