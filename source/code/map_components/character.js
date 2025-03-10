import Phaser from '../../lib/phaser.js'

export default class Character extends Phaser.Physics.Arcade.Sprite
{
    /**
     * Objet-Sprite représentant n'importe quel personnage avec lequel le joueur peut interagir pour parler
     * @param {Phaser.Scene} scene
     * @param {number} x
     * @param {number} y
     * @param {string} texture
     * @param {string} dialog_file
    */
    constructor(scene, x, y, texture, dialog_file=NaN)
    {
        super(scene, x, y, texture)
        this.scene = scene
        this.name = texture // On défini le nom du personnage en fonction du nom de sa texture
        this.dialog_file = dialog_file

        // Ajout du sprite à la scène
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);


        this.setScale(3.5)
        this.setDepth(-1);

        this.meetnumber = 1

        this.dialog = this.getDialog()

        this.body.immovable = true
    }

    /**
     * Méthode permettant de récupérer le json du dialogue présent dans le HTML sous forme d'un disctionnaire
     * @returns {Object} Le dialogue
    */
    getDialog(){

        if (document.getElementById(this.dialog_file) != null){
            const raw_dialog = document.getElementById(this.dialog_file).innerText
            const dialog = JSON.parse(raw_dialog)
            return dialog
        }
        else{
            console.error("Fichier de dialogue inexistant")
        }
    }


    /**
     * Méthode permetant de lancer une interaction avec le personnage
     * @param {String} method La façon d'interagir : Soit on demande à ce que le personnage parle (listen) soit on choisit une réponse à lui donner (talk)
     * @param {Boolean} first_sentence Est ce qu'il s'agit de la première phrase du dialogue avec ce personnage (pour initialiser l'objet actual_dialog_tree à la racine du dialogue json)
     * @param {String} talk_value Si la méthode est talk, on fournit le numéro de la réponse que l'on veut donner sous forme de chaine : "1", "2", ou "3"
     * @param {Boolean} debug Paramètre de débugging. Si activé, execute le dialogue dans la console.
    */
    interact(method, first_sentence=true, talk_value=undefined, debug = false){
        this.scene.player.stopControls()
        if (!debug){

            if (first_sentence){ // Si il s'agit de la première phrase du dialogue
                console.info("Started dialog with", this.name)
                this.scene.dialog_box.open()
                // on initialise au début du dialogue à effectuer
                if (this.meetnumber == 1){
                    this.scene.dialog_box.actual_dialog_tree = this.dialog["FirstMeet"]
                }
                else{
                    this.scene.dialog_box.actual_dialog_tree = this.dialog["OthertMeets"]                    
                }
            }

            let dialog_box = this.scene.dialog_box
            let actual_dialog_tree = this.scene.dialog_box.actual_dialog_tree


            if (method == "listen"){ // Méthode listen pour afficher ce que dit le personnage
                if (typeof actual_dialog_tree != "undefined"){
                    let text = actual_dialog_tree[this.name]

                    // Si la phrase prononcée doit être suivie d'une action
                    if(typeof actual_dialog_tree["action"] != "undefined" && actual_dialog_tree["action"] != ""){
                        dialog_box.displayText("character_speaking", this, text, this.interpreteAction(actual_dialog_tree["action"]) )  // On affiche la phrase prononcée par le personnage
                    }
                    else{
                        dialog_box.displayText("character_speaking", this, text)  // On affiche la phrase prononcée par le personnage
                    }
    
                    // Si la phrase prononcée par le personnage attend une réponse du player
                    if ("player_choices" in actual_dialog_tree){ 
                        Object.entries(actual_dialog_tree["player_choices"]).forEach(([key, choice]) => {
                            dialog_box.displayText("player_answering", key, choice["text"])
                        });
                    }
                    else{ // Sinon, on termine le dialogue
                        this.scene.dialog_box.actual_dialog_tree = undefined
                        this.meetnumber +=1
                        dialog_box.close()
                    }
                }
                else{
                    console.error(`Aucune réponse de ${this.name} n'est attendue`)
                }

            }
            else if (method == "talk"){ // Méthode talk pour envoyer la réponse de l'utilisateur
                // Si on attend une réponse du player et que talk_value est bien passé
                if (typeof actual_dialog_tree != "undefined" && typeof talk_value != "undefined"){
                    // Si la réponse du player entraine une action spécifique
                    if (typeof actual_dialog_tree["player_choices"]["choice "+talk_value]["action"] != "undefined"){ 
                        if (actual_dialog_tree["player_choices"]["choice "+talk_value]["action"] != ""){
                            this.interpreteAction(actual_dialog_tree["player_choices"]["choice "+talk_value]["action"])()
                        }
                    }

                    // Si la réponse du player entraine une nouvelle phrase du personnage
                    if ("response" in actual_dialog_tree["player_choices"]["choice "+talk_value]) { 
                        this.scene.dialog_box.actual_dialog_tree = actual_dialog_tree["player_choices"]["choice "+talk_value]["response"]
                        this.interact("listen", false)         
                    }
                    else{
                        // fin du dialogue
                        this.scene.dialog_box.actual_dialog_tree = undefined
                        this.meetnumber +=1
                        this.scene.dialog_box.close()
                    }

                }
                else if (typeof actual_dialog_tree != "undefined"){
                    console.error("Le paramètre talk_value doit être précisé lorsque la méthode d'interaction est talk")
                }
                else{
                    console.error("Aucune réponse du player n'est attendue")
                }
            }
            else{
                console.error("Méthode d'interaction impossible")
            }


        }



        else{
            let actual_dialog = this.dialog["FirstMeet"]
            while (actual_dialog != undefined){
                let text = actual_dialog[this.name]+"\n\n"
                Object.entries(actual_dialog["player_choices"]).forEach(([key, choice]) => {
                    console.log(`${key}: ${choice}`);
                    text +=  key + " : " + choice["text"] + "\n"
                });
    
                const answer = prompt(text, "1")
                console.log(`Player choosed choice ${answer} : ${actual_dialog["player_choices"]["choice "+answer]["text"]}`)
                if ("response" in actual_dialog["player_choices"]["choice "+answer]) {
                    actual_dialog = actual_dialog["player_choices"]["choice "+answer]["response"]
                }
                else{
                    actual_dialog = undefined
                }
            }
            alert("Fini !")

        }
    }

    /**
     * Méthode renvoie la fonction à executer correspondant à l'action demandée par une chaine de caractère
     * @param {String} action_str L'action demandée
     * @returns {Function} La fonction correspondante à executer
    */
    interpreteAction(action_str){
        for (let index = 0; index < action_str.split(";").length; index++) {
            const command = action_str.split(";")[index];


            if (command.includes("changePage()")){
                return () => {
                    console.log("CHANGED PAGE")
                    this.scene.changePage(action_str.substring(15)) // sous la forme "changePage() : nom_de_la_page.py"
                }
            }
            else {
                //if (action_str.split(";").includes("close()"))
                return () => {
                    // fin du dialogue
                    this.scene.dialog_box.actual_dialog_tree = undefined
                    this.meetnumber +=1
                    this.scene.dialog_box.close()
                }
            }
        }
    }
    
}
Raah, j'ai la rage, mon père monte là, je dois quitter, vraiment vraiment dsl :pray: Tu me raconteras demain au pire