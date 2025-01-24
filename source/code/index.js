activetimeouts = 0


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

        
        // On modifie les boutons en fonction de la note d'intelligence que s'auto donne le joueur
        button_yes = "Oui"
        button_no = "Non"
        if (inputIntelligence.value > 7) {
            button_yes = "Oui, pourquoi pas"
            button_no = "Non, je n'ai pas besoin de test pour savoir que je suis un génie"
        }
        else if (inputIntelligence.value < 3) {
            button_yes = "Oui, même si c'est sans doute peine perdu"
            button_no = "Non, j'ai trop peur de l'humiliation'"
        }





        letter_by_letter(".letter_by_letter", 50, on_end=function () {
            setTimeout(function () {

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
        console.log("data_printed")
        var inputIntelligence = document.getElementById("inputIntelligence")
        var labelIntelligence = document.getElementById("labelIntelligence")
        labelIntelligence.innerHTML = inputIntelligence.value + "/10"
        
}
function glitch_popup_in() {
    popup = document.getElementById("popup") 
    popup.className = "glitch-popup";
}
function glitch_popup_out() {
    popup = document.getElementById("popup") 
    popup.className = ""
}