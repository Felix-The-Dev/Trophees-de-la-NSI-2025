import Phaser from '../../lib/phaser.js'
import Character from './character.js';

export default class DialogBox extends Phaser.GameObjects.Image
{
    /**
     * Objet-Image représentant la boite de dialogue
     * @param {Phaser.Scene} scene
     * @param {number} x
     * @param {number} y
     * @param {string} texture
    */
    constructor(scene, x, y, texture)
    {
        super(scene, x, y, texture)
        this.scene = scene

        // On ajoute la boite de dialogue à la scene
        this.scene.add.existing(this);

        this.setOrigin(0.5, 1)
        this.setScrollFactor(0)
        this.setScale(0.1, 0.5);
        this.setDepth(11)
        this.setVisible(false)

        
        this.setInteractive()
        this.on("pointerup", () => {
            if (!this.all_displayed){
                // Au clic, on finit l'enumération' des lettres.
                this.finishCurrentLettersQueue()
            }
        });

        // On ajoute le texte de cette boite de dialogue
        this.text = this.scene.add.text(this.x, this.y-this.height/2.1, "", 
            { font: "20px calibri", fill: "black", align:"center" })
            .setScrollFactor(0).setOrigin(0.5, 0).setDepth(11).setVisible(false)
        this.line_length = 75

        // On ajoute le texte de chaque option que le player peut sélectionner 
        this.option1 = this.scene.add.text(this.x*1.85, this.y-this.height*0.27, "Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.option2 = this.scene.add.text(this.x*1.85, this.y-this.height*0.21, "Test Test Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.option3 = this.scene.add.text(this.x*1.85, this.y-this.height*0.15, "Test Test Test Test Test Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.options = [{"option":this.option1, "action":undefined}, 
            {"option":this.option2, "action":undefined}, 
            {"option":this.option3, "action":undefined}]

        for (let i = 0; i < this.options.length; i++) { // Lorsque les options sont survolées, on les met en gras et on leur ajoute un point
            const option = this.options[i]["option"];
            option.on('pointerover', () => {
                option.setStyle({ fontStyle: 'bold' });
                if (!option.text.startsWith("• ")) {
                    option.text = "• "+option.text
                }
            })
            option.on('pointerout', () => {
                option.setStyle({ fontStyle: '' });
                if (option.text.startsWith("• ")) {
                    option.text = option.text.substring("• ".length);
                }
            });

            option.on('pointerup', () => {
                option.setStyle({ fontStyle: '' });
                if (typeof this.options[i]["action"] != "undefined"){
                    this.options[i]["action"]()
                }
                this.current_speaker.interact("talk", false, String(i+1))
            });            
        }

        // On ajoute le petit triangle
        this.up_text_triangle = this.scene.add.triangle(
            this.x, this.y-this.height/2.1, 
            -25, 25,  
            0, 0,  
            25, 25,
            0x663300, 1
        ).setScrollFactor(0).setOrigin(0, 0.5).setDepth(11).setVisible(false)
        .setInteractive({useHandCursor: true, hitArea: new Phaser.Geom.Circle(0, 0, 30), hitAreaCallback:Phaser.Geom.Circle.Contains, hitAreaDebug:new Phaser.Geom.Circle(0, 0, 20)})

        this.up_text_triangle.on('pointerover', () => {
            this.up_text_triangle.setScale(1.25)

        });
        this.up_text_triangle.on('pointerout', () => {
            this.up_text_triangle.setScale(1)
        });
        this.up_text_triangle.on("pointerup", () => {
            console.log("Montée d'une page dans le dialogue")
            this.move_text_up()
        });



        this.line_length = 75

        // Le layer qui assombrit le reste de la scene lorsque la boite de dialogue est ouverte
        this.darkLayer = this.scene.add.rectangle(0, 0, 800, 600, 0x000000, 0.5).setOrigin(0).setScrollFactor(0).setVisible(false);
        this.darkLayer.setDepth(10) // Les éléments d'interfaces ont une profondeur supérieure à 10
        

        
        this.current_speaker = ""
        this.actual_dialog_tree = {} // Le dictionnaire contenant la page de dialogue actuelle mais aussi les réponses associées
        
        this.letters_queue = []
        this._pause_when_point = 0 // /!\ variable incrémentée à ne pas modifier
        this.letters_durations = 50 // Délai entre chaque lettre en millisecondes
        this.pause_when_point_duration = 3 // trois fois le temps d'affichage des lettres
        
        this.full_text = ""
        this.displayed_text = [""]
        this.displayed_lines = [0, 4]
        this.is_displaying_last_page = true

        this.options_displayed_num = 0
        this.letter_currently_displayed_index = 0;
        this._event_after_displaying_text; 

        this.all_displayed = true
        this.opened = false

        this.close()
        // this.queueText("Bonjour. Ceci est un texte de test très interessant que j'essaye d'afficher convenablement lettre par lettre et sur plusieurs lignes de la même manière que le seront les dialogues des personnages. Ceci est un texte de test très interessant que j'essaye d'afficher convenablement lettre par lettre et sur plusieurs lignes de la même manière que le seront les dialogues des personnages. Maintenant, je croise les doigts pour qu'il soit affiché sur deux pages tellement sa longueur est remarquable")

    }


    /**
    * Méthode à utiliser dans update qui gère la possibilité de forcer la fermeture de la boite de dialogue
     * @param {KeybordManager} keybord_manager - Le gestionnaire des contrôles
    */
    updateInterface(keybord_manager= this.scene.keybord_manager){
        let keyESCAPE = keybord_manager.keyESCAPE
        console.assert(typeof keyESCAPE !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche ESCAPE n'a pas été définie dans la scene principale")
        
        if (this.opened){

            this.text.text = ""
            for (let i = 0; i < this.displayed_text.slice(this.displayed_lines[0], this.displayed_lines[1]).length; i++) {
                
                const line = this.displayed_text.slice(this.displayed_lines[0], this.displayed_lines[1])[i];
                this.text.text += "\n"+line
            }

            // On met à jour le booléin indiquant si la dernière phrase du texte est affichée
            if(this.displayed_lines[1] >= this.displayed_text.length){
                this.is_displaying_last_page = true // On met à jour le booléin indiquant si la dernière phrase du texte est affichée
            }
            else{
                console.log(this.displayed_lines[1])
                this.is_displaying_last_page = false 
            }

            for (let i = 0; i < this.options.length; i++) { 
                const option = this.options[i]["option"];
                if (this.all_displayed && this.is_displaying_last_page){ // Lorsque le texte est entièrement affiché et que la page visualisée est la dernière, on peut afficher les options
                    option.setVisible(true)
                }
                else{
                    option.setVisible(false)
                }
            }

            
            


            if (keyESCAPE.isDown){
                this.close()
            }
        }

        
    }


    /**
     * Animation pour faire apparaitre la boite de dialogue
    */
    open(){
        this.opened = true
        this.setVisible(true)
        this.text.setVisible(true)
        this.darkLayer.setVisible(true)
        this.up_text_triangle.setVisible(true)

        this.scene.player.stopControls()
        // Animation pour augmenter la largeur
        this.scene.tweens.add({
            targets: this,
            scaleX: 1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
        });
        this.scene.tweens.add({
            targets: this.text,
            scaleX: 1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
        });
    }


    /**
     * Animation pour faire disparaitre la boite de dialogue
    */
    close(){
        this.opened = false
        this.darkLayer.setVisible(false)
        this.up_text_triangle.setVisible(false)
        this.options_displayed_num = 0
        this.finishCurrentLettersQueue()
        this.displayed_lines = [0,5]
        this.full_text=""
        for (let i = 0; i < this.options.length; i++) { 
            const option = this.options[i];
            option["option"].text = ""
            option["action"] = undefined
            option["option"].setVisible(false)
        }

        this.scene.player.restaureControls()
        this.scene.tweens.add({
            targets: this,
            scaleX: 0.1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
            onComplete: () => {this.setVisible(false);} // Quand l'animation est terminée, on fait disparaitre la boite de dialogue
        });
        this.scene.tweens.add({
            targets: this.text,
            scaleX: 0.1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
            onComplete: () => {this.text.setVisible(false)} // Quand l'animation est terminée, on fait disparaitre la boite de dialogue
        });
        
    }


    /**
     * Méthode qui permet d'afficher un dialogue
     * @param {String} type - Le type de texte à afficher : Discours d'un personnage ou Réponses possibles du joueur ?
     * @param {Character | String} speaker_or_option - Si le type de texte est celui du discours d'un personnage : le nom de ce personnage. Sinon, si le type est une Réponses possibles du joueur : le numéro de l'option à afficher ?
     * @param {String} text - Si le texte à afficher
    */
    displayText(type, speaker_or_option, text, action=undefined){
        
        if (!this.visible){ // Si elle on ne l'a pas déjà fait, on fait apparaître la boite de dialoque
            this.open()
        }


        if (type == "character_speaking"){
            this.current_speaker = speaker_or_option
            if (typeof action != "undefined"){
                this.queueText(text, action)
            }
            else{
                this.queueText(text)
            }
            console.log(`Speaker ${speaker_or_option} is saying : \n"\n${text}\n"\n`)
            
        }
        else if (type == "player_answering"){
            if (this.options_displayed_num < 3){
                this.options[this.options_displayed_num]["option"].text = text // On attribue à la dernière option vide le texte qui nous est fourni
                

                if (typeof action != "undefined"){ // Si cette option comporte une action, on l'ajoute.
                    this.options[this.options_displayed_num]["action"] = action 
                }
                else{
                    this.options[this.options_displayed_num]["action"] = undefined
                }

                console.log(`${speaker_or_option} displayed as : "${text}"`)
                this.options_displayed_num += 1
            }
            else{
                console.error("/!\\ Le maximum d'options de réponse du player possible est 3. Veuillez revoir votre fichier de dialogue.")
            }

        }
        else{
            console.error("Incorrect provided type of dialog")
        }
        
    }
    
    move_text_up(){
        if (this.displayed_lines[0] > 0){
            this.displayed_lines[0] -= 1
            this.displayed_lines[1] -= 1
        }
        
        
    }
    move_text_down(){
        if(this.displayed_lines[1] != this.displayed_text.length-1){
            this.displayed_lines[0] += 1
            this.displayed_lines[1] += 1
        }
        else{
            if (this.displayed_lines[1]-this.displayed_lines[0] > 2){
                this.displayed_lines[0] -= 1
            }
        }
    }

    /**
     * Méthode qui met en queue un texte à afficher lettre par lettre dans la boite de dialogue
     * @param {String} text - Le texte à afficher
     * @param {Function} oncefinished - Une potentielle fonction à executer lorsque le texte est entièrement affiché
    */
    queueText(text, oncefinished=undefined){
        if (typeof text != "undefined"){ // On évite un problème qui fait que parfois, avec trop de précipitation text est undefined
            this.all_displayed = false
            this.displayed_text = [""]
            this.displayed_lines = [0, 5]
            this.options_displayed_num = 0
            this.full_text = text

            this._event_after_displaying_text = oncefinished 
            
            // Ajout d'un retour à la ligne au dernier espace après un certain nombre de caractères
            for (let i = 0; i < this.full_text.length; i++) {

                if (i % this.line_length === 0 && i != 0) {
                    let lastIndex = this.full_text.substring(0, i).lastIndexOf(" ");
                    this.full_text = this.full_text.substring(0, lastIndex) + "\n" + this.full_text.substring(lastIndex + 1);
                }
            }

            // Appel initial pour démarrer l'affichage du texte
            this.displaying_text_event = this.scene.time.addEvent({
                delay: this.letters_durations, 
                callback: ()=>{this.displayNextLetter(this.full_text)},
                callbackScope: this.scene,
                loop: true
            });

        }
    }


    /**
     * Méthode qui met en queue une lettre à afficher
     * @param {String} full_text - Le texte en entier qui devra être affiché
     * @param {Function} oncefinished - Une potentielle fonction à executer lorsque le texte sera entièrement affiché
    */
    displayNextLetter(full_text) {
        if (this.letter_currently_displayed_index < full_text.length) {

            if (![".", "!", "?"].includes(full_text[this.letter_currently_displayed_index-1]) || this._pause_when_point > this.pause_when_point_duration) { // On marque une pause aux points
                
                if (full_text[this.letter_currently_displayed_index] == "\n" && this.letter_currently_displayed_index != 0){
                    console.log("Moved down")
                    this.displayed_text.push("")
                    if (this.displayed_text.length >= 5){  // Si les 5 lignes ont été affichées
                        this.move_text_down()
                    }
                }
                else{
                    this.displayed_text[this.displayed_text.length-1] += full_text[this.letter_currently_displayed_index];
                }
                this.letter_currently_displayed_index++;
                this._pause_when_point=0
            }
            else{
                this._pause_when_point++
            }
            

        } else {
            this.scene.time.delayedCall(1000, ()=>{this.finishCurrentLettersQueue()}, [], this.scene);
            this.displaying_text_event.remove();
        }
    }

    /**
     * Méthode qui termine la queue de lettres à afficher
    */
    finishCurrentLettersQueue(){
        console.log("Displaying finished")

        // Arrêter l'événement lorsque tout le texte est affiché
        if (typeof this.displaying_text_event != "undefined"){ // Si ça n'a pas déjà été fait, on arrête le lettre à lettre
            this.displaying_text_event.remove();
        }

        this.all_displayed = true
        this.letter_currently_displayed_index = 0
        this.displayed_text = this.full_text.split("\n")
        this.displayed_lines = [this.displayed_text.length-5, this.displayed_text.length]
        for (let i = 0; i < this.options_displayed_num; i++) {
            this.move_text_down()
        }
        

        // Executer une potentielle fonction
        if(typeof this._event_after_displaying_text != "undefined"){ 
            this._event_after_displaying_text()
        }
    }
}   
