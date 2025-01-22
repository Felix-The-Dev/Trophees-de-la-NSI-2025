
// var config = {
//     type: Phaser.AUTO,
//     width: 800,
//     height: 600,
//     physics: {
//         default: 'arcade',
//         arcade: {
//             gravity: { y: 0 },
//             debug: false
//         }
//     },
//     scene: {
//         preload: preload,
//         create: create,
//         update: update
//     }
// };

// var game = new Phaser.Game(config);
// var player;
// var cursors;

// function preload() {
//     // Chargez l'image du personnage
//     this.load.image('player', "assets/cat.png");
//     // Chargez l'image de la carte
//     this.load.image('map', 'assets/map.png');
// }

// function create() {
//     // Ajoutez la carte
//     this.add.image(400, 300, 'map');

//     // Créez le personnage
//     player = this.physics.add.sprite(100, 450, 'player');

//     // Ajoutez des collisions avec les bords de la carte
//     player.setCollideWorldBounds(true);

//     // Ajoutez les touches de direction
//     cursors = this.input.keyboard.createCursorKeys();
// }

// function update() {
//     // Réinitialisez la vélocité du personnage
//     player.setVelocity(0);

//     // Déplacez le personnage en fonction des touches de direction
//     if (cursors.left.isDown) {
//         player.setVelocityX(-160);
//     } else if (cursors.right.isDown) {
//         player.setVelocityX(160);
//     }

//     if (cursors.up.isDown) {
//         player.setVelocityY(-160);
//     } else if (cursors.down.isDown) {
//         player.setVelocityY(160);
//     }
// }
alert("JS présent")
element = document.getElementById("noJS")
element.styles.color = "rgb(240, 255, 255)"