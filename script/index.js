const loadLesson=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(json=>diplayLesson(json.data));
}

const removeActive=()=>{
    const remove=document.querySelectorAll(".bg-remove");
    remove.forEach(items => items.classList.remove("active"));
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const createElements=(arr)=>{
    const htmlElements=arr.map((el)=>`<span class="btn">${el}</span>`);
    return htmlElements.join(" ");
}

const loadLevelWord=(id)=>{
    const url=`https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeActive();
        const buttons=document.getElementById(`lesson-btn-${id}`);
        buttons.classList.add("active");
        diplayLoadLevelWord(data.data)
    });
}

const loadWordsDetails=async (id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`
    const res=await fetch(url);
    const data=await res.json();
    displayLoadWordsDetails(data.data);
}

const displayLoadWordsDetails=(word)=>{
    console.log(word);
    const modalBox=document.getElementById("details-container");
    modalBox.innerHTML=`
          <div>
        <div>
        <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h2>
        </div>
        <div>
        <p class="text-xl font-medium">Meaning</p>
        </div>
        <div>
        <p class="font-bold font-bangla">${word.meaning}</p>
        </div>
        <div>
        <h3 class="text-xl font-bold">Example</h3>
        </div>
        <div>
        <p class="font-medium">${word.sentence}</p>
        </div>
        <div>
        <p class="font-medium font-bangla">সমার্থক শব্দ গুলো</p>
        </div>
        <div>
        <div class="">${createElements(word.synonyms)}</div>
        </div>
      </div>
    `;
    document.getElementById("word_modal").showModal();
}

const diplayLoadLevelWord=(words)=>{
    const wordContainer=document.getElementById("word-container");
    wordContainer.innerHTML="";

    if(words.length==0){
        wordContainer.innerHTML=`
      <div class="text-center col-span-full rounded-2xl font-bangla space-y-5">
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p class="text-2xl font-medium text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <p class="text-5xl font-bold">নেক্সট Lesson এ যান</p>
      </div>
        `;
        return;
    }
    words.forEach(word => {
        const getWord=document.createElement("div");
        getWord.innerHTML=`
        <div class="bg-white py-10 px-5 text-center my-1 space-y-5 rounded-2xl">
        <h2 class="text-2xl font-bold">${word.word?word.word:"কোনো শব্দ পাওয়া যায়নি"}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <div class="text-2xl font-bold font-bangla">"${word.meaning?word.meaning:"কোনো অর্থ পাওয়া যায়নি"} / ${word.pronunciation?word.pronunciation:"কোনো pronunciation পাওয়া যায়নি"}"</div>
        <div class="flex justify-between">
          <button  class="btn bg-[#1A91FF10]  hover:bg-[#1A91FF]" onclick="loadWordsDetails(${word.id})"><i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF]"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
        `
        wordContainer.append(getWord);
    });
}
const diplayLesson=(lessons)=>{
    const btnContainer=document.getElementById("btn-container");
    btnContainer.innerHTML="";
    lessons.forEach(lesson => {
        const lessonBtn=document.createElement("div");
        lessonBtn.innerHTML=`
        <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary bg-remove"><i class="fa-brands fa-leanpub"></i> Lesson-${lesson.level_no}</button>
        `
        btnContainer.append(lessonBtn);
    });
}
loadLesson();

document.getElementById("search-btn").addEventListener("click", ()=>{
    removeActive();
    const input=document.getElementById("input-btn");
    const inputValue=input.value.trim().toLowerCase();
    // console.log(inputValue);
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res=>res.json())
    .then(data=>{
        const allWords=data.data;
        // console.log(allWords);
        const filterWords=allWords.filter((word)=>word.word.toLowerCase().includes(inputValue));
        diplayLoadLevelWord(filterWords);
    });
})