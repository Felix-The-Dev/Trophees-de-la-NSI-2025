import Phaser from '../../lib/phaser.js'
// import KeyImproved from './key.js';

export default class KeybordManager
{
    /**
     * Objet qui gère le clavier
     * @param {Phaser.Scene} scene La scene concernée
    */
    constructor(scene)
    {
        this.scene = scene
    }

    /**
     * Méthode qui charge les contrôles utilisés dans le jeu
    */
    loadControls(){
        
        // this.keyUP = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.UP);
        // this.keyDOWN = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.DOWN);
        // this.keyRIGHT = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.RIGHT);
        // this.keyLEFT = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.LEFT);
        // this.keyZ = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.Z);
        // this.keyQ = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.Q);
        // this.keyS = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.S);
        // this.keyD = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.D);
        // this.keyONE = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.NUMPAD_ONE);
        // this.keyTWO = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.NUMPAD_TWO);
        // this.keyTHREE = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.NUMPAD_THREE);
        // this.keyESCAPE = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.ESC);

        // // dev options
        // this.keySHIFT = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.SHIFT);
        // this.keyCTRL = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.CTRL);
        // this.scene.input.keyboard.on('keydown', function (event) { if (event.ctrlKey) {event.preventDefault();}}); // On empêche le navigateur de faire des raccourcis clavier avec la toucheCONTROL
        
        // this.keySPACE = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.SPACE);
        // this.keyM = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.M);
        // this.keyMINUS = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.NUMPAD_SUBTRACT);
        // this.keyPLUS = new KeyImproved(this.scene, Phaser.Input.Keyboard.KeyCodes.NUMPAD_ADD);

        this.keyUP = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        this.keyDOWN = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);
        this.keyRIGHT = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
        this.keyLEFT = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        this.keyZ = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.keyQ = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);
        this.keyS = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        
        this.keySPACE = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyE = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
        this.keyENTER = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER);

        this.keyONE = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_ONE);
        this.keyTWO = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_TWO);
        this.keyTHREE = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_THREE);
        this.keyESCAPE = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        // dev options
        this.keySHIFT = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.keyCTRL = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.CTRL);
        this.scene.input.keyboard.on('keydown', function (event) { if (event.ctrlKey) {event.preventDefault();}}); // On empêche le navigateur de faire des raccourcis clavier avec la toucheCONTROL
        
        this.keyM = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M);
        this.keyMINUS = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_SUBTRACT);
        this.keyPLUS = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_ADD);


        this.allControls = [
            this.keyUP, this.keyDOWN, this.keyRIGHT, this.keyLEFT, this.keyZ, this.keyQ, this.keyS, this.keyD,
            this.keyONE, this.keyTWO, this.keyTHREE, this.keyESCAPE, this.keySHIFT, this.keyCTRL, this.keySPACE,
            this.keyM, this.keyMINUS, this.keyPLUS
        ]

        console.log("Contrôles chargés !")
    }  

    // /**
    //  * Méthode qui met à jour toutes les clefs utilisées
    // */
    // updateControls(){
    //     for (let i = 0; i < this.allControls.length; i++) {
    //         const key = this.allControls[i];
    //         key.updateKey()
    //     }

    // } 
}