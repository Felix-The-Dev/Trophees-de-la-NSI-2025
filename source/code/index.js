
function letter_by_letter(speed=100) 
{
  let delay = speed,
      delay_start = 0,
      contents,
      letters;

  document.querySelectorAll(".letter_by_letter").forEach(function (elem) {
    contents = elem.textContent.trim();
    elem.textContent = "";
    letters = contents.split("");
    elem.style.visibility = 'visible';

    letters.forEach(function (letter, index_1) {
      setTimeout(function () {
        elem.textContent += letter;
      }, delay_start + delay * index_1);
    });    
    delay_start += delay * letters.length;
  });
}

function print_datas() {
    console.log("data_printed")

    // On fait apparaître le popup    
    var popup = document.getElementById("popup")
    popup.style.display = "block";

    // On y rentre les données entrées
    
    var popupName = document.getElementById("popupName")
    var popupAge = document.getElementById("popupAge")
    var popupColor = document.getElementById("popupColor")
    var popupIntelligence = document.getElementById("popupIntelligence")

    var inputName = document.getElementById("inputName")
    var inputAge = document.getElementById("inputAge")
    var inputColor = document.getElementById("inputColor")
    var inputIntelligence = document.getElementById("inputIntelligence")

    popupName.innerHTML = inputName.value
    popupAge.innerHTML = inputAge.value
    popupColor.innerHTML = inputColor.value
    popupIntelligence.innerHTML = inputIntelligence.value

    letter_by_letter(50) 

}

function sync_range() {
    console.log("data_printed")
    var inputIntelligence = document.getElementById("inputIntelligence")
    var labelIntelligence = document.getElementById("labelIntelligence")
    labelIntelligence.innerHTML = inputIntelligence.value + "/10"
    
}

