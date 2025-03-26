import Phaser from '../../lib/phaser.js'

export default class Character extends Phaser.Physics.Matter.Sprite
{
    /**
     * Objet-Sprite représentant n'importe quel personnage avec lequel le joueur peut interagir pour parler
     * @param {Phaser.Scene} scene
     * @param {number} x
     * @param {number} y
     * @param {string} name
     * @param {string} sprite_texture
     * @param {string} dialog_file
    */
    constructor(scene, x, y, name, sprite_texture, dialog_file, doRoaming = true)
    {
        super(scene.matter.world, x, y, sprite_texture, 4)
        this.scene = scene
        this.spawnPoint = [x,y]
        this.name = name
        this.texture_key = sprite_texture
        this.dialog_file = dialog_file
        this.doRoaming = doRoaming

        // Ajout du sprite à la scène
        this.scene.add.existing(this);

        // On met la masse du personnage à une valeur très élevée pour que le personnage ne soit pas déplaçable mais puisse lui se déplacer
        // this.scene.matter.enable(sprite);
        // this.body.setMass(10000);

        // this.scene.physics.add.existing(this);
        const ratio = this.displayWidth/this.displayHeight
        this.displayHeight = 75
        this.displayWidth = 75*ratio

        this.setFixedRotation();

        this.setDepth(-1);

        this.meetnumber = 1
        this.currentlyInteracting = false

        this.setMass(10000000)
        this.createAnimations()
        this.speed = 1
        this.walk_anim_speed = 6
        this.movementEnded = true
        this.movementDirection = "down"
        /*this.isColliding = false*/
        this.roamRadius = 300  // Le rayon dans lequel le personnage peut se déplacer dans en sortir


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
    */
    interact(method="listen", first_sentence=true, talk_value=undefined){
        this.scene.player.stopControls()

        if (first_sentence){ // Si il s'agit de la première phrase du dialogue
            console.info("Started dialog with", this.name)
            this.scene.dialog_box.open()
            // on initialise au début du dialogue à effectuer
            if (this.meetnumber == 1){
                this.scene.dialog_box.actual_dialog_tree = this.getDialog()["FirstMeet"]
            }
            else{
                this.scene.dialog_box.actual_dialog_tree = this.getDialog()["OthertMeets"]                    
            }
        }

        let dialog_box = this.scene.dialog_box
        let actual_dialog_tree = this.scene.dialog_box.actual_dialog_tree


        if (method == "listen"){ // Méthode listen pour afficher ce que dit le personnage
            if (typeof actual_dialog_tree != "undefined"){
                let text = actual_dialog_tree["character"]["text"]
                
                let action = undefined
                // Si la phrase prononcée doit être suivie d'une action
                if(typeof actual_dialog_tree["action"] != "undefined" && actual_dialog_tree["action"] != ""){
                    action = this.interpreteAction(actual_dialog_tree["action"])
                }
                
                dialog_box.displayText(this, text, action, actual_dialog_tree["character"]["frame"], actual_dialog_tree["character"]["name"])  // On affiche la phrase prononcée par le personnage



                // Si la phrase prononcée par le personnage attend une réponse du player
                if ("player_choices" in actual_dialog_tree){ 
                    Object.entries(actual_dialog_tree["player_choices"]).forEach(([key, choice]) => {
                        dialog_box.addOption(choice["text"])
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
                        this.interpreteAction(actual_dialog_tree["player_choices"]["choice "+talk_value]["action"])
                    }
                }

                // On fait dire par le player sa phrase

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

    /** 
     * Méthode qui crée les différentes animations du personnage
    */
    createAnimations(){
        this.anims.create({
            key: 'idle-down',
            frames: this.anims.generateFrameNumbers(this.texture_keyty, { start: 4, end: 5 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-right',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 9, end: 9 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-left',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 12, end: 12 }),
            frameRate: 40,
            repeat: -1
        });
        this.anims.create({
            key: 'idle-up',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 16, end: 16 }),
            frameRate: 40,
            repeat: -1
        }); 

        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 4, end: 7 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 8, end: 11 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 12, end: 15 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers(this.texture_key, { start: 16, end: 19 }),
            frameRate: 10,
            repeat: -1
        }); 
    }

    
    /** 
    * Méthode à utiliser dans update qui réalise les updates de déplacement du personnage (errance autour d'un point)
    */
    roamFreely(){
        if (!this.currentlyInteracting){
            this.setVelocity(0); // On réinitialise la vélocité

            // nouveau mouvement
            if (this.movementEnded){
                this.movementDirection = ["up", "down", "right", "left", "pause", "pause", "pause"][getRandom(0, 6)]
                let movementDuration = getRandom(1000, 3000)
                this.movementEnded = false
                this.scene.time.delayedCall(movementDuration, ()=>{
                    this.movementEnded = true
                }, [], this.scene)
                
                // console.log("\n\n", this.name, "a commencé un mouvement dans la direction", this.movementDirection, "pour", movementDuration, "ms, à une vitesse de :", this.speed)
            }
            // jouer le mouvement en cours
            else{
                
                // On calcule la distance au point d'encrage (= de spawn) du personnage
                const dx = this.x - this.spawnPoint[0];
                const dy = this.y - this.spawnPoint[1];
                const distance = Math.sqrt(dx * dx + dy * dy);


                let anim = "walk-down";

                if (distance < this.roamRadius){
                    if (this.movementDirection == "up") {
                        this.setVelocityY(-this.speed)
                        anim = 'walk-up'
                        this.orientation = "North"
    
                    } 
                    else if (this.movementDirection == "down") {
                        this.setVelocityY(this.speed)
                        anim = 'walk-down'           
                        this.orientation = "South"
                    }
        
                    if (this.movementDirection == "right") {
                        this.setVelocityX(+this.speed)
                        anim = 'walk-right'
                        this.orientation = "Est"
                    }
                    else if (this.movementDirection == "left") {
                        this.setVelocityX(-this.speed)
                        anim = 'walk-left'
                        this.orientation = "West"
                    }
                    else if (this.movementDirection == "pause") {
                        this.setVelocity(0)
                        this.anims.stop()
                    }

                    /*
                    // Si le personnage est en collision avec quelquechose qu'il l'empêche d'avancé, on lui fait chanegr de mouvement
                    if (this.isColliding){
                        this.movementEnded = true
                        if (this.name == "Platon"){
                            console.log("en collision")
                        }
                    }
                    */

                }
                else{
                    this.x = this.spawnPoint[0]; 
                    this.y = this.spawnPoint[1];
                    /*
                    // Calculer l'angle dans la direction duquel est le spawn point par rapport au sprite
                    const angle = Math.atan2(this.spawnPoint[0] - this.x, this.spawnPoint[1] - this.y);

                    // Déterminer la direction
                    if (angle >= -3 * Math.PI / 4 && angle < -Math.PI / 4) {
                        
                        if (this.name == "Platon"){console.log("Le spawnpoint est en haut du sprite.")}
                        this.setVelocityY(-this.speed*3)
                        anim = 'walk-up'
                        this.orientation = "North"
                    } 
                    else if (angle >= Math.PI / 4 && angle < 3 * Math.PI / 4) {
                        
                        if (this.name == "Platon"){console.log("Le spawnpoint est en bas du sprite.")}
                        this.setVelocityY(this.speed*3)
                        anim = 'walk-down'
                        this.orientation = "South"
                    }
                    else if (angle >= -Math.PI / 4 && angle < Math.PI / 4) {
                        
                        if (this.name == "Platon"){console.log("Le spawnpoint est à droite du sprite.")}
                        this.setVelocityX(this.speed*3)
                        anim = 'walk-right'
                        this.orientation = "Est"
                    }
                    else{
                        if (this.name == "Platon"){
                        console.log("Le spawnpoint est à gauche du sprite.")}
                        this.setVelocityX(-this.speed*3)
                        anim = 'walk-left'
                        this.orientation = "West"
                    }

                    
                    if (this.name == "Platon"){
                        console.log(this.name, " est sorti de sa zone avec une distance de ", distance, "il doit se diriger dans la direction : ", this.orientation)
                    }
                    
                    
                    
                    this.movementEnded = true
                    */
                }

                // Si le personnage est immobile, on stoppe les animations
                if (this.body.velocity.x == 0 && this.body.velocity.y == 0){
                    this.anims.stop()
                }
                else{ // Sinon on joue son animation de marche
                    this.anims.play({ key: anim, frameRate: this.walk_anim_speed }, true); // animation de marche
                }

            }
        }
        else{
            this.setVelocity(0); // On réinitialise la vélocité
            this.anims.stop()
            this.setFrame(4)
            console.log(this.name, "interagit avec le player")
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
            console.log("action interprétée : ", command)


            if (command.includes("changePage()")){
                this.scene.changePage(action_str.substring(15)) // sous la forme "changePage() : nom_de_la_page.py"
            }
            else if (command.includes("giveShears()")){
                console.log(this.scene.buisson.getDialog())
                this.scene.buisson.dialog_file = "buisson-with-shears.json"
                console.log(this.scene.buisson.getDialog())
                // fin du dialogue
                this.scene.dialog_box.actual_dialog_tree = undefined
                this.meetnumber +=1
                this.scene.dialog_box.close()
            }
            else if (command.includes("destroy(buisson)")){
                // fin du dialogue
                this.scene.dialog_box.actual_dialog_tree = undefined
                this.meetnumber +=1
                this.scene.dialog_box.close()
                this.scene.player.interaction_possible = false;
                this.scene.buisson.x = 50000 //Au lieu de détruire l'objet, on le téléporte tr-s loins
            }
            else {
                //if (action_str.split(";").includes("close()"))
                // fin du dialogue
                this.scene.dialog_box.actual_dialog_tree = undefined
                this.meetnumber +=1
                this.scene.dialog_box.close()
            }
        }
    }
    
}