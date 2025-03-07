import Phaser from '../lib/phaser.js'

export default class DialogBox extends Phaser.GameObjects.Image
{
    /**
    * @param {Phaser.Scene} scene
    * @param {number} x
    * @param {number} y
    * @param {string} texture
    */
    constructor(scene, x, y, texture)
    {
        super(scene, x, y, texture)
        this.scene = scene

        // On ajoute la boite de dialogue à la sceneAjout du sprite à la scène
        this.scene.add.existing(this);

        this.setOrigin(0.5, 1)
        this.setScrollFactor(0)
        this.setScale(0.1, 0.5);
        this.setVisible(false)

        this.text = this.scene.add.text(this.x, this.y-this.height/2.1, "", { font: "20px calibri", fill: "black", align:"center" })
            .setScrollFactor(0)
            .setOrigin(0.5, 0)
            .setVisible(false)
        this.line_length = 75
        
        this.current_speaker = ""
        this.actual_dialog_tree = {} // Le dictionnaire contenant la page de dialogue actuelle mais aussi les réponses associées
        
        this.letters_queue = []
        this.full_text = ""
        this.letter_currently_displayed_index = 0;

        this.all_displayed = true

        this.setInteractive()
        this.on("pointerup", () => {
            // Au clic, on finit l'enumération' des lettres.
            this.finishLettersQueue()
        });

        this.open()
        this.queueText("Ceci est un texte de test très interessant que j'essaye d'afficher convenablement lettre par lettre et sur plusieurs lignes de la même manière que le seront les dialogues des personnagesCeci est un texte de test très interessant que j'essaye d'afficher convenablement lettre par lettre et sur plusieurs lignes de la même manière que le seront les dialogues des personnages")

    }
    open(){
        this.setVisible(true)
        this.text.setVisible(true)
        // Animation pour augmenter la largeur
        this.scene.tweens.add({
            targets: this,
            scaleX: 1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
        });
    }
    close(){
        // Animation pour réduire la largeur
        this.scene.tweens.add({
            targets: this,
            scaleX: 0.1, // Largeur finale
            duration: 500, // Durée de l'animation en millisecondes
            ease: 'Power2', // Type d'interpolation
            yoyo: false, // Faire l'animation inverse après la première
            // repeat: 1 // Répéter indéfiniment
            onComplete: () => {this.setVisible(false); this.text.setVisible(false)} // Quand l'animation est terminée, on fait disparaitre la boite de dialogue
        });
    }
    displayText(type, speaker_or_option, text, keyESCAPE=this.scene.keyESCAPE){
        /**
         * Méthode qui permet d'afficher un dialogue
         * @param {Phaser.Input.Keyboard.Key} keyESCAPE - La touche ECHAPE
        */
        console.assert(typeof keyESCAPE !== 'undefined', "Phaser game error : [dialog_box.displayText()] La touche ESCAPE n'a pas été définis dans create")
        
        this.all_displayed = false

        if (type == "character_speaking"){
            this.text.text = ""
            this.queueText(text)
            console.log(`Speaker ${speaker_or_option} says : \n "\n${text}\n"`)
            console.log(`Player possible answers :`)
            this.all_displayed = true
            
        }
        else if (type == "player_answering"){
            console.log(`${speaker_or_option} : "${text}"`)
            this.all_displayed = true
        }
        else{
            console.error("Incorrect provided type of dialog")
        }
        
        if (!this.visible){ // Si elle on ne l'a pas déjà fait, on fait apparaître la boite de dialoque
            this.open()
        }
        if (this.visible && keyESCAPE.isDown){
            this.close()
        }
    }
    queueText(text){
        this.full_text = text

        // Ajout d'un retour à la ligne au dernier espace après un certain nombre de caractères
        for (let i = 0; i < this.full_text.length; i++) {

            if (i % this.line_length === 0) {
                let lastIndex = this.full_text.substring(0, i).lastIndexOf(" ");
                this.full_text = this.full_text.substring(0, lastIndex) + "\n" + this.full_text.substring(lastIndex + 1);
            }
        }

        // Appel initial pour démarrer l'affichage du texte
        this.displaying_text_event = this.scene.time.addEvent({
            delay: 100, // Délai entre chaque lettre en millisecondes
            callback: ()=>{this.displayNextLetter(this.full_text)},
            callbackScope: this.scene,
            loop: true
        });
        console.log(this.full_text)
    }
    displayNextLetter(full_text) {
        if (this.letter_currently_displayed_index < full_text.length) {
            this.text.text += full_text[this.letter_currently_displayed_index];
            this.letter_currently_displayed_index++;
    

        } else {
            // Arrêter l'événement lorsque tout le texte est affiché
            this.displaying_text_event.remove();
            
        }
    }

    finishLettersQueue(){
        this.displaying_text_event.remove();
        this.text.text = this.full_text
    }
}   