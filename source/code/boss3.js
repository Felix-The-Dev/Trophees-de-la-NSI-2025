// -----------------------------Page d'accueil -----------------------










// ---------------------------------In game ------------------------

class QuestionsManager {
    constructor() {
        this.availableQuestions = this.getQuestions()
        this.currentLevel = parseInt(document.getElementById("level_num").innerText)
        this.questionNumber = 0
        this.lostQuestionsNumber = 0
        this.maxQuestionNumberByLevel = 10
        
        console.log("this.availableQuestions = ",this.availableQuestions)
        // On détermine le nombre de questions maximal à poser pour ce niveau 10 ou moins si on dispose de moins de questions
        this.maxQuestionNumberForThisLevel = this.maxQuestionNumberByLevel
        if (Object.keys(this.availableQuestions).length < this.maxQuestionNumberByLevel) {
            this.maxQuestionNumberForThisLevel = Object.keys(this.availableQuestions).length
        }

        this.loadNewQuestion()
        this.state = "answering"

        // On ajoute un event listener sur les boutons de choix
        const choices = document.getElementById('choices').children
        for (let i = 0; i < choices.length; i++) {
            const choice = choices[i];
            choice.addEventListener("click", () => {
                this.verifChoice(i+1)
            })
        }

        this.nextQuestionButtonOnclickFunction = () => {
            this.loadNewQuestion()
        }   
        document.getElementById("next_question_button").addEventListener("click", this.nextQuestionButtonOnclickFunction)
        this.retryButtonOnclickFunction = () => {
            this.retry()
        } 
        document.getElementById("retry_button").addEventListener("click", this.retryButtonOnclickFunction)
        
        console.log("nombre de questions pour ce niveau : ",Object.keys(this.getQuestions()).length)
        // On crée le bon nombre de units dans la barre de progrès en fonction du nombre de questions
        const progressBar = document.getElementById("progress_bar")
        for (let i = 0; i < this.maxQuestionNumberForThisLevel; i++) {
            // On ne posera pas plus de 10 questions par niveau
            const unit = document.createElement("div")
            unit.classList.add("unit")
            unit.id = `"unit${i+1}`
            if (i == 0) {
                unit.classList.add("first_unit")
            }
            else if (i >= this.maxQuestionNumberForThisLevel-1) {
                unit.classList.add("last_unit")
            }
            progressBar.appendChild(unit)
        }
    }
    
    getQuestions() {
        const raw_questions = document.getElementById("questions").innerText;
        return JSON.parse(raw_questions)
    }
    
    loadNewQuestion(){
        this.state = "answering";
        this.questionNumber += 1;
        
        // ATTENTION POINT VIRGULE OBLIGATOIRE JUSTE AVANT LA PROCHAINE INSTRUCTION SINON BUG TRES PENIBLE A RETROUVER
        [this.currentQuestion, this.currentQuestionKey] = getRandomInDictionnary(this.availableQuestions, true);
        delete this.availableQuestions[this.currentQuestionKey];
        
        document.getElementById("question").innerText = this.currentQuestion["question"]
        
        if (this.currentQuestion["image"] != "undefined" && this.currentQuestion["image"] != ""){
            document.getElementById("main_image").style.display = "block"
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
                console.log("Bonne réponse !");
                document.getElementById("explications").querySelector("h2").innerText = win_reactions[getRandom(0, win_reactions.length-1)]
                document.getElementById("explications").classList.add("good_answer")
                document.getElementById("explications").classList.remove("bad_answer")
            }
            else{
                console.log("Mauvaise réponse !");
                document.getElementById("explications").querySelector("h2").innerText = loose_reactions[getRandom(0, loose_reactions.length-1)]
                document.getElementById("explications").classList.add("bad_answer")
                document.getElementById("explications").classList.remove("good_answer")
                this.lostQuestionsNumber += 1
            }   
            
            
            if (this.lostQuestionsNumber >= 3){
                this.playerLost()
            }

            console.log("this.questionNumber = ",this.questionNumber)
            console.log("this.maxQuestionNumberForThisLevel = ",this.maxQuestionNumberForThisLevel)
            
            if (this.questionNumber >= this.maxQuestionNumberForThisLevel){
                this.state = "end"
                let nexQuestionButton = document.getElementById("next_question_button")
                nexQuestionButton.innerText = "Niveau Suivant"
                nexQuestionButton.style.backgroundColor = "lightblue"
                nexQuestionButton.removeEventListener('click', this.nextQuestionButtonOnclickFunction);
                this.nextQuestionButtonOnclickFunction = ()=> {this.launchNextLevel()}
                nexQuestionButton.addEventListener('click', this.nextQuestionButtonOnclickFunction);
            }
        }
    }

    launchNextLevel(){
        console.log("---- Niveau suivant ----");
        if (this.currentLevel < 10) {
            makeFireworkOn(document.getElementById("level_num"));
            // On envoie les données au serveur
            sendData({action:'boss3.py', levelReached:this.currentLevel+1}, 'minigamesDataProcessing.py', true);
        }
        else{
            let nexQuestionButton = document.getElementById("next_question_button")
            nexQuestionButton.removeEventListener('click', this.nextQuestionButtonOnclickFunction);
            for (let i = 0; i < document.querySelectorAll('#choices *').length; i++) {
                const choice = document.querySelectorAll('#choices *')[i];
                console.log(choice)
                choice.removeEventListener('click', this.verifChoice);
            }

            document.getElementById("winPopup").style.display = "block"

            Firework();
        }
    }

    playerLost(){
        let nexQuestionButton = document.getElementById("next_question_button")
        nexQuestionButton.removeEventListener('click', this.nextQuestionButtonOnclickFunction);
        for (let i = 0; i < document.querySelectorAll('#choices *').length; i++) {
            const choice = document.querySelectorAll('#choices *')[i];
            console.log(choice)
            choice.removeEventListener('click', this.verifChoice);
        }
        document.getElementById("resultPopup").style.display = "block"
    }

    retry(){
        sendData({action:'boss3.py', playerLost:true}, 'minigamesDataProcessing.py');
        window.location.href = 'boss3.py';
    }
     
}