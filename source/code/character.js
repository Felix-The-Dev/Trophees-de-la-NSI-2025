import Phaser from '../lib/phaser.js'

export default class Character extends Phaser.Physics.Arcade.Sprite
{
    /**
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

    interact(method, first_sentence=true, talk_value=undefined, debug = false){
        if (!debug){

            if (first_sentence){ // Si il s'agit de la première phrase du dialogue
                console.log("Started dialog with", this.name)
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
                    dialog_box.displayText("character_speaking", this.name, text)  // On affiche la phrase prononcée par le personnage
    
                    if ("player_choices" in actual_dialog_tree){ // Si la phrase prononcée par le personnage attend une réponse du player
                        Object.entries(actual_dialog_tree["player_choices"]).forEach(([key, choice]) => {
                            dialog_box.displayText("player_answering", key, choice["text"])
                        });
                    }
                    else{
                        // fin du dialogue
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
                    if ("response" in actual_dialog_tree["player_choices"]["choice "+talk_value]) { // Si la réponse du player entraine une nouvelle phrase du personnage
                        this.scene.dialog_box.actual_dialog_tree = actual_dialog_tree["player_choices"]["choice "+talk_value]["response"]
                        this.interact("listen", false)                        
                    }
                    else{
                        // fin du dialogue
                        this.scene.dialog_box.actual_dialog_tree = undefined
                        this.meetnumber +=1
                        dialog_box.close()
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
}
