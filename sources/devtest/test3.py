from urllib.parse import parse_qs

def app(environ, start_response):  
    html = f"""
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Carte - NSIgame</title>
        <link rel="stylesheet" href="styles/test.css">
        <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.min.js"></script>
    </head>
    <body>
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Test3.py
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br>
        
        <form method="POST" action="traitement.py">
        <label for="inputName">Quel est votre nom ? :  </label><input id="inputName" type="text" size="20" name="name" required ><br><br>
        <label for="inputAge">Quel est votre age ? :  </label><input id="inputAge" type="number" name="age" min="1" max="200" required><br><br>

        <fieldset id="efieldset" required >
            <label>Quel accord vous convient ? :  </label>
              <input type="radio" id="withe" name="e" value="" />
              <label for="withe">Avec un -e</label>
              <input type="radio" id="withoute" name="e" value="e" checked />
              <label for="withoute">Sans -e</label>
        </fieldset>

        <label for="inputColor">Quel est votre couleur préférée ? : </label><input id="inputColor" type="color" name="color" required ><br><br>
        <label for="inputIntelligence">Sur combien vous pensez vous intelligent ? : </label><input onchange="sync_range()" id="inputIntelligence" type="range" min="0" max="10" value="5" name="intelligence" required ><label for="inputIntelligence" id="labelIntelligence">5/10</label><br><br>
        <input type="submit" value="Envoyer">
    </form>
    <script src="code/test.js"></script>
    </body>
    </html>
    """
    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]