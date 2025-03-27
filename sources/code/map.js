import Phaser from '../lib/phaser.js'
import Player from './mapComponents/player.js'
import Character from './mapComponents/character.js'
import Minimap from './mapComponents/minimap.js';
import DialogBox from './mapComponents/dialog_box.js';
import KeybordManager from './mapComponents/keybord_manager.js';

export class Game extends Phaser.Scene{
    /**
     * Scene du jeu représentant la carte
    */
    constructor()
    {
        super('game')
    }
    preload()
    {
        // Charger les tuiles de la carte
        this.load.image('tiles', '../assets/tiles/tileset-image.png');
        // Charger la carte
        this.load.tilemapTiledJSON('map', '../assets/tiles/carte.json');

        // Charger le sprite du joueur
        this.load.spritesheet('player', '../assets/sprites/player-sprite.png', { frameWidth: 30, frameHeight: 52, spacing: 2, margin: 1});
        
        // Charger le sprite des pnjs
        this.load.spritesheet('axolotiti', '../assets/sprites/axolotiti-sprite.png', { frameWidth: 40, frameHeight: 44, spacing: 2, margin: 1});
        this.load.spritesheet('livia', '../assets/sprites/livia-sprite.png', { frameWidth: 46, frameHeight: 68, spacing: 2, margin: 1});
        this.load.spritesheet('platon', '../assets/sprites/platon-sprite.png', { frameWidth: 43, frameHeight: 65, spacing: 2, margin: 1});
        this.load.spritesheet('gustin', '../assets/sprites/gustin-sprite.png', { frameWidth: 38, frameHeight: 40, spacing: 2, margin: 1});
        this.load.spritesheet('felix', '../assets/sprites/felix-sprite.png', { frameWidth: 28, frameHeight: 38, spacing: 2, margin: 1});
        this.load.spritesheet('buisson', '../assets/sprites/buisson-sprite.png', { frameWidth: 66, frameHeight: 64, spacing: 2, margin: 1});
        
        // Charger l'image de la boite de dialogue
        this.load.image('dialog-box', '../assets/UI/dialog-box.png');
        this.load.image('name-scroll', '../assets/UI/name-scroll.png');
        this.load.image('dialog-bubble', '../assets/dialog-bubble.png');

        this.load.image('pixeledFont', 'assets/fonts/PixelGameFont.ttf');


        // Vérifier si les ressources sont chargées
        this.load.on('complete', () => {
            console.info('All resources loaded');
        });
    }

    create()
    {

        // ----- Contrôles -----
        this.keybord_manager = new KeybordManager(this)
        this.keybord_manager.loadControls()

        // ----- Carte, Layers et Tilesets -----

        // On crée la carte
        const map = this.make.tilemap({ key: 'map' });

        // On lui fournit le tilsert
        const tileset = map.addTilesetImage('tileset', 'tiles', 32, 32, 1, 2);

        // On crée les couches de la carte
        this.merLayer = map.createLayer('Mer', tileset).setScale(2).setDepth(-10);
        this.terreLayer = map.createLayer('Terre', tileset).setScale(2).setDepth(-9);
        this.etage1MontagneLayer = map.createLayer('Montagne étage 1', tileset).setScale(2).setDepth(-9);
        this.etage2MontagneLayer = map.createLayer('Montagne étage 2', tileset).setScale(2).setDepth(-9);
        this.etage3MontagneLayer = map.createLayer('Montagne étage 3', tileset).setScale(2).setDepth(-9);
        this.etage4MontagneLayer = map.createLayer('Montagne étage 4', tileset).setScale(2).setDepth(-9);
        this.vegetationLayer = map.createLayer('Végétation basse', tileset).setScale(2).setDepth(-8);
        this.buildings1Layer = map.createLayer('Bâtiments et Arbres niveau 1', tileset).setScale(2).setDepth(-7);
        this.buildings2Layer = map.createLayer('Bâtiments et Arbres niveau 2', tileset).setScale(2).setDepth(-7);

        // ----- Joueur et Personnages -----
        
        // On ajoute le joueur depuis sa classe dans player.js
        const player_positionx = parseInt(document.getElementById("player-positionx").innerText)
        const player_positiony = parseInt(document.getElementById("player-positiony").innerText)
        this.player = new Player(this, player_positionx, player_positiony, 'player')

        // On positionne la caméra principale pour qu'elle suive le joueur
        this.cameras.main.startFollow(this.player);
        

        // On ajoute les PNJs
        this.axolotiti = new Character(this, 5028, 3144, 'axolotiti', 'axolotiti', 'axolotiti.json')
        
        this.livia = new Character(this, 12319, 6244, 'Livia Des Fontaines', 'livia', 'livia.json')

        this.platon = new Character(this, 5007, 5743, 'Platon', 'platon', 'platon.json')

        this.gustin = new Character(this, 8281, 8558, 'Gustin', 'gustin', 'gustin.json')

        this.felix = new Character(this, 7583, 2663, 'Félix', 'felix', 'felix.json')

        this.buisson = new Character(this, 8138, 6390, 'Buisson', 'buisson', 'buisson-without-shears.json', false)
        
        this.characters = [this.axolotiti, this.livia, this.gustin, this.felix, this.platon, this.buisson]

        // ------ Collisions ------
        // Ajouter la collision avec la couche du monde
        this.terreLayer.setCollisionByProperty({collides:true}, true);
        this.vegetationLayer.setCollisionByProperty({collides:true}, true);
        this.etage1MontagneLayer.setCollisionByProperty({collides:true}, true);
        this.etage2MontagneLayer.setCollisionByProperty({collides:true}, true);
        this.etage3MontagneLayer.setCollisionByProperty({collides:true}, true);
        this.etage4MontagneLayer.setCollisionByProperty({collides:true}, true);
        this.buildings1Layer.setCollisionByProperty({collides:true}, true);
        this.buildings2Layer.setCollisionByProperty({collides:true}, true);

        this.matter.world.convertTilemapLayer(this.terreLayer);
        this.matter.world.convertTilemapLayer(this.vegetationLayer);
        this.matter.world.convertTilemapLayer(this.etage1MontagneLayer);
        this.matter.world.convertTilemapLayer(this.etage2MontagneLayer);
        this.matter.world.convertTilemapLayer(this.etage3MontagneLayer);
        this.matter.world.convertTilemapLayer(this.etage4MontagneLayer);
        this.matter.world.convertTilemapLayer(this.buildings1Layer);
        this.matter.world.convertTilemapLayer(this.buildings2Layer);


        // this.physics.add.collider(this.player, this.terreLayer);;
        // this.physics.add.collider(this.player.physical.body, this.vegetationLayer);
        // this.physics.add.collider(this.player.physical.body, this.axolotiti);

        // Détectez les chevauchements
        this.matter.world.on('collisionstart', (event, bodyA, bodyB) => {
            if (bodyA.gameObject === this.player.interaction && this.characters.includes(bodyB.gameObject)) {
                this.player.interaction_possible = true;

                
                this.player.character_to_interact = bodyB.gameObject
                this.player.character_to_interact.setStatic(true)
                this.player.character_to_interact.currentlyInteracting = true
            }
            
        });
    
        this.matter.world.on('collisionend', (event, bodyA, bodyB) => {
            if (bodyA.gameObject === this.player.interaction && this.characters.includes(bodyB.gameObject)) {
                this.player.interaction_possible = false;
                if (this.player.character_to_interact != undefined){
                    if (this.player.character_to_interact.doRoaming){
                        this.player.character_to_interact.setStatic(false)
                    }
                    this.player.character_to_interact.currentlyInteracting = false
                }
            }
        });

        // this.physics.add.overlap(this.player.interaction, this.axolotiti, (player, axolotiti) => {
        //     this.player.interaction_possible = true
        //     this.player.character_to_interact = axolotiti
        // }, null, this)

        // this.vegetationLayer.renderDebug(this.add.graphics());
        // this.player.setDebug(true, true, 0xff0000);


        this.movingIndication = this.add.text(20, 20, `ZQSD ou flèches pour se déplacer`, { font: "20px calibri", fill: "white", align:"left" }).setOrigin(0).setScrollFactor(0).setVisible(true)
        
        this.time.delayedCall(3000, ()=>{ 
            // this.movingIndication.setVisible(false)
            this.tweens.add({
                targets: this.movingIndication,
                x: -this.movingIndication.width*1.25, // Largeur finale
                duration: 2000, // Durée de l'animation en millisecondes
                ease: 'Power2', // Type d'interpolation
                yoyo: false, // Faire l'animation inverse après la premières
            });
        }, [], this)
        

        this.interactIndication = this.add.text(20, 40, `[Espace] pour interagir`, { font: "20px calibri", fill: "white", align:"left" }).setOrigin(0).setScrollFactor(0).setVisible(false)





        // ------ MINIMAP ------ :
        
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



        // ------ BOITE DE DIALOGUE ------ :

        this.dialog_box = new DialogBox(this, this.scale.width/2, this.scale.height-10, "dialog-box")

        this.player.dialog_bubble = this.add.image(this.player.x, this.player.y, "dialog-bubble").setOrigin(0).setScale(0.05).setVisible(false);
        



        // Toutes les 3s on enregistre la position du player
        var postionTimer = this.time.addEvent({
            delay: 3000, // ms
            callback: function () { 
                // Ici vous pouvez écrire la fonction que vous voulez exécuter
                sendData({action:'map.py', userPositionX:this.player.x, userPositionY: this.player.y}, 'savePlayerPosition.py');
            },
            callbackScope: this,
            loop: true
        });


    } 
    
    update()
    { 
        
        // ----- Mouvemens et Interactions du joueur ----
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

        if (this.player.interaction_possible && !this.dialog_box.all_displayed){
            this.interactIndication.setVisible(true)
        }
        else{
            this.interactIndication.setVisible(false)
        }


        // ----- Mouvemens et Interactions des personnages ----
        for (let i = 0; i < this.characters.length; i++) {
            const character = this.characters[i];
            if (character.doRoaming){
                character.roamFreely()
            }
        }



        // ----- Boite de dialogue ----
        this.dialog_box.updateInterface() 

        // ----- Gestion des collisions ----
        // this.physics.collide(this.player, this.vegetationLayer);
        // this.physics.collide(this.player, this.terreLayer);
        // this.physics.collide(this.player, this.buildings1Layer);
        // this.physics.collide(this.player, this.buildings2Layer);
        
        
        // ---- Profondeur du joueur par rapport aux tuiles en fonction de sa position ----
        let foregroundTiles = [33,  15, 16, 35, 36,  18, 19, 38, 39,  73,   137, 138, 139,   233,234,235 ,242, 261, 262, 263, 281, 282, 283, 301, 302, 303]
        if (foregroundTiles.includes(this.buildings1Layer.getTileAtWorldXY(this.player.x, this.player.y, true).index-1) || foregroundTiles.includes(this.buildings2Layer.getTileAtWorldXY(this.player.x, this.player.y, true).index-1)){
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
        this.minimap.coordinatesIndication.text = `x: ${Math.round(this.player.x)} ; y: ${Math.round(this.player.y)}`
  

    }

    changePage(page)
    {

        this.white_layer = this.add.rectangle(0, 0, this.scale.gameSize.width, this.scale.gameSize.height, 0xffffff)
            .setOrigin(0)
            .setScrollFactor(0)
            .setVisible(true)
            .setDepth(100)
            .setAlpha(0); // Le rectangle est initialement transparent
            
        console.log("changing page to", page)

        this.minimap.switchVisibility(false) // On cache la minimap qui est une caméra et donc qui n'est pas considérée comme un objet et apparait toujours devant

        this.tweens.add({
            targets: this.white_layer,
            alpha: 1, // Augmenter l'opacité à 1 (complètement opaque)
            duration: 1000, // Durée de l'effet en millisecondes
            ease: 'Linear',
            onComplete: () => {
                // Changer de page après effet
                window.location.href = page;
            }
        });
    }
}

export default new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game', // ID du div parent
    width: 1000,
    height: 750,
    pixelArt: true,
    antialias: false,
    autoRound: true,
    roundPixels: true,
    physics: {
        default: 'matter',
        matter: {
            gravity: { y: 0, x:0 },
            // debug: true
        }
    },
    scene: Game
})
