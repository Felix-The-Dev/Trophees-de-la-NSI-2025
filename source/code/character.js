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
        // Ajout du sprite à la scène
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(3.5)
        this.setDepth(-1);

        this.body.immovable = true
    }

    getDialogue(){

    }

    talk(){

    }
}
