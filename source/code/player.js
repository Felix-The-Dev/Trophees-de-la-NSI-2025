import Phaser from '../lib/phaser.js'

export default class Player extends Phaser.Physics.Arcade.Sprite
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

        // Ajout du sprite à la scène
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);

        this.setScale(1.5)
        this.create_animations()

        this.initial_speed = 300
        this.initial_walk_anim_speed = 8

        this.running = false

        this.speed = this.initial_speed
        this.walk_anim_speed = this.initial_walk_anim_speed

        
        // On ajuste la taille du corps de collision du player
        this.body.setSize(this.width*3, this.height * 1);
        // On positionne le corps de collision au niveau des pieds
        this.body.setOffset(-this.width, this.height*0.6);

        // console.log(scene.physics.addBody())


        this.interaction = scene.physics.add.sprite(this.x, this.y);
        this.interaction.body.setSize(this.width*2, this.height*2);


        // this.bodies_container = scene.add.container(this.x, this.y);
        // this.ground_body = scene.physics.add.body(this.x, this.y, this.width*3, this.height)
        // this.ground_body.setGameObject() 
    }


    create_animations(){
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('player', { start: 0, end: 3 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('player', { start: 4, end: 7 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers('player', { start: 8, end: 9 }),
            frameRate: 10,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('player', { start: 12, end: 15 }),
            frameRate: 10,
            repeat: -1
        }); 
    }


    move(cursors = this.scene.cursors, keyZ = this.scene.keyZ, keyQ = this.scene.keyQ, keyS = this.scene.keyS, keyD = this.scene.keyD, keyCTRL = this.scene.keyCTRL){
        /**
         * Méthode à utiliser dans update qui réalise les updates de déplacement du player
         * @param {Phaser.Types.Input.Keyboard.CursorKeys} cursors - Les curseurs
         * @param {Phaser.Input.Keyboard.Key} keyZ - La touche Z
         * @param {Phaser.Input.Keyboard.Key} keyQ - La touche Q
         * @param {Phaser.Input.Keyboard.Key} keyS - La touche S
         * @param {Phaser.Input.Keyboard.Key} keyD - La touche D
         * @param {Phaser.Input.Keyboard.Key} keyCTRL - La touche CONTROL
        */
        // On s'assure que les évennements des touches flèches et ZQSD ont bien été définies dans le init
        console.assert(typeof cursors !== 'undefined', "Phaser game error : [player.move()] Les curseurs n'ont pas été définis dans create")
        console.assert(typeof keyZ !== 'undefined', "Phaser game error : [player.move()] La touche Z n'a pas été définis dans create")
        console.assert(typeof keyQ !== 'undefined', "Phaser game error : [player.move()] La touche Q n'a pas été définis dans create")
        console.assert(typeof keyS !== 'undefined', "Phaser game error : [player.move()] La touche S n'a pas été définis dans create")
        console.assert(typeof keyD !== 'undefined', "Phaser game error : [player.move()] La touche D n'a pas été définis dans create")
        console.assert(typeof keyCTRL !== 'undefined', "Phaser game error : [player.move()] La touche CTRL n'a pas été définis dans create")
        



        // --- Courir ---
        if (keyCTRL.isDown) {
            this.speed = this.initial_speed*3
            this.walk_anim_speed = this.initial_walk_anim_speed * 2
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

        this.setVelocity(0); // On réinitialise la vélocité
        
        let anim;

        if (cursors.up.isDown || keyZ.isDown) {
            this.body.velocity.y -= this.speed
            anim = 'walk-up'
        } 
        else if (cursors.down.isDown || keyS.isDown) {
            this.body.velocity.y += this.speed
            anim = 'walk-down'
        }

        if (cursors.right.isDown || keyD.isDown) {
            this.body.velocity.x += this.speed
            anim = 'walk-right'
        }
        else if (cursors.left.isDown  || keyQ.isDown) {
            this.body.velocity.x -= this.speed
            anim = 'walk-left'
        }


        // Si le joueur est immobile, on stoppe les animations
        if (this.body.velocity.x == 0 && this.body.velocity.y == 0){
           this.anims.stop();
        }
        else{ // Sinon on joue son animation de marche
            this.scene.minimap.playerMinimapIcon.setPosition(this.x, this.y) // Si le player bouge, on bouge aussi son marqueur sur la minimap
            this.anims.play({ key: anim, frameRate: this.walk_anim_speed }, true); // animation de marche
        }


        // //----Reposition du corp d'interaction---
        this.interaction.x = this.x
        this.interaction.y = this.y
    
    }
}
