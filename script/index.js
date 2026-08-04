const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn"> ${el}</span>`)
  return htmlElements.join("");
};

const manageSpinner = (status) => {
   if(status == true){
    document.getElementById('spinner').classList.remove("hidden");
    document.getElementById('word-container').classList.add("hidden");
   }
   else{
      document.getElementById('word-container').classList.remove("hidden");
      document.getElementById('spinner').classList.add("hidden");
   }
}






const loadLesson = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") //promise of response
    .then((res) => res.json()) //promise of json data
    .then((json) => displayLesson(json.data));
};

const removeActive = () =>{
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"))
}



const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive(); //remove all active class
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active"); //add active class
      
      displayLevelWord(data.data);
    });
};

const loadWordDetail = async(id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
  
}


// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }



const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
  
    <div class="">
        <h2 class="text-2xl font-bold">
          ${word.word} (<i class="fa-solid fa-microphone-lines"></i>     :<span class="font-bangla"> ${word.pronunciation}</span>)
        </h2>
      </div>

      <div class="">
        <h2 class="font-bold">Meaning</h2>
        <p class="font-bangla">${word.meaning ? word.meaning: "অর্থ পাওয়া যায় নি।" }</p>
      </div>

      <div class="">
        <h2 class="font-bold">Example</h2>
        <p>${word.sentence}</p>
      </div>

      <div class="">
        <h2 class="font-bold font-bangla">সমার্থক শব্দ গুলো</h2>

        <div class="">${createElements(word.synonyms)} </div>

      </div>
  
  `;
  document.getElementById("word_modal").showModal();

  console.log(word)
}

const displayLevelWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if(words.length == 0){
    wordContainer.innerHTML = `
    
    <div class="text-center col-span-full space-y-5">
    <img src="./assets/alert-error.png " class="mx-auto"/>
      <p class="font-bangla text-[14px]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bagla text-[34px] font-semibold">আগের Lesson এ যান</h2>
    </div>
    
    `;
    manageSpinner(false)
    return;
  };

  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
    <div class="bg-white rounded-lg shadow-sm text-center p-5 space-y-5">
        <h2 class="font-bold text-xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি" }</h2>
        <p class="font-semibold">Meaning /Pronunciation</p>
        <div class="text-2xl font-medium font-bangla">"${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"} / ${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি।"}"</div>

            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF20] hover:bg-[#1A91FF70]">
                <i class="fa-solid fa-circle-info"></i>
                </button>
                <button class="btn bg-[#1A91FF20] hover:bg-[#1A91FF70]">
                <i class="fa-solid fa-volume-high"></i>
                </button>
            </div>
    </div>  

        `;

    wordContainer.append(card);
  });

  manageSpinner(false);
};

const displayLesson = (lessons) => {
  // 1.get the container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  // 2.get into every lessons
  lessons.forEach((lesson) => {
    // 4.create Element

    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
        
              <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"
                ><i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        
        `;
    // 4.append into container

    levelContainer.append(btnDiv);
  });
};

loadLesson();

document.getElementById("btn-search").addEventListener("click",() => {
const input = document.getElementById("input-search");
const searchValue = input.value.trim().toLowerCase();

fetch("https://openapi.programming-hero.com/api/words/all")
.then(res => res.json())
.then((data) => {
  const allWords = data.data;
  const filerWords = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
  displayLevelWord(filerWords)

  });
});