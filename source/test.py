import cgi
print("Content-type: text/html; charset=UTF-8 \n\n")

html = """



<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Document de Test</title>

    <link rel="stylesheet" href="styles/styles.css">
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    <script src="code/code.js"></script>
</head>
<body>
    Test.py
    <br>
    <br>
    <img src="assets/cat.png" alt="image d'un chat ici">
    <br>
    <br>
    <div id="nocss"> CSS inaccessible</div>
    <div id="noJS"> JS inaccessible</div>
</body>
</html>










"""

print(html)
