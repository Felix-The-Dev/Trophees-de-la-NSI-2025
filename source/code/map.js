import Phaser from '../lib/phaser.js'
import Player from './player.js'
import Character from './character.js'
import Minimap from './minimap.js';
import DialogBox from './dialog_box.js';

export class Game extends Phaser.Scene{
    constructor()
    {
        super('game')
    }
    preload()
    {
        // Charger les tuiles de la carte
        this.load.image('tiles', '../assets/tileset-image.png');
        // Charger la carte (assurez-vous d'avoir un fichier JSON de carte)
        this.load.tilemapTiledJSON('map', '../assets/carte.json');
        // Charger le sprite du joueur
        this.load.spritesheet('player', '../assets/player-sprite.png', { frameWidth: 30, frameHeight: 52, spacing: 2, margin: 1});
        
        
        // Charger le sprite du pnj
        this.load.spritesheet('axolotiti', '../assets/axolotiti-sprite.png', { frameWidth: 21, frameHeight: 22, margin: 1});
        
        // Charger l'image de la boite de dialogue
        this.load.image('dialog-box', '../assets/dialog-box.png');
        this.load.image('dialog-bubble', '../assets/dialog-bubble.png');

        // Vérifier si les ressources sont chargées
        this.load.on('complete', () => {
            console.info('All resources loaded');
        });
    }

    create()
    {

        // ----- Contrôles -----

        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyZ = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.keyQ = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.keyONE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_ONE);
        this.keyTWO = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_TWO);
        this.keyTHREE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_THREE);
        this.keyESCAPE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

        // dev options
        this.keySHIFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.keyCTRL = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.CTRL);
        this.input.keyboard.on('keydown', function (event) { if (event.ctrlKey) {event.preventDefault();}}); // On empêche le navigateur de faire des raccourcis clavier avec la toucheCONTROL
        
        this.keySPACE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyM = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M);
        this.keyMINUS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_SUBTRACT);
        this.keyPLUS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_ADD);
        
        
        
        // ----- Carte, Layers et Tilesets -----

        // On crée la carte
        const map = this.make.tilemap({ key: 'map' });

        // On lui fournit le tilsert
        const tileset = map.addTilesetImage('tileset', 'tiles', 32, 32, 1, 2);

        // On crée les couches de la carte
        this.merLayer = map.createLayer('Mer', tileset).setScale(2).setDepth(-10);
        this.terre1Layer = map.createLayer('Terre 1', tileset).setScale(2).setDepth(-9);
        this.terre2Layer = map.createLayer('Terre 2', tileset).setScale(2).setDepth(-8);
        this.batimentsLayer = map.createLayer('Bâtiments', tileset).setScale(2).setDepth(-7);
        


        // ----- Joueur et Personnages

        // On ajoute le joueur depuis sa classe dans player.js
        this.player = new Player(this, 1000, 2100, 'player')

        // On positionne la caméra principale pour qu'elle suive le joueur
        this.cameras.main.startFollow(this.player);
        
        // On ajoute le PNJ
        this.axolotiti = new Character(this, 4500, 2150, 'axolotiti', 'axolotiti.json')
        
        

        // ------ Collisions ------
        // Ajouter la collision avec la couche du monde
        this.terre1Layer.setCollision([-1], true);
        this.terre2Layer.setCollisionByProperty({collides:true}, true);
        this.physics.add.collider(this.player, this.terre1Layer);;
        this.physics.add.collider(this.player.interaction.body, this.terre2Layer);
        this.physics.add.collider(this.player.interaction.body, this.axolotiti);

        this.physics.add.overlap(this.player.interaction, this.axolotiti, (player, axolotiti) => {
            this.player.interaction_possible = true
            this.player.character_to_interact = axolotiti
        }, null, this)

        // this.terre1Layer.renderDebug(this.add.graphics());
        // this.player.setDebug(true, true, 0xff0000);



        // this.axolotiti.body.onOverlap()
        this.dialog_box = new DialogBox(this, this.scale.width/2, this.scale.height-10, "dialog-box")

        this.player.dialog_bubble = this.add.image(this.player.x, this.player.y, "dialog-bubble").setOrigin(0).setScale(0.05);
        




        // ------ MINIMAP ------ : https://www.youtube.com/watch?v=E5R3op1NUnY
        
        this.minimap = new Minimap(this, 
            this.scale.width - 210, 
            10,
            200, 
            200,
        )

        this.minimap.ignore([this.player])
        
        // this.minimap.playerMinimapIcon = this.add.circle(this.player.x, this.player.y, 60, 0xff0000, 1).setOrigin(0.5);
        this.minimap.playerMinimapIcon = this.add.triangle(
            this.player.x, this.player.y, 
            -70, -80,
            +70, -80,
            0, +100,
            0xff0000, 1
        ).setOrigin(0)
        this.cameras.main.ignore([this.minimap.playerMinimapIcon])
    }

    
    update()
    { 
        // On effectue les updates du player lorsqu'il se déplace (touches du clavier passées par défaut)
        if (this.player.can_move){
            this.player.move()
        }
        // On gère les interactions avec les personnages
        if (this.player.can_interact){
            this.player.manageInteractions(false)
        }
        else if (this.dialog_box.all_displayed){ 
            this.player.manageInteractions(true) //seule sont possibles les interactions d'options dans les dialogues
        }


        // ----- Gestion des collisions ----
        



        // ---- Profondeur du joueur par rapport aux tuiles en fonction de sa position ----
        let foregroundTiles = [33,  15, 16, 35, 36,  18, 19, 38, 39,  73,   137, 138, 139,   242, 261, 262, 263, 281, 282, 283, 301, 302, 303]
        if (foregroundTiles.includes(this.terre2Layer.getTileAtWorldXY(this.player.x, this.player.y, true).index-1)){
            this.player.setDepth(-8.5)
        }
        else{
            this.player.setDepth(0)
        }

        // --- Minimap ---

        // On effectue les updates de la minimap de gestion de sa visibilité et de son zoom (touches du clavier passées par défaut) 
        this.minimap.manageVisibility()
        this.minimap.manageZoom()

        // On s'assure que la minimap reste centrée sur le joueur
        this.minimap.centerOn(this.player.x, this.player.y);

        // On met à jour la position de l'icône du joueur sur la minimap
        // this.minimap.playerMinimapIcon.setPosition(this.player.x, this.player.y);
  

    }

    dialog()
    {
        
    }
}

export default new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    pixelArt: true,
    antialias: false,
    autoRound: true,
    roundPixels: true,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            // debug: true
        }
    },
    scene: Game
})
