import cgi
print("Content-type: text/html; charset=UTF-8\n\n")

html = """



<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Premier Boss - NSIgame</title>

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
</body>
</html>










"""

print(html)
