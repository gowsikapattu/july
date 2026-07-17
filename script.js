// ==============================
// Go to Next Page
// ==============================
function nextPage(page) {
    window.location.href = page;
}

// ==============================
// Floating Hearts
// ==============================
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 3 + 5) + "s";

    heart.style.fontSize =
        (Math.random() * 15 + 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Create a new heart every 500ms
setInterval(createHeart, 500);

// ==============================
// Typewriter Effect
// ==============================
const typing = document.querySelector(".typing");

if (typing) {

    const text = typing.innerHTML;

    typing.innerHTML = "";

    let i = 0;

    function type() {

        if (i < text.length) {

            typing.innerHTML += text.charAt(i);

            i++;

            setTimeout(type, 70);

        }

    }

    type();
}


const text1 = "No Matter The Language...";
const text2 = "You'll Always Be...";
const text3 = "My Favorite Person ❤️";

function typeWriter(id, text, speed, callback){

    let i = 0;

    function typing(){

        if(i < text.length){

            document.getElementById(id).innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        }
        else{

            if(callback){

                callback();

            }

        }

    }

    typing();

}

if(document.getElementById("line1")){

typeWriter("line1",text1,80,function(){

setTimeout(function(){

typeWriter("line2",text2,80,function(){

setTimeout(function(){

typeWriter("line3",text3,80);

},700);

});

},700);

});

}

function cutCake(){

document.getElementById("birthdayMessage").innerHTML =
"🎉 Happy Birthday Nitheesh Kumar ❤️";

document.getElementById("nextBtn").style.display="inline-block";

for(let i=0;i<80;i++){

let heart=document.createElement("div");

heart.innerHTML="🎉";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=(20+Math.random()*20)+"px";

heart.style.transition="4s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.top="100vh";

},100);

setTimeout(()=>{

heart.remove();

},4000);

}

}
// ==========================
// Final Fireworks
// ==========================

function showFireworks(){

document.getElementById("finalWish").innerHTML=
"🎆 I Love You ❤️ Happy Birthday 🎆";

for(let i=0;i<120;i++){

let star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},3000);

}

}
// ==========================
// Reasons Page
// ==========================

const reasons = [

"Your smile makes my day brighter 😊",

"You always make me feel special ❤️",

"Your kindness is beautiful 🌸",

"The way you care means a lot 💖",

"Your voice is my favorite sound 😄",







"I feel happy whenever I talk to you 💬",

"You'll always have a special place in my heart ❤️"

];

let currentReason = 0;

function showReason(){

if(document.getElementById("reasonTitle")){

document.getElementById("reasonTitle").innerHTML =
"Reason " + (currentReason + 1);

document.getElementById("reasonText").innerHTML =
reasons[currentReason];

}

}

function nextReason(){

if(currentReason < reasons.length - 1){

currentReason++;

showReason();

}

}

function previousReason(){

if(currentReason > 0){

currentReason--;

showReason();

}

}

showReason();
function openGift(){

document.getElementById("giftMessage").innerHTML=`

🎉 Surprise! 🎉

Happy Birthday, Nitheesh Kumar! ❤️

May your life always be filled with
happiness, success, good health,
and endless smiles.

You deserve all the wonderful things
this world has to offer.

🎂 Enjoy Your Special Day! 🎂

`;

document.getElementById("giftBtn").style.display="inline-block";

}
