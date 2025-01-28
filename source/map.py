import cgi
import cgitb
import csv
print("Content-type: text/html; charset=UTF-8 with BOM\n\n")


cgitb.enable()
    
# Avec le module cgi, on récupère les données du formulaire
form = cgi.FieldStorage()
userName = form.getvalue("userName")
userAge = form.getvalue("userAge")
e = form.getvalue("e")
userFavoriteColor = form.getvalue("userFavoriteColor")
userIntelligence = form.getvalue("userIntelligence")
userFirstChoice = form.getvalue("userFirstChoice")
if e == "":
    joueur_joueuse = "Le joueur"
if e == "e":
    joueur_joueuse = "La joueuse"

html = f"""



<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8 with BOM with BOM">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Carte - NSIgame</title>

    <link rel="stylesheet" href="styles/styles.css">
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    <script src="code/map.js"></script>
</head>
<body>
    Map.py
    <br>
    <br>
    Activez Phasers
    <br>
    <br>
    <div id="nocss"> fichiers CSS inaccessible</div>
    <div id="noJS"> fichiers JS inaccessible</div>

    {joueur_joueuse} s'appelle {userName}
    {joueur_joueuse} a {userAge} ans
    {joueur_joueuse} a comme couleur préférée le {userFavoriteColor}
    {joueur_joueuse} pense avoir une note d'intelligence de {userIntelligence}
    {joueur_joueuse} a choisis comme premier choix {userFirstChoice}
</body>
</html>










"""

print(html)
