wordDisplay=document.querySelector(".world_display");
keyb=document.querySelector(".keyboard");
score=document.querySelector(".guesses_text b");
image=document.querySelector(".hangman_box img");
modal=document.querySelector(".modal");
btn_modal=document.querySelector(".play_again");
let correct_word;
let current_word;
const Max_wrong=6;
let mots=[];
let letter_wrong;
function reset() {
    letter_wrong=0;
    correct_word=[];
    modal.classList.remove("show");
    wordDisplay.innerHTML=current_word.split("").map(()=>`<li class="letters"></li>`).join("");
    score.innerHTML=`${letter_wrong}/6`;
    image.src=`../image/hangman-${letter_wrong}.svg`;
    keyb.querySelectorAll("button").forEach((bt)=>bt.disabled=false);
    keyb.querySelectorAll("button").forEach((bt)=>bt.classList.remove("btn_success","btn_wrong"));
}
function loadwords(callback){
    if(window.XMLHttpRequest){
        let xhr= new XMLHttpRequest();
        xhr.open("GET","../data/words.json",true);
        xhr.onreadystatechange=function(){
            if(xhr.readyState===4 && xhr.status===200){
                mots=JSON.parse(xhr.responseText);
                callback();
            }
        }
        xhr.send();
    }else{
        alert("hi");
    }
    
}
const getword=() => {
    const {word , hint}=mots[Math.floor(Math.random()*mots.length)];
    console.log(word);
    current_word=word;
    document.querySelector(".hint_text b").innerHTML=hint;
    reset();
}
function game(isVictory){
    if(isVictory){
        wordDisplay.querySelectorAll("li").forEach(e => {
            e.classList.add("victory");
        });
    }
    setTimeout(() => {
        modal.querySelector("h2").innerHTML= isVictory ? "Congrats!" : "Game Over!";
        modal.querySelector("p").innerHTML=isVictory ? `you found the word: <b>${current_word}</b>` : `The correct word was: <b>${current_word}</b>`;
        modal.querySelector("img").src=isVictory ? "../image/victory.gif" : "../image/lost.gif" ;
        modal.classList.add("show");
    }, 500);
}
function letterDisplay(button,clickedLetter) {
    let btnStyle="";
    if(current_word.includes(clickedLetter)){
        [...current_word].forEach((letter,index)=>{
            if(letter==clickedLetter){
                correct_word.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerHTML=letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
            }
        })
        btnStyle="btn_success";
    }else{
        letter_wrong++;
        btnStyle="btn_wrong";
    }
    score.innerHTML=`${letter_wrong}/6`;
    image.src=`../image/hangman-${letter_wrong}.svg`;
    button.classList.add(btnStyle);
    button.disabled=true;
    if(letter_wrong==Max_wrong){
        return game(false);
    }
    if (correct_word.length==current_word.length) {
        return game(true);
    }
}
for(let i=97;i<123;i++){
    btn=document.createElement("button");
    btn.innerHTML=String.fromCharCode(i);
    btn.addEventListener("click",(e)=>letterDisplay(e.target,e.target.innerText));
    keyb.append(btn);
}
loadwords(()=>{getword();})
btn_modal.addEventListener("click", () => {
    setTimeout(() => {
        getword();
    }, 300);
});