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
        // Ajout du sprite à la scène
        scene.add.existing(this);
        scene.physics.add.existing(this);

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
        this.interaction.body.setSize(this.width, this.height);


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
}
