const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const exchangeIcon = document.querySelector(".exchange");
const translateBtn = document.querySelector("button");
const selectTags = document.querySelectorAll("select");


const icons = document.querySelectorAll(".icons i");


selectTags.forEach((tag, id) => {
    for (let country_code in countries) {
        let selected = (id == 0 && country_code == "en-GB")
            ? "selected"
            : (id == 1 && country_code == "hi-IN")
                ? "selected"
                : "";
        let option = `<option value="${country_code}" ${selected}>${countries[country_code]}</option>`;
        tag.insertAdjacentHTML("beforeend", option);
    }
});


exchangeIcon.addEventListener("click", () => {
    let tempText = fromText.value,
        tempLang = selectTags[0].value;
    fromText.value = toText.value;
    toText.value = tempText;
    selectTags[0].value = selectTags[1].value;
    selectTags[1].value = tempLang;
});


translateBtn.addEventListener("click", () => {
    let text = fromText.value.trim(),
        translateFrom = selectTags[0].value,
        translateTo = selectTags[1].value;

    if (!text) return;

    toText.setAttribute("placeholder", "Translating...");

    let apiUrl = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom}|${translateTo}`;

    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
            toText.setAttribute("placeholder", "Translation");
        })
        .catch(() => {
            toText.setAttribute("placeholder", "Error");
        });
});


icons.forEach(icon => {
    icon.addEventListener("click", (e) => {
        if (icon.classList.contains("fa-copy")) {
            
            if (icon.id == "from") {
                navigator.clipboard.writeText(fromText.value);
            } else {
                navigator.clipboard.writeText(toText.value);
            }
        } else if (icon.classList.contains("fa-volume-up")) {
            
            let utterance;
            if (icon.id == "from") {
                utterance = new SpeechSynthesisUtterance(fromText.value);
                utterance.lang = selectTags[0].value.split("-")[0];
            } else {
                utterance = new SpeechSynthesisUtterance(toText.value);
                utterance.lang = selectTags[1].value.split("-")[0];
            }
            speechSynthesis.speak(utterance);
        }
    });
});
