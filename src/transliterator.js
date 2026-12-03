function latinToElbasan(dictionary, text){
    var transliterated = "";
    for (var i = 0; i < text.length; i++){ // go over each line in the submitted text
        var curLine = text[i].toLowerCase(); 
        var skip = 0;
        for (var j = 0; j < curLine.length; j++){ // go over each letter in the line
            if (skip < 1){ // see if the letter should be skipped (because it was a part of a double letter in albanian)
                var currentLetter = curLine[j];
                if ((j + 1) < curLine.length){
                    var nextLetter = curLine[j + 1];
                    var doubleLetter = currentLetter + nextLetter;
                    if (doubleLetter in dictionary){ // sees if a double letter is being used and transliterates it
                        transliterated += dictionary[doubleLetter];
                        skip += 1
                    }
                }
                if (skip < 1){
                    // if no double letter is used, then sees if the current letter should be transliterated. Otherwise, just adds the letter
                    if (currentLetter in dictionary){
                        transliterated += dictionary[currentLetter];
                    }
                    else {
                        transliterated += currentLetter;
                    }
                }
            }
            else {
                skip -= 1; // makes sure that only one letter is skipped
            }
        }
        // transliterated += "/n";
    }
    return transliterated;
}

function dictionaryRetriever(language){
    var latinElbasan = {
    "a": "\u{10500}",
    "b": "\u{10501}",
    "c": "\u{10502}",
    "ç": "\u{10503}",
    "d": "\u{10504}",
    "nd": "\u{10505}",
    "dh": "\u{10506}",
    "e" : "\u{10507}",
    "ë": "\u{10508}",
    "f": "\u{10509}",
    "g": "\u{1050A}",
    "gj": "\u{1050B}",
    "h": "\u{1050C}",
    "i": "\u{1050D}",
    "j": "\u{1050E}",
    "k": "\u{1050F}",
    "l": "\u{10510}",
    "ll": "\u{10511}",
    "m": "\u{10512}",
    "n": "\u{10513}",
    "ng": "\u{10514}",
    "nj": "\u{10515}",
    "O": "\u{10516}",
    "p": "\u{10517}",
    "q": "\u{10518}",
    "r": "\u{10519}",
    "rr": "\u{1051A}",
    "s": "\u{1051B}",
    "sh": "\u{1051C}",
    "t": "\u{1051D}",
    "th": "\u{1051E}",
    "u": "\u{1051F}",
    "v": "\u{10520}",
    "x": "\u{10521}",
    "xh": "\u{10503}",
    "y": "\u{10522}",
    "z": "\u{10523}",
    "zh": "\u{10524}"
    }
    if (language == "latin"){
        return latinElbasan;
    }
}

const form = document.querySelector("#latin-form");
const latinText = document.querySelector("#latin-text");
var output = document.querySelector("#transliterated-elbasan-text");

form.addEventListener("submit", function (event){
    event.preventDefault();

    var rawText = latinText.value;
    var lines = rawText.split("\n");

    var outputText = latinToElbasan(dictionaryRetriever("latin"), lines);
    console.log("Output text: " + outputText)
    output.value = outputText;

});