const inputEL = document.getElementById("input");
const infoText = document.getElementById("info-text");
const meaningCo = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEL = document.getElementById("meaning");
const audioEl = document.getElementById("audio");
const meaningEL2 = document.getElementById("meaning2");

async function fetchAPI(word) {
    try{
        infoText.style.display = "block";
        meaningCo.style.display = "none";
        infoText.innerText = `Searching the meaning for ${word}`;
        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        const result = await fetch(url).then((res)=>res.json());

        if(result.title){
            infoText.style.display = "none";
            meaningCo.style.display = "block";
            titleEl.innerText = word;
            meaningEL.innerText = "N/A";
            meaningEL2.innerText = "N/A";
            audioEl.style.display = "none";
        }else{
            infoText.style.display = "none";
            meaningCo.style.display = "block";
            audioEl.style.display = "inline-flex";
            titleEl.innerText = result[0].word;
            meaningEL.innerText = result[0].meanings[0].definitions[0].definition;
            meaningEL2.innerText = result[0].meanings[1].definitions[1].definition;
            audioEl.src = (result[0].phonetics.find(p => p.audio && p.audio.length > 0) || {}).audio || "";
        }

    }catch (error) {
        console.log("error");
        infoText.innerText = `an error happen, try again later`;
    }
}

inputEL.addEventListener("keyup", (e) => {
    if(e.target.value && e.key === "Enter"){
        fetchAPI(e.target.value);
    }
});

