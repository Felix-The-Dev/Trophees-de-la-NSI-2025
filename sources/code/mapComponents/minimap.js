import Phaser from '../../lib/phaser.js'
import KeybordManager from './keybord_manager.js'

export default class Minimap extends Phaser.Cameras.Scene2D.Camera
{
    /**
     * Objet-Camera représentant la minimap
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

        this.coordinatesIndication = this.scene.add.text(this.x+this.width/5, this.y+this.height+5, `x: ? ; y: ?`, { font: "20px calibri", fill: "white", align:"center" }).setOrigin(0).setScrollFactor(0)
        
        this.visibility = true
        this.visibility_recently_changed = false
    }

    /**
     * Méthode qui applique une bordure à la minimap
     * @param {Number} weight - L'épaisseur de la bordure
     * @param {Number} color -  La couleur de la bordure
    */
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


    /**
     * Méthode qui tourne l'icon du player sur la minimap dans une certaine orientation
     * @param {Number|String} orientation - L'orientation à appliquer. Sous forme de valeur de l'angle ou sous forme de texte des points cardinaux
    */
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


    /**
     * Méthode à utiliser dans update qui premet le switch de la visibilité de la caméra à l'appuie sur la touche M
     * @param {KeybordManager} keybord_manager - Le gestionnaire des contrôles
    */
    manageVisibility(keybord_manager = this.scene.keybord_manager){
        let keyM = keybord_manager.keyM
        // On s'assure que la touche M a bien été définies dans la scene principale
        console.assert(typeof keyM !== 'undefined', "Phaser game error : [minimap.manageVisibility()] : La touche M n'a pas été définis dans create")
        
        if (keyM.isDown){
            if (!this.visibility_recently_changed){
                this.switchVisibility()
                this.visibility_recently_changed = true
            }
        }
        else{
            this.visibility_recently_changed = false
        }

        
    }
    /**
     * Méthode qui permet de changer la visibilité de la minimap
     * @param {Boolean} value - La valeur de la visibilité à appliquer (par défaut l'opposé de celle actuelle)
    */
    switchVisibility(value = !this.visible){
        if (value){
            this.visibility = true
            this.setVisible(true)
            this.border.setVisible(true)
            this.playerMinimapIcon.setVisible(true)
            this.coordinatesIndication.setVisible(true)
        }
        else{
            this.visibility = false
            this.setVisible(false)
            this.border.setVisible(false)
            this.playerMinimapIcon.setVisible(false)
            this.coordinatesIndication.setVisible(false)
        }
    }



    /**
     * Méthode à utiliser dans update qui premet la gestion du zoom de la caméra à l'appuie des touches - et +
     * @param {KeybordManager} keybord_manager - Le gestionnaire des contrôles
    */
    manageZoom(keybord_manager = this.scene.keybord_manager){

        let keyPLUS = keybord_manager.keyPLUS
        let keyMINUS = keybord_manager.keyMINUS
        let keySHIFT = keybord_manager.keySHIFT
        // On s'assure que les touches + , - et shift ont bien été définies dans la scene principale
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