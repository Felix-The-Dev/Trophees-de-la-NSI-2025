import Phaser from '../lib/phaser.js'

export default class Minimap extends Phaser.Cameras.Scene2D.Camera
{
    /**
    * @param {Phaser.Scene} scene
    * @param {number} x
    * @param {number} y
    * @param {number} width
    * @param {number} height
    */
    constructor(scene, x, y, width, height)
    {
        super(x, y, width, height)
        this.scene = scene

        this.scene.cameras.addExisting(this, false)
        this.name = "minimap"

        this.setOrigin(0.5, 0.5)
        this.setZoom(0.05)
        this.setBackgroundColor(0x6bf2f8)

        
        // Bordure blanche de la minimap
        this.setBorder(4, 0xffffff)

        this.playerMinimapIcon; // A définir après l'invocation de cette classe

        this.visibility = true
        this.visibility_recently_changed = false
    }

    setBorder(weight, color){
        if (typeof this.border !== 'undefined'){
            this.border.destroy() // Si il y avait déjà une bordure, on la supprime
        }

        this.border = this.scene.add.rectangle(
            this.x - 2,
            this.y - 2,
            this.width + 5,
            this.height + 5,
            0x6bf2f8,  // Couleur bleu de fond de la minimap
            0          // Fond en réalité transparent (alpha 0)
        ).setOrigin(0).setStrokeStyle(weight, color);
        
        this.border.setScrollFactor(0);
        this.ignore([this.border])

    }

    rotatePlayerIcon(orientation){
        switch (orientation) {
            case "North":
                this.playerMinimapIcon.setAngle(180);
                break;

            case "South":
                this.playerMinimapIcon.setAngle(0);
                break;  

            case "Est":
                this.playerMinimapIcon.setAngle(-90);
                break;  

            case "West":
                this.playerMinimapIcon.setAngle(90);
                break;  

            default:
                this.playerMinimapIcon.setAngle(orientation-90);
                break;
        }
    }

    manageVisibility(keyM = this.scene.keyM){
        /**
         * Méthode à utiliser dans update qui premet le switch de la visibilité de la caméra à l'appuie sur la touche M
         * @param {Phaser.Input.Keyboard.Key} keyM - La touche M
        */

        // On s'assure que les évennements des touches flèches et ZQSD ont bien été définies dans le init
        console.assert(typeof keyM !== 'undefined', "Phaser game error : [minimap.manageVisibility()] : La touche M n'a pas été définis dans create")
        
        if (keyM.isDown){
            if (!this.visibility_recently_changed){
                this.visibility = !this.visibility
                this.visibility_recently_changed = true
            }
        }
        else{
            this.visibility_recently_changed = false
        }

        if (this.visibility){
            this.setVisible(true)
            this.border.setVisible(true)
            this.playerMinimapIcon.setVisible(true)
        }
        else{
            this.setVisible(false)
            this.border.setVisible(false)
            this.playerMinimapIcon.setVisible(false)
        }

    }
    manageZoom(keyPLUS=this.scene.keyPLUS, keyMINUS=this.scene.keyMINUS, keySHIFT=this.scene.keySHIFT){
        /**
         * Méthode à utiliser dans update qui premet la gestion du zoom de la caméra à l'appuie des touches - et +
         * @param {Phaser.Input.Keyboard.Key} keyPLUS - La touche plus
         * @param {Phaser.Input.Keyboard.Key} keyMINUS - La touche minus
         * @param {Phaser.Input.Keyboard.Key} keySHIFT - La touche shift
        */

        // On s'assure que les évennements des touches flèches et ZQSD ont bien été définies dans le init
        console.assert(typeof keyPLUS !== 'undefined', "Phaser game error : [minimap.manageeZoom()] : La touche PLUS n'a pas été définis dans create")
        console.assert(typeof keyMINUS !== 'undefined', "Phaser game error : [minimap.manageZoom()] : La touche MINUS n'a pas été définis dans create")
        console.assert(typeof keySHIFT !== 'undefined', "Phaser game error : [minimap.manageZoom()] : La touche SHIFT n'a pas été définis dans create")
        

        // Ajuster le zoom de la minimap ou de l'écran principal par le player
        if (keyPLUS.isDown) {
            if (keySHIFT.isDown){
                console.info("Zoom de la caméra principale")
                this.scene.cameras.main.zoom += 0.01; // Diminuer le zoom de la caméra principale
            }
            else{
                console.info("Zoom de la minimap")
                this.zoom += 0.01; // Augmenter le zoom de la minimap
            }
        }
        if (keyMINUS.isDown) {
            if (keySHIFT.isDown){
                console.info("Dézoom de la caméra principale")
                this.scene.cameras.main.zoom -= 0.01; // Diminuer le zoom de la caméra principale
            }
            else{
                console.info("Dézoom de la minimap")
                this.zoom -= 0.01; // Diminuer le zoom de la minimap
            }
        }
        // Limiter le zoom pour éviter des valeurs extrêmes
        this.zoom = Phaser.Math.Clamp(this.zoom, 0.01, 0.5);
    }

}