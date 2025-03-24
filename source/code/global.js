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