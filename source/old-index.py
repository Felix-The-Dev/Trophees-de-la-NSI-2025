from urllib.parse import parse_qs

def app(environ, start_response):
    
    html = """
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
        <link rel="stylesheet" href="styles/glitch-effects.css">
        <link rel="stylesheet" href="styles/test.css">
    </head>
    <body>
        <div id="tests">
            <img id="cat-test" src="assets/cat.png" alt="image d'un chat ici"> Index.py
            <div id="nocss"> CSS inaccessible</div>
            <div id="noJS"> JS inaccessible</div>
        </div><br>

        <form method="POST" action="javascript:void(0);" onSubmit="print_datas()">
            <label for="inputName">Quel est votre nom ? :  </label><input id="inputName" type="text" size="20" name="name" required ><br><br>
            <label for="inputAge">Quel est votre age ? :  </label><input id="inputAge" type="number" name="age" min="1" max="200" required ><br><br>
            
            <fieldset id="efieldset" required >
                <label>Quel accord vous convient ? :  </label>
                <input type="radio" id="withe" name="e" value="" />
                <label for="withe">Avec un -e</label>
                <input type="radio" id="withoute" name="e" value="e" checked />
                <label for="withoute">Sans -e</label>
            </fieldset>

            <label for="inputColor">Quel est votre couleur préférée ? : </label><input id="inputColor" type="color" name="color" required ><br><br>
            <label for="inputIntelligence">Sur combien vous pensez vous intelligent ? : </label><input onchange="sync_range()" id="inputIntelligence" type="range" min="0" max="10" value="5" name="intelligence" required ><label for="inputIntelligence" id="labelIntelligence">5/10</label><br><br>
            <input style="display:none" type="text" id="userlastchoice" name="userlastchoice" value="" />
            <button type="button" onclick="print_datas()">Envoyer</button>
        </form>


        <popup id="popup">
            <div class="letter_by_letter"> Votre nom est :  <span id="popupName"></span> <br> </div>
            <div class="letter_by_letter">Votre age est : <span id="popupAge"></span> ans<br></div>
            <div class="letter_by_letter">Votre couleur préférée est : <span id="popupColor"></span><br></div>
            <div class="letter_by_letter">Vous pensez être d'une intelligence de : <span id="popupIntelligence"></span>/10</div>
            <div class="big_question">
                <div>
                    <strong><span class="letter_by_letter2">Voulez vous le </span><span class="text_glitch"><span class="letter_by_letter2"> vérifier </span></span><span class="letter_by_letter2"> ? </span><br></strong>
                </div>
                <div id="buttons_do_you_want_to_check">

                    <button value="Oui" class="button_glitch" id="yes_verify"  data-text="Oui" onmouseenter ="glitch_popup_in()" onmouseleave="glitch_popup_out()" onclick="yes_pressed()">Oui</button> 
                    <button value="No" type="button" id="no_verify" onclick="no_pressed()">Non</button>
                </div>
                <div id="shadow_if_no" class="shadow_you_have_no_choice" style="display: none;">Tu crois avoir le choix ? :)</div>
            </div>
        </popup>
        <style>
            body{
                font-size: 20px;
                text-align: center;
                user-select: none; 
            }
            #efieldset{border: none;}
            #popup{
                visibility: hidden;

                position: absolute;
                top: 50%; left: 50%; 
                transform: translate(-50%, -50%); /* décalage de 50% de sa propre taille (centrage parfait)*/
                transition: transform 0.1s;

                width: 750px;     
                height: 500px;       
                padding: 50px;

                font-size: 35px;
                font-family: "Fira Sans", "serif";;
                text-align: left;

                        
                background-color:rgb(203, 203, 203);
                border: solid rgb(90, 90, 90) 5px ;

            }
            
            #popup div{
                margin-block: 25px;
            }
            button{
                font-size: 25px;
            }
            button:hover{
                font-size: 27px;
                cursor: pointer;
            }
            .big_question{
                visibility: hidden;
            }
        </style>
        <script src="code/global.js"></script>
        <script src="code/index.js"></script>
        <script src="code/test.js"></script>
    </body>
    </html>
    """
    start_response('200 OK', [('Content-Type', 'text/html')])
    return [html.encode('utf-8')]

