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
        this.options_y_position = [this.y-this.height*0.15, this.y-this.height*0.21, this.y-this.height*0.27]

        this.option1 = this.scene.add.text(this.x*1.67, this.options_y_position[2], "Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.option2 = this.scene.add.text(this.x*1.67, this.options_y_position[1], "Test Test Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.option3 = this.scene.add.text(this.x*1.67, this.options_y_position[0], "Test Test Test Test Test Test", 
            { font: "20px calibri", fill: "#000066", align:"right" })
            .setScrollFactor(0).setOrigin(1, 0).setDepth(11).setVisible(false).setInteractive({ useHandCursor: true })

        this.options = [{"option":this.option1, "selected": false}, 
            {"option":this.option2, "selected": false}, 
            {"option":this.option3, "selected": false}]

        for (let i = 0; i < this.options.length; i++) { // Lorsque les options sont survolées, on les met en gras et on leur ajoute un point
            const option = this.options[i];
            option["option"].on('pointerover', () => {
                option["selected"] = true
            })
            option["option"].on('pointerout', () => {
                option["selected"] = false
            });

            option["option"].on('pointerup', () => {
                option["option"].setStyle({ fontStyle: '' });
                this.current_speaker.interact("talk", false, String(i+1))
            });            
        }

        // On ajoute le petit triangle vers le haut
        this.up_text_triangle = this.scene.add.triangle(
            this.x, this.y-this.height*0.44, 
            -10, 10,  
            0, 0,  
            10, 10,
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
            this.move_text_up()
            this.move_text_up()
            this.move_text_up()
        });

        // On ajoute le petit triangle vers le bas
        this.down_text_triangle = this.scene.add.triangle(
            this.x, this.y-this.height*0.05, 
            -10, -10,   // 25, 0,              
            0, 0,     // 0, -60, 
            10, -10,  // 25, 0, 
            
            0x663300, 1
        ).setScrollFactor(0).setOrigin(0, 0.5).setDepth(11).setVisible(true)
        .setInteractive({useHandCursor: true, hitArea: new Phaser.Geom.Circle(0, 0, 20), hitAreaCallback:Phaser.Geom.Circle.Contains, hitAreaDebug:new Phaser.Geom.Circle(0, 0, 20)})

        this.down_text_triangle.on('pointerover', () => {
            this.down_text_triangle.setScale(1.25)
        });
        this.down_text_triangle.on('pointerout', () => {
            this.down_text_triangle.setScale(1)
        });
        this.down_text_triangle.on("pointerup", () => {
            this.move_text_down()
            this.move_text_down()
            this.move_text_down()
        });

        this.current_speaker_image = this.scene.add.image(this.x, this.y, "")
            .setScrollFactor(0).setOrigin(0.5, 0.55).setDepth(10).setVisible(false)
            .setScale(5)

        this.current_speaker_text_background = this.scene.add.image(this.x*0.985, this.y-this.height*0.56, "name-scroll")
            .setScrollFactor(0).setOrigin(0.5, 0.5).setDepth(11).setVisible(false)
            .setScale(0.5, 0.7)
        
        this.current_speaker_text = this.scene.add.text(this.x*0.985, this.y-this.height*0.625, "SPEAKER NAME", 
            { font: "40px pixeledFont", fill: "#5c2603", align:"left", fontStyle: 'bold'})
            .setScrollFactor(0).setOrigin(0.5, 0).setDepth(11).setVisible(false)

        



        this.line_length = 75

        // Le layer qui assombrit le reste de la scene lorsque la boite de dialogue est ouverte
        this.darkLayer = this.scene.add.rectangle(0, 0, this.scene.scale.gameSize.width, this.scene.scale.gameSize.height, 0x000000, 0.5).setOrigin(0).setScrollFactor(0).setVisible(false);
        this.darkLayer.setDepth(10) // Les éléments d'interfaces ont une profondeur supérieure à 10
        

        this.elements = [this, this.text, this.option1, this.option2, this.option3, this.up_text_triangle, this.down_text_triangle, this.current_speaker_image, this.current_speaker_text, this.current_speaker_text_background] // Contient tous les éléments qui composent la boite de dialogue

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
        this.is_displaying_first_page = true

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
        console.assert(typeof keyESCAPE !== 'undefined', "Phaser game error : [dialog_box.updateInterface()] La touche ESCAPE n'a pas été définie dans la scene principale")
        
        if (this.opened){
            
            this.text.text = ""
            for (let i = 0; i < this.displayed_text.slice(this.displayed_lines[0], this.displayed_lines[1]).length; i++) {
                
                const line = this.displayed_text.slice(this.displayed_lines[0], this.displayed_lines[1])[i];
                this.text.text += "\n"+line
            }

            // On met à jour le booléin indiquant si l'affichage est descendu tout en bas du dialogue
            if(this.displayed_lines[1] >= this.displayed_text.length+this.options_displayed_num){
                this.is_displaying_last_page = true 
            }
            else{
                this.is_displaying_last_page = false 
            }

            // On met à jour le booléin indiquant si l'affichage est descendu tout en haut du dialogue
            if (this.displayed_lines[0] <= 0){
                this.is_displaying_first_page = true 
            }
            else{
                this.is_displaying_first_page = false 
            }
            
            if (this.all_displayed){  // Lorsque le texte est entièrement affiché, on peut afficher les options et les triangles pour monter/descendre dans le dialogue
                if (this.is_displaying_last_page){
                    for (let i = 0; i < this.options.length; i++) { 
                        const option = this.options[i]; 
                        option["option"].setVisible(true)

                        if (option["selected"]){  // Si l'option est sélectionnée, on l'affiche en gras
                            option["option"].setStyle({ fontStyle: 'bold' });
                            if (!option["option"].text.startsWith("• ")) {
                                option["option"].text = "• "+option["option"].text
                            }
                        }
                        else{   
                            option["option"].setStyle({ fontStyle: '' });
                            if (option["option"].text.startsWith("• ")) {
                                option["option"].text = option["option"].text.substring("• ".length);
                            }
                        }
                    }
                    this.ajustOptionsPosition()
                    this.down_text_triangle.setVisible(false)
                }
                else{
                    for (let i = 0; i < this.options.length; i++) { 
                        const option = this.options[i]["option"];
                        option.setVisible(false)
                    }

                    this.down_text_triangle.setVisible(true)
                }

                if (!this.is_displaying_first_page){
                    this.up_text_triangle.setVisible(true)
                }
                else{
                    this.up_text_triangle.setVisible(false)
                }

            }

            
            


            if (keyESCAPE.isDown){ // Fermeture d'urgence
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
        this.current_speaker_image.setVisible(true)
        this.current_speaker_text.setVisible(true)
        this.current_speaker_text_background.setVisible(true)
        this.text.setVisible(true)
        this.darkLayer.setVisible(true)

        this.scene.minimap.switchVisibility(false)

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

        this.scene.time.delayedCall(200, ()=>{ // un peu après pour que ça soit plus beau
            this.scene.tweens.add({
                targets: this.current_speaker_image,
                y: this.y-this.height*0.76, // hauteur finale
                scale: 5, // Largeur finale
                duration: 500, // Durée de l'animation en millisecondes
                ease: 'Power2', // Type d'interpolation
                yoyo: false, // Faire l'animation inverse après la première
            });
            this.scene.tweens.add({
                targets: this.current_speaker_text_background,
                scaleX:  this.current_speaker_text.text.length/8, // Largeur finale
                duration: 500, // Durée de l'animation en millisecondes
                ease: 'Power2', // Type d'interpolation
                yoyo: false, // Faire l'animation inverse après la première
            });
            this.scene.tweens.add({
                targets: this.current_speaker_text,
                scaleX: 1, // Largeur finale
                duration: 500, // Durée de l'animation en millisecondes
                ease: 'Power2', // Type d'interpolation
                yoyo: false, // Faire l'animation inverse après la première
            });
        }, [], this.scene)
    }


    /**
     * Animation pour faire disparaitre la boite de dialogue
    */
    close(){
        this.scene.player.restaureControls("move") // L'interaction sera réactivé lorsque la fenêtre sera totalement fermée

        this.opened = false
        this.darkLayer.setVisible(false)
        this.up_text_triangle.setVisible(false)
        this.down_text_triangle.setVisible(false)
        this.scene.minimap.switchVisibility(true)

        this.finishCurrentLettersQueue()
        this.displayed_lines = [0,5]
        this.full_text=""
        this.resetOptions()


        this.scene.tweens.add({
            targets: this.current_speaker_image,
            y: this.current_speaker_image.y+this.current_speaker_image.height*2, // hauteur finale
            scale: 3, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
            onComplete: () => {
                this.current_speaker_image.setVisible(false) // Quand l'animation est terminée, on fait disparaitre la boite de dialogue
            } 
        });
        this.scene.tweens.add({
            targets: [this.current_speaker_text_background, this.current_speaker_text],
            scaleX: 0, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
            onComplete: () => {
                this.current_speaker_text_background.setVisible(false); 
                this.current_speaker_text.setVisible(false)
            } // Quand l'animation est terminée, on fait disparaitre la boite de dialogue et on réactive les contrôles du player au bout d'une demis seconde
        });
        this.scene.time.delayedCall(200, ()=>{ // un peu après pour que ça soit plus beau
            this.scene.tweens.add({
                targets: [this, this.text],
                scaleX: 0.1, // Largeur finale
                duration: 500, // Durée de l'animation en millisecondes
                ease: 'Power2', // Type d'interpolation
                yoyo: false, // Faire l'animation inverse après la première
                // repeat: 1 // Répéter indéfiniment
                onComplete: () => {
                    this.setVisible(false); 
                    this.text.setVisible(false);
                    this.text.text = "";
                    this.scene.time.delayedCall(500, ()=>{this.scene.player.restaureControls("interact")}, [], this.scene);
                } // Quand l'animation est terminée, on fait disparaitre la boite de dialogue et on réactive les contrôles du player au bout d'une demis seconde
            });
        }, [], this.scene)
        

        

        
        
        
    }


    /**
     * Méthode qui ajoute une option que le joueur peut sélectionner pour répondre
     * @param {String} text - le texte de l'option
    */
    addOption(text){
        if (this.options_displayed_num <= 3){
                
            this.options[this.options_displayed_num]["option"].text = text // On attribue à la dernière option vide le texte qui nous est fourni
            
            this.options_displayed_num += 1
        }
        else{
            console.error("/!\\ Le maximum d'options de réponse du player possible est 3. Veuillez revoir votre fichier de dialogue.")
        }
    }

    /**
     * Méthode qui ajuste la postion des options en fonction de leur nombre
    */
    ajustOptionsPosition(){
        if (this.options_displayed_num == 1){
            this.option1.y = this.options_y_position[0]
        }
        else if (this.options_displayed_num == 2){
            this.option1.y = this.options_y_position[1]
            this.option2.y = this.options_y_position[0]
        }
        else if (this.options_displayed_num == 3){
            this.option1.y = this.options_y_position[2]
            this.option2.y = this.options_y_position[1]
            this.option3.y = this.options_y_position[0]
        }
    }

    /**
     * Méthode qui réunitialise les options
    */
    resetOptions(){
        this.options_displayed_num = 0
        for (let i = 0; i < this.options.length; i++) { 
            const option = this.options[i]["option"];
            option.text = ""
            option.setVisible(false)
        }
    }



    /**
     * Méthode qui permet d'afficher ce que dit un personnage
     * @param {Character} speaker - le personnage qui parle
     * @param {String} text - le texte à afficher
     * @param {Function} action - Une action à effectuer après que le personnage ai parlé
     * @param {String} speaker - la texture affichée (par défaut celle de base du peronnage qui parle)
    */
    displayText(speaker, text, action=undefined, speaker_sprite_frame=undefined, speaker_name_to_display=undefined){
        this.current_speaker = speaker

        if (!this.visible){ // Si elle on ne l'a pas déjà fait, on fait apparaître la boite de dialoque
            this.open()
        }
        
        this.resetOptions() // On met à zéro les option puisqu'une nouvelle page de dialogue est commencée

        if (speaker_sprite_frame != undefined){
            this.current_speaker_image.setTexture(speaker.texture_key, speaker_sprite_frame).setScale(5)
        }
        else{
            this.current_speaker_image.setTexture(speaker.texture_key, 4).setScale(5)
        }
        
        
        if (speaker_name_to_display != undefined){
            this.current_speaker_text.text = speaker_name_to_display.charAt(0).toUpperCase() + speaker_name_to_display.slice(1) // nom du personnage avec une majuscule au début
        }
        else{
            this.current_speaker_text.text = speaker.name.charAt(0).toUpperCase() + speaker.name.slice(1) // nom du personnage avec une majuscule au début
        }
        
        this.current_speaker_text_background.scaleX = this.current_speaker_text.text.length/8

        if (typeof action != "undefined"){
            this.queueText(text, action)
        }
        else{
            this.queueText(text)
        }
    }
    
    /**
     * Méthode pour faire monter le texte affiché d'une ligne
    */
    move_text_up(){
        if (this.displayed_lines[0] > 0){ // Si on affiche pas la première ligne
            this.displayed_lines[0] -= 1
            this.displayed_lines[1] -= 1
        }
    }

    /**
     * Méthode pour faire descendre le texte affiché d'une ligne
    */
    move_text_down(){
        if(!this.displayed_lines[1] <= this.displayed_text.length){ // Si on affiche pas la dernière line
            this.displayed_lines[0] += 1
            this.displayed_lines[1] += 1
        }
        else{
            if (this.displayed_lines[1]-this.displayed_lines[0] > 2){ // Si on affiche au moins deux lignes, on peut encore descendre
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
