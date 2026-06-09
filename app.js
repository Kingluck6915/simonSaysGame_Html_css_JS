let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","green","purple"];
let h2=document.querySelector("h2");

let started=false;
let level=0;
document.addEventListener("keypress", function () {
    // console.log("game started");
    if(started ===false){
        console.log("game is started");
        started=true;
        levelUp();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function() {
        btn.classList.remove("userFlash");
    }, 250);
}
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randIdx=Math.floor(Math.random() * 3);
    let randColor=btns[randIdx];
    let randbtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    // console.log(randColor);
    gameFlash(randbtn);
}
function checkAns(idx){
    // console.log(`current level`,level);
    // let idx=level-1;
   if(userSeq[idx]===gameSeq[idx]){
     if(userSeq.length===gameSeq.length){
        // levelUp();
        setTimeout(levelUp(),1000);
    }
   }
    
    else{
        h2.innerHTML=`Game Over!your score is <b>${level}</b> press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor="white";
        }, 170);
        reset();
    }
}
function btnpress(){
    console.log(this);
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let Btns=document.querySelectorAll(".btn");
for(btn of Btns){
    btn.addEventListener("click",btnpress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}