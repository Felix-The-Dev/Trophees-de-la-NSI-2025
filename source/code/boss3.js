function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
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

class QuestionsManager {
    constructor() {
        this.availableQuestions = this.getQuestions()
        this.loadNewQuestion()
        this.state = "answering"
        
    }
    
    getQuestions() {
        const raw_questions = document.getElementById("questions").innerText;
        return JSON.parse(raw_questions)
    }
    
    verifChoice(choosenChoice) {
        if (this.state != "seeing_answer") {
            this.state = "seeing_answer"
            
            const progressBarUnits = document.querySelectorAll('#progress_bar *')
            const choices = document.querySelectorAll('#choices *')
            
            let isGoodAnwer;
            if (choosenChoice.toString() == this.goodAnswer) {
                isGoodAnwer = true
            }
            else{
                console.log(choosenChoice.toString(), " != ", this.goodAnswer)
                isGoodAnwer = false
            }
            
            

            // On ajoute une unitée rouge ou verte à la barre de progrès des 10 questions du niveau
            for (let i = 0; i < progressBarUnits.length; i++) {
                const unit = progressBarUnits[i];

                if (!unit.classList.contains("unit-activated")){
                    unit.classList.add("unit-activated")
                    if (isGoodAnwer) {
                        unit.classList.add("successed-question")
                    }
                    else{
                        unit.classList.add("failed-question")
                    }
                    break;
                }
            }

            // On change la couleur des boutons en fonction de la réponse donnée et on les désactive pour les empêcher de changer d'apparence            
            for (let i = 0; i < choices.length; i++) {
                const choice = choices[i];
                choice.classList.remove("activated")

                if (choice.id == `choice${this.goodAnswer}`){
                    choice.classList.remove("bad_answer")
                    choice.classList.add("good_answer")
                }
                else if (choice.id == `choice${choosenChoice}`){
                    choice.classList.remove("good_answer")
                    choice.classList.add("bad_answer")
                }  
                else{
                    choice.classList.remove("bad_answer")
                    choice.classList.remove("good_answer")
                }
                
            }


            let win_reactions = ["Bravo !", "Bien joué !", "Bonne réponse !"]
            let loose_reactions = ["Dommage !", "Mauvaise réponse !", "Raté !"]

            document.getElementById("explications").classList.add("visible")
            if (isGoodAnwer) {
                document.getElementById("explications").querySelector("h2").innerText = win_reactions[getRandom(0, win_reactions.length-1)]
                document.getElementById("explications").classList.add("good_answer")
                document.getElementById("explications").classList.remove("bad_answer")
            }
            else{
                document.getElementById("explications").querySelector("h2").innerText = loose_reactions[getRandom(0, loose_reactions.length-1)]
                document.getElementById("explications").classList.add("bad_answer")
                document.getElementById("explications").classList.remove("good_answer")
            }            
        }
    }
    
    loadNewQuestion(){
        this.state = "answering";


        [this.currentQuestion, this.currentQuestionKey] = getRandomInDictionnary(this.availableQuestions, true);
        delete this.availableQuestions[this.currentQuestionKey];
        
        document.getElementById("question").innerText = this.currentQuestion["question"]
        
        if (this.currentQuestion["image"] != "undefined") {
            document.getElementById("main_image").src = this.currentQuestion["image"]
        }
        else{
            document.getElementById("main_image").style.display = "none"
        }

        if (this.currentQuestion["explications"] != "undefined"){
            document.getElementById("explications").querySelector("p").innerText = this.currentQuestion["explications"]
        }
        else{
            document.getElementById("explications").querySelector("p").innerText = ""
        }


        for (let i = 1; i <= 4; i++) {
            document.getElementById(`choice${i}_text`).innerText = this.currentQuestion["propositions"][i.toString()]["text"]
            if (this.currentQuestion["propositions"][i.toString()]["image"] != "undefined") {
                document.getElementById(`choice${i}_image`).src = this.currentQuestion["propositions"][i.toString()]["image"]
            }
            else{
                document.getElementById(`choice${i}_image`).style.display = "none"
            }
        }
        this.goodAnswer = this.currentQuestion["goodAnswer"]

        // On remet les boutons dans leur état initial
        const choices = document.querySelectorAll('#choices *')
        for (let i = 0; i < choices.length; i++) {
            const choice = choices[i];
            choice.classList.add("activated")
            choice.classList.remove("bad_answer")
            choice.classList.remove("good_answer")
        }
        // On enlève le texte des explications
        document.getElementById("explications").classList.remove("visible")

    }
     
}


/**
* Fonction qui envoie les datas fournies sur le serveur.
* @param {Object} data - Les données sous forme d'un dictionnaire
* @param {String} traitement_page - La page de traitement sur le serveur
*/
function sendData(data, traitement_page) {
    console.log("send datas !")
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



