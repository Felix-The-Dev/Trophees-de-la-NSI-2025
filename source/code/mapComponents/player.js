import Phaser from '../../lib/phaser.js'
import KeybordManager from './keybord_manager.js';

export default class Player extends Phaser.Physics.Matter.Sprite
{
    /**
     * Objet-Sprite représentant le joueur
     * @param {Phaser.Scene} scene
     * @param {number} x
     * @param {number} y
     * @param {string} texture
    */
    constructor(scene, x, y, texture)
    {
        super(scene.matter.world, x, y, texture, 0, { restitution: 0, friction: 1})
        this.scene = scene

        // Ajout du sprite à la scène
        this.scene.add.existing(this);

        this.setScale(1.5)
        this.createAnimations()
        this.can_move = true
        this.initial_speed = 5
        this.initial_walk_anim_speed = 8

        this.running = false

        this.speed = this.initial_speed
        this.walk_anim_speed = this.initial_walk_anim_speed

        this.orientation = "South"


        this.setBody({
            type: 'rectangle',
            width: this.width, // Nouvelle largeur
            height: this.height/3, // Nouvelle hauteur
        });
        this.setOrigin(0.5, 0.9)


        
        // Corps de collision normal

        this.setCollisionCategory(1);;
        // this.setCollidesWith(0);
        this.can_interact = true

        // Créez le corps d'interaction
        this.interaction = this.scene.matter.add.sprite(this.x, this.y, null);
        this.interaction.setVisible(false); // Définissez la forme du corps d'interaction
        this.interaction.setCircle(75); // Définissez la forme du corps d'interaction
        this.setOrigin(0.5, 0.5)
        this.interaction.setSensor(true); // Définissez-le comme un capteur pour qu'il ne soit pas affecté par la physique

        // this.interaction = scene.matter.add.sprite(this.x, this.y);
        // this.interaction.setSize(this.width*3, this.height*2.5);
        // this.interaction.setCollisionCategory(2);
        // // this.interaction.setCollidesWith(0)
        // this.interaction.body.setSize(this.width*3, this.height*2.5);
        
        

        this.interaction_possible = false
        this.character_to_interact = undefined
        this.dialog_bubble

        // this.dialog_file = "player-autotalk.json"
        // this.dialog = this.getDialog()
        // this.autoTalkNum = 1
    }

    // /**
    //  * Méthode permettant de récupérer le json du dialogue présent dans le HTML sous forme d'un disctionnaire
    //  * @returns {Object} Le dialogue
    // */
    // getDialog(){

    //     if (document.getElementById(this.dialog_file) != null){
    //         const raw_dialog = document.getElementById(this.dialog_file).innerText
    //         const dialog = JSON.parse(raw_dialog)
    //         return dialog
    //     }
    //     else{
    //         console.error("Fichier de dialogue du player inexistant")
    //     }
    // }


    /**
     * Méthode à utiliser dans update qui réalise les updates de déplacement du player
     * @param {KeybordManager} keybord_manager - Le gestionnaire des contrôles
    */
    move(keybord_manager = this.scene.keybord_manager){
        let keyUP = keybord_manager.keyUP
        let keyDOWN = keybord_manager.keyDOWN
        let keyLEFT = keybord_manager.keyLEFT
        let keyRIGHT = keybord_manager.keyRIGHT
        let keyZ = keybord_manager.keyZ
        let keyQ = keybord_manager.keyQ
        let keyS = keybord_manager.keyS
        let keyD = keybord_manager.keyD
        let keyCTRL = keybord_manager.keyCTRL
        let keySHIFT = keybord_manager.keySHIFT

        // On s'assure que les évennements des touches flèches et ZQSD ont bien été définies dans le init
        console.assert(typeof keyUP !== 'undefined', "Phaser game error : [player.move()] La touche UP n'a pas été définis dans create")
        console.assert(typeof keyDOWN !== 'undefined', "Phaser game error : [player.move()] La touche DOWN n'a pas été définis dans create")
        console.assert(typeof keyLEFT !== 'undefined', "Phaser game error : [player.move()] La touche LEFT n'a pas été définis dans create")
        console.assert(typeof keyRIGHT !== 'undefined', "Phaser game error : [player.move()] La touche RIGHT n'a pas été définis dans create")
        console.assert(typeof keyZ !== 'undefined', "Phaser game error : [player.move()] La touche Z n'a pas été définis dans create")
        console.assert(typeof keyQ !== 'undefined', "Phaser game error : [player.move()] La touche Q n'a pas été définis dans create")
        console.assert(typeof keyS !== 'undefined', "Phaser game error : [player.move()] La touche S n'a pas été définis dans create")
        console.assert(typeof keyD !== 'undefined', "Phaser game error : [player.move()] La touche D n'a pas été définis dans create")
        console.assert(typeof keyCTRL !== 'undefined', "Phaser game error : [player.move()] La touche CTRL n'a pas été définis dans create")
        console.assert(typeof keySHIFT !== 'undefined', "Phaser game error : [player.move()] La touche SHIFT n'a pas été définie dans create")
        

        // this.interaction.rotation = 0
        this.setVelocity(0); // On réinitialise la vélocité
        if (this.can_move){

            // --- Courir ---
            if (keyCTRL.isDown) {
                if (keySHIFT.isDown){ // super course
                    this.speed = this.initial_speed*5
                    this.walk_anim_speed = this.initial_walk_anim_speed * 2.5
                }
                else{ // course moyenne
                    this.speed = this.initial_speed*2
                    this.walk_anim_speed = this.initial_walk_anim_speed * 1.25
                }
                
                
                if (this.running == false) { // Lorsque l'état de course change
                    this.anims.stop()
                    this.running = true
                }
            }
            else{
                this.speed = this.initial_speed
                this.walk_anim_speed = this.initial_walk_anim_speed
                if (this.running == true) { // Lorsque l'état de course change
                    this.anims.stop()
                    this.running = false
                }
            }

            

            // ----- Mouvements du joueur   ----


            let anim;   
            if ((keyUP.isDown || keyZ.isDown) ) {
                this.setVelocityY(-this.speed)
                anim = 'walk-up' 
                this.orientation = "North"
            } 
            else if ((keyDOWN.isDown || keyS.isDown) ) {
                this.setVelocityY(this.speed)
                anim = 'walk-down'           
                this.orientation = "South"
            }

            if ((keyRIGHT.isDown || keyD.isDown) ) {
                this.setVelocityX(+this.speed)
                anim = 'walk-right'
                this.orientation = "Est"
            }
            else if ((keyLEFT.isDown  || keyQ.isDown)) {
                this.setVelocityX(-this.speed)
                anim = 'walk-left'
                this.orientation = "West"
            }

            // On calcule l'angle dans lequel va le player
            this.orientation_angle = Phaser.Math.RadToDeg(Math.atan2(this.body.velocity.y, this.body.velocity.x));

            // Si le joueur est immobile, on stoppe les animations
            if (this.body.velocity.x == 0 && this.body.velocity.y == 0){
                // if(this.orientation == "North"){
                //     this.anims.play({ key: "idle-up", frameRate: 1 }, true); // animation de marche
                // }
                if(this.orientation == "South"){
                    this.anims.play({ key: "idle-down", frameRate: 1 }, true); // animation de marche
                }
                // if(this.orientation == "Est"){
                //     this.anims.play({ key: "idle-right", frameRate: 1 }, true); // animation de marche
                // }
                // if(this.orientation == "West"){
                //     this.anims.play({ key: "idle-left", frameRate: 1 }, true); // animation de marche
                // }
                else{
                    this.anims.stop()
                }
            }
            else{ // Sinon on joue son animation de marche
                this.scene.minimap.playerMinimapIcon.setPosition(this.x, this.y) // Si le player bouge, on bouge aussi son marqueur sur la minimap
                this.scene.minimap.rotatePlayerIcon(this.orientation_angle)
                this.anims.play({ key: anim, frameRate: this.walk_anim_speed }, true); // animation de marche
            }


            //----Reposition du corp d'interaction---
            this.interaction.x = this.x
            this.interaction.y = this.y

        }
    
    }

    /** 
     * Méthode qui stoppe le déplacement et l'animation de marche du player
     * 
    */
    stopMoving(){
        this.setVelocity(0)
        this.anims.stop()
    }


    /** 
     * Méthode à utiliser dans update qui réalise les updates d'interactions entre le joueur et les personnages (dialogues)
     * @param {KeybordManager} keybord_manager - Le gestionnaire des contrôles
    */
    manageInteractions(restricted_interactions, keybord_manager = this.scene.keybord_manager){
        let keySPACE = keybord_manager.keySPACE
        let keyE = keybord_manager.keyE
        let keyENTER = keybord_manager.keyENTER
        let keyONE = keybord_manager.keyONE
        let keyTWO = keybord_manager.keyTWO
        let keyTHREE = keybord_manager.keyTHREE
        console.assert(typeof keySPACE !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche SPACE n'a pas été définie par le gestionnaire de clavie")
        console.assert(typeof keyE !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche E n'a pas été définie par le gestionnaire de clavie")
        console.assert(typeof keyENTER !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche ENTER n'a pas été définie par le gestionnaire de clavie")
        console.assert(typeof keyONE !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche ONE n'a pas été définie par le gestionnaire de clavie")
        console.assert(typeof keyTWO !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche TWO n'a pas été définie par le gestionnaire de clavie")
        console.assert(typeof keyTHREE !== 'undefined', "Phaser game error : [player.manageInteractions()] La touche THREE n'a pas été définie par le gestionnaire de clavie")
        
        if (!restricted_interactions){
            if (this.interaction_possible){
                this.showDialogBubble()

                this.character_to_interact.currentlyInteracting = true

                if (keySPACE.isDown || keyE.isDown || keyENTER.isDown){ // lorsque le player choisit d'interagir
                    this.character_to_interact.interact("listen", true) 
                }
            } 
            else{
                
                if (this.character_to_interact != undefined){
                    this.character_to_interact.currentlyInteracting = false

                }
                this.showDialogBubble(false)
            }
        }
        else{
            this.showDialogBubble()

            
            if (keyONE.isDown){ // choix un validé
                this.character_to_interact.interact("talk", false, "1")
            }
            else if (keyTWO.isDown){ // choix deux validé
                this.character_to_interact.interact("talk", false, "2")
            }
            else if (keyTHREE.isDown){ // choix trois validé
                this.character_to_interact.interact("talk", false, "3")
            }

        }
        
    }


    /** 
     * Méthode qui crée les différentes animations du personnage
    */
    createAnimations(){
        this.anims.create({
            key: 'idle-down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-right',
            frames: this.anims.generateFrameNumbers('player', { start: 9, end: 9 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-left',
            frames: this.anims.generateFrameNumbers('player', { start: 12, end: 12 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-up',
            frames: this.anims.generateFrameNumbers('player', { start: 16, end: 16 }),
            frameRate: 40,
            repeat: -1
        }); 

        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('player', { start: 4, end: 7 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('player', { start: 8, end: 11 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers('player', { start: 12, end: 15 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('player', { start: 16, end: 19 }),
            frameRate: 10,
            repeat: -1
        }); 
    }

    /** 
     * Méthode qui fait apparaitre la bulle du joueur en fonction de sa position
     * @param {Boolean} value - Afficher ou non
    */
    showDialogBubble(value=true){
        this.dialog_bubble.setVisible(value)
        switch (this.orientation) {
            case "North":
                this.dialog_bubble.x = this.x + this.width*0.75
                this.dialog_bubble.y = this.y - this.height*0.75
                this.dialog_bubble.setFlipX(true)
                break;

            case "South":
                this.dialog_bubble.x = this.x + this.width*0.75
                this.dialog_bubble.y = this.y - this.height*0.75
                this.dialog_bubble.setFlipX(true)
                break;  

            case "Est":
                this.dialog_bubble.x = this.x + this.width*0.75
                this.dialog_bubble.y = this.y - this.height*0.75
                this.dialog_bubble.setFlipX(true)
                break;  

            case "West":
                this.dialog_bubble.x = this.x - this.width*1.75
                this.dialog_bubble.y = this.y - this.height*0.75
                this.dialog_bubble.setFlipX(false)
                break; 
        }
    }

    // /**
    //  * Méthode similaire à interact() des characters qui permet de se parler à soi même.
    // */
    // autoTalk(){
    //     this.stopControls()

    //     console.info("AutoTalk started")

        
    //     let dialog_box = this.scene.dialog_box
    //     dialog_box.open()

    //     dialog_box.actual_dialog_tree = this.dialog["AutoTalk"+this.autoTalkNum]
    //     let actual_dialog_tree = this.dialog["AutoTalk"+this.autoTalkNum]

    //     if (typeof actual_dialog_tree != "undefined"){
    //         let text = actual_dialog_tree["character"]["text"]
            
            
    //         dialog_box.displayText(this, text, action, actual_dialog_tree["character"]["frame"], actual_dialog_tree["character"]["name"])  // On affiche la phrase prononcée par le personnage



    //         // Si la phrase prononcée par le personnage attend une réponse du player
    //         if ("player_choices" in actual_dialog_tree){ 
    //             Object.entries(actual_dialog_tree["player_choices"]).forEach(([key, choice]) => {
    //                 dialog_box.addOption(choice["text"])
    //             });
    //         }
    //         else{ // Sinon, on termine le dialogue
    //             this.scene.dialog_box.actual_dialog_tree = undefined
    //             this.meetnumber +=1
    //             dialog_box.close()
    //         }
    //     }
    //     else{
    //         console.error(`AutoTalk inexistant`)
    //     }
    //     this.autoTalkNum += 1
    // }

    
    /** 
     * Méthode qui enlève la possibilité au joueur de se déplacer et d'interagir
    */
    stopControls(){
        this.stopMoving()
        this.can_move = false
        this.can_interact = false
    }
    /** 
     * Méthode qui donne la possibilité au joueur de se déplacer et d'interagir
    */
    restaureControls(value = undefined){
        if (typeof value == "undefined"){
            this.can_move = true
            this.can_interact = true
        }
        else{
            if (value == "move"){
                this.can_move = true
            }
            if (value == "interact"){
                this.can_interact = true
            }
            
        }
    }
}
