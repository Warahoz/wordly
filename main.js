const searchForm = document.getElementById('search-form');
const userInput = document.getElementById('user-input');
const resultsContainer = document.getElementById('result-container');
const audioPlayer = document.getElementById('pronunciation-audio');
const savedWordsBtn = document.querySelector('.saved-btn');

let savedWords = JSON.parse(localStorage.getItem('savedWords')) || [];

displayFavorites();
searchForm.addEventListener('submit',async function(event){
    event.preventDefault();
    const word = userInput.value;
    resultsContainer.innerHTML = '<p>Searching...</p>';
    getWordData(word);
})

async function getWordData(word){
      const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

      try {
        const response = await fetch(url);

        if (!response.ok) 
            throw new Error("Word not found");

        const data = await response.json();

        displayResults(data[0]);

      } catch (error) {
            resultsContainer.innerHTML = `<h3>Word not found😥</h3><P>Try another word! 😃</p>`
      };
}

function displayResults(data) {
    const word = data.word;
    const definition = data.meanings[0].definitions[0].definition;

    let content= `
    <h2>${word}</h2>
    <button onclick= "saveWord('${word}')" class="save-btn">❤️ Save</button>
      <p>${definition}</p>
      </div>
      `;

      resultsContainer.innerHTML = content;
}

function saveWord(word) {
    if (!savedWords.includes(word)) {

        savedWords.push(word);

        localStorage.setItem('savedWords', JSON.stringify(savedWords));

        displayFavorites();
    }
}

function displayFavorites() {
    const favoritesList = document.getElementById('favorites-list');

    if(savedWordsBtn) savedWordsBtn.innerText = `Saved Words (${savedWords.length})`;

    favoritesList.innerHTML = "";

    for (let i = 0; i < savedWords.length; i++) {
        const li = document.createElement('li');

        li.innerText = savedWords[i];

        li.onclick = () => getWordData(savedWords[i]);

        favoritesList.appendChild(li);
    }
}

function clearAllFavorites() {
    savedWords = [];

    localStorage.removeItem('savedWords');

    displayFavorites();
}

function playAudio(url) {
    audioPlayer.src = url;
    audioPlayer.play();
}


