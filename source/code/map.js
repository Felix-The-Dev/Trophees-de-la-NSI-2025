import Phaser from '../lib/phaser.js'
import Player from './player.js'
import Character from './character.js'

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
        this.load.image('dialog-zone', '../assets/dialog.png');

        // Vérifiez si les ressources sont chargées
        this.load.on('complete', () => {
            console.log('All resources loaded');
        });
    }

    create()
    {
        // On crée la carte
        const map = this.make.tilemap({ key: 'map' });

        // On lui fournit le tilsert
        const tileset = map.addTilesetImage('tileset', 'tiles', 32, 32, 1, 2);

        // On crée les couches de la carte
        this.merLayer = map.createLayer('Mer', tileset).setScale(2).setDepth(-10);
        this.terre1Layer = map.createLayer('Terre 1', tileset).setScale(2).setDepth(-9);
        this.terre2Layer = map.createLayer('Terre 2', tileset).setScale(2).setDepth(-8);
        this.batimentsLayer = map.createLayer('Bâtiments', tileset).setScale(2).setDepth(-7);
        

        // On ajoute le joueur depuis sa classe dans player.js
        // this.player = this.physics.add.sprite(1000, 2100, 'player').setScale(1.5);
        // this.initial_player_speed = 300
        // this.add.existing(this.player);
        // this.physics.add.existing(this.player);
        // // Ajuster la taille du corps de collision
        // this.player.body.setSize(this.player.width*3, this.player.height * 1);
        // // Positionner le corps de collision au niveau des pieds
        // this.player.body.setOffset(-this.player.width, this.player.height*0.6);
        
        this.player = new Player(this, 1000, 2100, 'player')
        
        // On ajoute le PNJ
        this.axolotiti = new Character(this, 4500, 2150, 'axolotiti')
        
        // On ajoute les contrôles
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyZ = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
        this.keyQ = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        // dev options
        this.keySHIFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
        this.keyCTRL = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.CTRL);
        this.input.keyboard.on('keydown', function (event) { if (event.ctrlKey) {event.preventDefault();}}); // On empêche le navigateur de faire des raccourcis clavier avec la toucheCONTROL
        
        this.keySPACE = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.keyM = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M);
        this.keyMINUS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_SUBTRACT);
        this.keyPLUS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.NUMPAD_ADD);
        
        
        // Ajouter la collision avec la couche du monde
        this.terre1Layer.setCollision([-1], true);
        this.terre2Layer.setCollisionByProperty({collides:true}, true);
        this.physics.add.collider(this.player, this.terre1Layer);;
        this.physics.add.collider(this.player.interaction.body, this.terre2Layer);
        this.physics.add.collider(this.player.interaction.body, this.axolotiti);



        // this.terre1Layer.renderDebug(this.add.graphics());
        // this.player.setDebug(true, true, 0xff0000);

        // this.axolotiti.body.onOverlap()

        
        


        // On positionne la caméra pour qu'elle suive le joueur
        this.cameras.main.startFollow(this.player);

        // MINIMAP : https://www.youtube.com/watch?v=E5R3op1NUnY
        this.minimapVisibility = true

        this.minimapBorder = this.add.rectangle(
            this.scale.width - 212,
            8,
            205,
            205,
            0x6bf2f8
        ).setOrigin(0).setStrokeStyle(4, 0xffffff);

        this.minimapBorder.setScrollFactor(0);

        // this.dialogZone = this.add.image()

        this.minimapCamera = this.cameras
            .add(
                this.scale.width - 210, 
                10,
                200, 
                200, 
                false, 
                "minimap"
            )
            .setOrigin(0.5, 0.5)
            .setZoom(0.05)
        
            
        this.minimapCamera.ignore([this.player])
        this.minimapCamera.ignore([this.minimapBorder])

                
        this.playerMinimapIcon = this.add.circle(this.player.x, this.player.y, 60, 0xff0000, 1).setOrigin(0.5);

        
        this.cameras.main.ignore([this.playerMinimapIcon])
    }

    
    update()
    {
        
        // --- Courir ---

        if (this.keyCTRL.isDown) {
            this.player.speed = this.player.initial_speed*3
            this.player.walk_anim_speed = this.player.initial_walk_anim_speed * 2
            if (this.player.running == false) { // Lorsque l'état de course change
                this.player.anims.stop()
                this.player.running = true
            }
        }
        else{
            this.player.speed = this.player.initial_speed
            this.player.walk_anim_speed = this.player.initial_walk_anim_speed
            if (this.player.running == true) { // Lorsque l'état de course change
                this.player.anims.stop()
                this.player.running = false
            }
        }


        // ----- Mouvements du joueur   ----

        this.player.setVelocity(0); // On réinitialise la vélocité
        
        let anim;

        if (this.cursors.up.isDown || this.keyZ.isDown) {
            this.player.body.velocity.y -= this.player.speed
            anim = 'walk-up'
        } 
        else if (this.cursors.down.isDown || this.keyS.isDown) {
            this.player.body.velocity.y += this.player.speed
            anim = 'walk-down'
        }

        if (this.cursors.right.isDown || this.keyD.isDown) {
            this.player.body.velocity.x += this.player.speed
            anim = 'walk-right'
        }
        else if (this.cursors.left.isDown  || this.keyQ.isDown) {
            this.player.body.velocity.x -= this.player.speed
            anim = 'walk-left'
        }


        // Si le joueur est immobile, on stoppe les animations
        if (this.player.body.velocity.x == 0 && this.player.body.velocity.y == 0){
           this.player.anims.stop();
        }
        else{ // Sinon on joue son animation de marche
            this.playerMinimapIcon.setPosition(this.player.x, this.player.y) // Si le player bouge, on bouge aussi son marqueur sur la minimap
            this.player.anims.play({ key: anim, frameRate: this.player.walk_anim_speed }, true); // animation de marche
        }


        // ----- Gestion des collisions ----
        this.player.interaction.body.x = this.player.x, 
        this.player.interaction.body.y = this.player.y
        

        // ---- Profondeur du joueur en fonction de sa position ----
        let foregroundTiles = [33,  15, 16, 35, 36,  18, 19, 38, 39,  73,   137, 138, 139,   242, 261, 262, 263, 281, 282, 283, 301, 302, 303]
        if (foregroundTiles.includes(this.terre2Layer.getTileAtWorldXY(this.player.x, this.player.y, true).index-1)){
            this.player.setDepth(-8.5)
        }
        else{
            typeof (15)
            this.player.setDepth(0)
        }


        // --- Minimap ---

        // On s'assure que la minimap reste centrée sur le joueur
        this.minimapCamera.centerOn(this.player.x, this.player.y);

        if (this.keyM.isDown){
            this.minimapVisibility = !this.minimapVisibility
        }
        if (this.minimapVisibility){
            this.minimapCamera.setVisible(true)
            this.minimapBorder.setVisible(true)
            this.playerMinimapIcon.setVisible(true)
        }
        else{
            this.minimapCamera.setVisible(false)
            this.minimapBorder.setVisible(false)
            this.playerMinimapIcon.setVisible(false)
        }
        
        // Mettre à jour la position de l'icône du joueur sur la minimap
        this.playerMinimapIcon.setPosition(this.player.x, this.player.y);

        // Ajuster le zoom de la minimap ou de l'écran principal par le player
        if (this.keyPLUS.isDown) {
            if (this.keySHIFT.isDown){
                console.log("Zoom de la caméra principale")
                this.cameras.main.zoom += 0.01; // Diminuer le zoom de la caméra principale
            }
            else{
                console.log("Zoom de la minimap")
                this.minimapCamera.zoom += 0.01; // Augmenter le zoom de la minimap
            }
        }
        if (this.keyMINUS.isDown) {
            if (this.keySHIFT.isDown){
                console.log("Dézoom de la caméra principale")
                this.cameras.main.zoom -= 0.01; // Diminuer le zoom de la caméra principale
            }
            else{
                console.log("Dézoom de la minimap")
                this.minimapCamera.zoom -= 0.01; // Diminuer le zoom de la minimap
            }
        }
        // Limiter le zoom pour éviter des valeurs extrêmes
        this.minimapCamera.zoom = Phaser.Math.Clamp(this.minimapCamera.zoom, 0.01, 0.5);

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
            debug: true
        }
    },
    scene: Game
})
