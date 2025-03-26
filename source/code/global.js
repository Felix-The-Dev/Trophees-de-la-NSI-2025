/**
* Fonction qui envoie les datas fournies sur le serveur.
* @param {Object} data - Les données sous forme d'un dictionnaire
* @param {String} traitement_page - La page de traitement sur le serveur
*/
function sendData(data, traitement_page, reload=false) {
    // Convertir le dictionnaire en une chaîne de requête
    const formBody = new URLSearchParams();
    for (const key in data) {
        if (data.hasOwnProperty(key)) {
            formBody.append(key, data[key]);
        }
    }

    // Envoyer les données à l'URL spécifiée
    fetch(traitement_page, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("La réponse n'est pas OK");
        }

        if (reload){
            window.location.reload()
        }
    })
    .catch(error => {
        console.error("Erreur :", error);
    });
}


/**
* Fonction qui renvoie un nombre aléatoire entre les bornes passées
*/
function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
* Fonction qui renvoie un objet aléatoire dans le disctionnaire passé
*/
function getRandomInDictionnary(dictionnaire, getKey=false) {
    var keys = Object.keys(dictionnaire);
    var randomKey = keys[Math.floor(Math.random() * keys.length)];
    
    if (getKey) {
        return [dictionnaire[randomKey], randomKey];
    }
    else{
        return dictionnaire[randomKey];
    }
}











// if (document.getElementById("canvas1")){
// seting up canvas //
const canvas = document.getElementById("canvas1");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let ctx = canvas.getContext("2d");

var smokeArray = []

function SmokeCircle(x,y,radius,volX,volY,alphaValue,R,G,B){
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.volX = volX;
    this.volY = volY;
    this.R = R;
    this.G = G;
    this.B = B;
    this.alphaValue = alphaValue;
    this.erase = false;

    this.draw = function(){
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + this.R + ',' + this.G + ',' + this.B + ',' + this.alphaValue + ")";
        ctx.arc(this.x,this.y,this.radius,Math.PI * 2, 0, false);
        ctx.fill();
    }
    this.update = function(){

        this.alphaValue -= 0.02;
        
        if(this.alphaValue == 0 || this.alphaValue < 0){
            this.erase = true;
        }

        if(this.volX > 0){
            this.volX -= 0.1;
        } else if(this.volX < 0){
            this.volX += 0.1;
        }
        if(this.volY > 0){
            this.volY -= 0.1;
        } else if(this.volY < 0){
            this.volY += 0.1;
        }
        

        this.x += this.volX;
        this.y -= this.volY;
        this.draw();
    }
    this.update();
    
}

// fonction qui défini une rockett de feu d'artifice
function Rocket(x,y,width,height,yVol,R,G,B){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.yVol = yVol;
    this.R = R;
    this.G = G;
    this.B = B;
    this.boom = false;

    this.draw = function(){
        ctx.fillStyle = "rgb(" + this.R + ',' + this.G + ',' + this.B + ")";
        ctx.fillRect(this.x,this.y,this.width,this.height);
    }
    this.update = function(){
        this.y -= this.yVol;
        if(this.y < Math.random()*5000 -4600 /*+ Math.floor(Math.random() * 100)*/){
            this.boom = true;
            var boomSound = new Audio();
            boomSound.src = "";
            boomSound.volume = 0.5;
            boomSound.play();

            for(var i = 0; i < 30; i++){
                var radius = Math.floor(Math.random() * 15);     ///  Note de Félix: ICI pour
                                                                // changer la taille du feu d'artifice
                var volXSwitch = Math.floor(Math.random() * 2);
                var volYSwitch = Math.floor(Math.random() * 2);
                var vol = {x: undefined, y: undefined};
                // changer la distance à laquelle les projectile vont
                if(volXSwitch == 0){
                    vol.x = Math.floor(Math.random() * 3) + 2;
                } else {
                    vol.x = Math.floor(Math.random() * -3) + -2;
                }
                if(volYSwitch == 0){
                    vol.y = Math.floor(Math.random() * 4) + 1.5;
                } else {
                    vol.y = Math.floor(Math.random() * -4) + -1.5;
                }
                var yVol = (Math.random() * 3) + 2.5;
                smokeArray.push(new SmokeCircle(
                    this.x,
                    this.y,
                    radius,
                    vol.x,
                    vol.y,
                    0.7,  // changer la vitesse de disparition des projectiles
                    this.R,
                    this.G,
                    this.B
                    ));
            }
            rocketArray.push(new Rocket(
                Math.random() * canvas.width,
                canvas.height,
                (Math.random() * 2) + 3, // changer la largeur du projectile
                (Math.random() * 5) + 5, // changer la hauteur du projectile
                (Math.random() * 6) + 4, // G enlevé
                Math.floor(Math.random() * 255),
                Math.floor(Math.random() * 255),
                Math.floor(Math.random() * 255)

            ));
        }
        this.draw();
    }
    this.update();
}

// Fonction qui définit les feux d'artifice
function Firework(){
    var rocketArray = [];
    

    for(var j = 0; j < 50; j++){
        var x = Math.random() * canvas.width;
        var y = canvas.height;
        var width = (Math.random() * 2) + 3;
        var height = (Math.random() * 5) + 5;
        var yVol = (Math.random() * 6) + 4;
        var R = Math.floor(Math.random() * 255);
        var G = Math.floor(Math.random() * 255);
        var B = Math.floor(Math.random() * 255);

        rocketArray.push(new Rocket(x,y,width,height,yVol,R,G,B));
    }

    function animateLoop(){
        requestAnimationFrame(animateLoop);
        ctx.clearRect(0,0,canvas.width,canvas.height)
        for(var i = 0; i < smokeArray.length; i++){
            smokeArray[i].update();
        }
        for(var j = 0; j < rocketArray.length; j++){
            rocketArray[j].update();
        }
        rocketArray = rocketArray.filter(object => !object.boom);
        smokeArray = smokeArray.filter(object => !object.erase);
    }
    animateLoop();
    smokeArray = []
    
    window.addEventListener("resize", function(){
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });    
}

/*
canvas.className = "Hide";
function Firework(time){
    canvas.className = "unHide";
    setTimeout(function(){
        canvas.className = "Hide";
    },time*1000);
}
*/











// Si tu veux, je te donne des exemples, mm.. le pre essayer de trouver
