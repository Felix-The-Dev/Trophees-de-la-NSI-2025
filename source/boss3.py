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
                <div id="tests">
                    <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Boss3.py : Livia Des Fontaines, boss de la culture générale
                    <div id="nocss"> CSS inaccessible</div>
                    <div id="noJS"> JS inaccessible</div>
                </div>
                
                Ce mini jeu est en cours de développement. Vous devrez attendre les prochaines mises à jour pour y jouer !
                Il vous est conseillé de retourner sur <a href="map.py">map.py</a>
                
                Choisissez le thème du quiz :
                <ul>
                    <li id="all-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'all'}, 'minigamesDataProcessing.py'); window.location.reload()"> Tous les thèmes</li>
                    <li id="art-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'art'}, 'minigamesDataProcessing.py'); window.location.reload()"> Art</li>
                    <li id="science-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'science'}, 'minigamesDataProcessing.py'); window.location.reload()"> Sciences</li>
                    <li id="history-theme-button" class="theme-button" onclick="sendData({action:'boss3.py', minigameTheme:'history'}, 'minigamesDataProcessing.py'); window.location.reload()"> Histoire</li>
                </ul>


                <script src="code/global.js"></script>
                <script src="code/boss3.js"></script>
                <script src="code/test.js"></script>
            </body>
            </html>



            """








        # Si le joueur est déjà en train de jouer
        else:
            
            # ----- Récupération des questions stoquées dans les fichiers ./minigamesDatas/quiz/questionsArt.json -----
            questions = {}
            with open("minigamesDatas/quiz/questionsArt.json", 'r', encoding='utf-8-sig') as questions_file:
                allQuestions = json.loads(questions_file.read())
                questions = json.dumps(allQuestions[f"level{user_datas['bossesDatas']['boss3']['actualLevel']}"], indent=4, ensure_ascii=False)
            

            # ----- Création de la page in game -----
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

                Thème actuel : {user_datas["bossesDatas"]["boss3"]["actualTheme"]}
                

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
