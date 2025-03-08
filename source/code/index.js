activetimeouts = 0


/**
* Fonction qui crée les évennements pour affihcer lettre par lettre un texte
*/
function letter_by_letter(classname=".letter_by_letter", speed=100, on_end=false) 
{
    let delay = speed,
            delay_start = 0,
            contents,
            letters;

    document.querySelectorAll(classname).forEach(function (elem) {
        contents = elem.textContent.trim();
        elem.textContent = "";
        letters = contents.split("");
        elem.style.visibility = 'visible';

        letters.forEach(function (letter, index_1) {
            activetimeouts ++
            setTimeout(function () {

                // lorsque le chrono pour chaque lettre se termine
                activetimeouts --

                if (on_end != false && activetimeouts == 0){
                    // lorsque toutes les lettres ont été affichées
                    console.log("Lettre par lettre affichée !")
                    on_end() // On execute une potentielle fonction passée en paramètre
                }
                elem.textContent += letter;

            }, delay_start + delay * index_1);
        });    
        delay_start += delay * letters.length;
    });
}


/**
* Fonction qui affiche le popup lettre par lettre
*/
function print_datas() {
    
    var popupName = document.getElementById("popupName")
    var popupAge = document.getElementById("popupAge")
    var popupColor = document.getElementById("popupColor")
    var popupIntelligence = document.getElementById("popupIntelligence")

    var inputName = document.getElementById("inputName")
    var inputAge = document.getElementById("inputAge")
    var inputColor = document.getElementById("inputColor")
    var inputIntelligence = document.getElementById("inputIntelligence")
        
    if (inputName.value != ""){
        console.log("data_printed")

        // On fait apparaître le popup    
        var popup = document.getElementById("popup")
        popup.style.visibility = "visible";

        // On y rentre les données entrées

        popupName.innerHTML = inputName.value
        popupAge.innerHTML = inputAge.value
        if (inputAge.value == ""){popupAge.innerHTML="??"}
        popupColor.innerHTML = inputColor.value
        popupIntelligence.innerHTML = inputIntelligence.value

        var yes_button = document.getElementById("yes_verify")
        var no_button = document.getElementById("no_verify")
        // On modifie les boutons en fonction de la note d'intelligence que s'auto donne le joueur
        if (inputIntelligence.value > 7) {
            yes_button.innerHTML = "Oui, pourquoi pas !"
            no_button.innerHTML = "Non, je n'ai pas besoin de test pour savoir que je suis un génie !"
        }
        else if (inputIntelligence.value < 3) {
            yes_button.innerHTML = "Oui, même si c'est sans doute peine perdu"
            no_button.innerHTML = "Non, j'ai trop peur de l'humiliation"
        }
        else {
            yes_button.innerHTML = "Oui"
            no_button.innerHTML = "Non"
        }





        letter_by_letter(".letter_by_letter", 50, on_end=function () {
            setTimeout(function () {
                glitch_popup_in()
                
                setTimeout(function () {
                    glitch_popup_out()
                }, 200)

                letter_by_letter(".letter_by_letter2", 150, on_end=function () {
                    setTimeout(function () {
                        
                        buttons_do_you_want_to_check = document.getElementById('buttons_do_you_want_to_check')
                        buttons_do_you_want_to_check.style.visibility="visible"

                    }, 500)
                })

            }, 2000)
        })
        
    }
    else{
        alert("Remplissez les champs")
    }
}






function sync_range() {
        var inputIntelligence = document.getElementById("inputIntelligence")
        var labelIntelligence = document.getElementById("labelIntelligence")
        labelIntelligence.innerHTML = inputIntelligence.value + "/10"
        
}
function glitch_popup_in() {
    popup = document.getElementById("popup") 
    popup.className = "div_glitch";
}
function glitch_popup_out() {
    popup = document.getElementById("popup") 
    popup.className = ""
}





/**
* Executer lorsque le joueur clique sur le oui final
*/
function yes_pressed() {

    datas = get_datas();
    datas["userFirstChoice"] = true // On ajoute aux données le choix de l'utilisateur
    sendData(datas, "register_player.py");
    window.location.href = "map.py";
}

/**
* Executer lorsque le joueur clique sur le non final
*/
function no_pressed() {
    document.getElementById("shadow_if_no").style.display = "block"

    setTimeout(() => {
        
        document.querySelector('body').className = 'background_glitch'
        popup = document.getElementById("popup")
        popup.className = "div_very_glitched";

        // On duplique 10 fois les popups (gros effet glitch ^^ )
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                another_popup = popup.cloneNode(true)
                another_popup.style.top = Math.floor(Math.random() * 100-20).toString()+"%"
                another_popup.style.left = Math.floor(Math.random() * 100-20).toString()+"%"
                document.querySelector('body').appendChild(another_popup)
                console.log(Math.floor(Math.random() * 100))
                console.log(another_popup.style.left)
            }, i*100);
        }

        
        document.getElementById('shadow_if_no').className = "shadow_you_have_no_choice" // Fait apparaitre le "Crois-tu avoir le choix ???"
        setTimeout(() => {


            datas = get_datas();
            datas["userFirstChoice"] = false // On ajoute aux données le choix de l'utilisateur (oui ou non vérifier cette note d'intelligence = joueur au jeu)
            sendData(datas, "register_player.py");
            window.location.href = "map.py";


        }, 5000);
    
    }, 1000);

}



/**
 * Fonction qui récupère les données entrées par l'utilisateur
 */
function get_datas() {
    var inputName = document.getElementById("inputName")
    var inputAge = document.getElementById("inputAge")
    
    // on récupère le bouton radio coché "e ou non"
    let inputE = document.querySelectorAll('e')
    let e = ""
    for (let i = 0; i < inputE.length; i++) {
        if (inputE[i].checked) {
            e = inputE[i].value
            break
        }
    }

    // On récupère la date d'envoie.
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Les mois sont indexés à partir de 0
    const year = now.getFullYear();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    date =  `${day}/${month}/${year} ${hours}:${minutes} ${seconds}s`;

    var inputColor = document.getElementById("inputColor")
    var inputIntelligence = document.getElementById("inputIntelligence")
    datas = {
        "userName": inputName.value,
        "Date":date,
        "userAge": inputAge.value,
        "e": e,
        "userFavoriteColor": inputColor.value,
        "userIntelligence": inputIntelligence.value
    }
    console.log(datas)
    return datas
}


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
// function sendData(data, traitement) {
//     /**
//      * Envoie les données fournies à une prochaine page traitement en post et effectue la redirection
//      */
//     const XHR = new XMLHttpRequest();
//     const FD = new FormData();
  
//     // On inscrit les données dans l'objet FormData
//     for (const [name, value] of Object.entries(data)) {
//       FD.append(name, value);
//     }
  
//     // On définit ce qui se produit lorsque les données sont bien envoyées
//     XHR.addEventListener("load", (event) => {
//       alert("Les données ont été envoyées et la réponse chargée.");
//     });
  
//     // On définit ce qui se produit en cas d'erreur
//     XHR.addEventListener("error", (event) => {
//       alert("Une erreur est survenue.");
//     });
  
//     // On prépare la requête
//     XHR.open("POST", traitement);
  
//     // On envoie l'objet FormData : les en-têtes HTTP sontparamétrés automatiquement
//     XHR.send(FD);
//   }

//  sendData(get_datas(), "map.py");



