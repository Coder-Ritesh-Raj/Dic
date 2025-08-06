async function searchWord() {
  const word = document.getElementById("searchInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!word) {
    resultDiv.innerHTML = "Please enter a word.";
    return;
  }

  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.title === "No Definitions Found") {
      resultDiv.innerHTML = "Word not found.";
      return;
    }

    const meanings = data[0].meanings;
    let output = `<h2>${data[0].word}</h2>`;

    meanings.forEach((meaning, index) => {
      output += `<h4>${index + 1}. (${meaning.partOfSpeech})</h4>`;
      meaning.definitions.forEach((def, i) => {
        output += `<p>➤ ${def.definition}</p>`;
      });
    });

    // 🟡 Get Hindi translation
    const hindiMeaning = await getHindiTranslation(word);
    if (hindiMeaning) {
      output += `<h3>🔁 Hindi Meaning:</h3><p style="font-weight:bold;">${hindiMeaning}</p>`;
    }

    resultDiv.innerHTML = output;
  } catch (error) {
    resultDiv.innerHTML = "Error fetching word meaning.";
    console.error(error);
  }
}

// 🔁 Translate English word to Hindi using LibreTranslate API
async function getHindiTranslation(word) {
  try {
    const res = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: word,
        source: "en",
        target: "hi",
        format: "text"
      })
    });

    const data = await res.json();
    return data.translatedText;
  } catch (err) {
    console.error("Translation failed:", err);
    return null;
  }
}
