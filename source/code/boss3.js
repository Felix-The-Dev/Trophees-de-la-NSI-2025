/**
* Fonction qui envoie les datas fournies sur le serveur.
* @param {Object} data - Les données sous forme d'un dictionnaire
* @param {String} traitement_page - La page de traitement sur le serveur
*/
function sendData(data, traitement_page) {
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
}