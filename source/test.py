import cgi
print("Content-type: text/html; charset=UTF-8 \n\n")

request_body_size = int(environ.get('CONTENT_LENGTH', 0))
request_body = environ['wsgi.input'].read(request_body_size)
params = parse_qs(request_body.decode('utf-8'))

# les potentielles données récupérées en posts
userName = params.get('name', ['?'])[0]
userAge = params.get('age', ['?'])[0]
e = params.get('e', ['?'])[0]
userFavoriteColor = params.get('color', ['?'])[0]
userIntelligence = params.get('intelligence', ['?'])[0]
userFirstChoice = params.get('firstChoice', ['?'])[0]

if e == "e":
    joueur_joueuse = "La joueuse"
if e == "":
    joueur_joueuse = "Le joueur"

# le code html de la page qui doit apparaitre
html = """


<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Document de Test</title>

    <link rel="stylesheet" href="styles/test.css"> <!--Ici un fichier css situé dans style/ qui fait ou non apparaitre la div d'id "nocss" (pour tester que le css est bien executé)-->
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script> <!--Ici un fichier JS externe-->
    <script src="code/test.js"></script> <!--Ici un fichier js situé dans code/ qui fait ou non apparaitre la div d'id "noJS" (pour tester que le js est bien executé)-->
</head>
<body>
    Test.py
    <br>
    <br>
    <img src="assets/cat.png" alt="image d'un chat ici"> <!--Ici une image pour vérifier que les fichiers images du dossier assets/ sont bien accessibles-->
    <br>
    <br>
    <div id="nocss"> CSS inaccessible</div>
    <div id="noJS"> JS inaccessible</div>
    <div>
        <h2> Données reçues en post : </h2>
        {joueur_joueuse} s'appelle {userName}
        {joueur_joueuse} a {userAge} ans
        {joueur_joueuse} a comme couleur préférée le {userFavoriteColor}
        {joueur_joueuse} pense avoir une note d'intelligence de {userIntelligence}
        {joueur_joueuse} a choisi comme premier choix {userFirstChoice}
    </div>
</body>
</html>




"""

print(html)
