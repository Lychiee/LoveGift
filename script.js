const startDate = new Date("2023-06-23");

const today = new Date();

const diff = today - startDate;

const days = Math.floor(diff / (1000 * 60 * 60 * 24));

document.getElementById("days").innerHTML =
"We have been together for <b>" + days + "</b> days ❤️";

const messages = [

"U are my sunshine. ☀️",

"I love U more every day. ❤️",

"Thank you for choosing me to be with U. 🥰",

"I'll always be here for U. 💖",

"U make my world complete. 🌎",

"U are my favourite notification, ALWAYS!!! 📱❤️",

"I can't wait for our future together. 💍"

];

function surprise(){

const random =
Math.floor(Math.random()*messages.length);

document.getElementById("message").innerHTML =
messages[random];

}

function createHeart(){

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = "❤️";

heart.style.left = Math.random()*100+"vw";

heart.style.fontSize =
(Math.random()*25+20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

}

setInterval(createHeart,300);

const floatingContainer = document.getElementById("floatingContainer");

const icons = [
"❤️",
"💖",
"💕",
"💗",
"🌹",
"🌸",
"🌺",
"🌷",
"🌼"
];

function createFloatingItem(){

    const item = document.createElement("div");

    item.className = "floatingItem";

    item.innerHTML =
        icons[Math.floor(Math.random()*icons.length)];

    item.style.left =
        Math.random()*100 + "vw";

    item.style.fontSize =
        (20 + Math.random()*30) + "px";

    item.style.animationDuration =
        (6 + Math.random()*5) + "s";

    floatingContainer.appendChild(item);

    setTimeout(()=>{
        item.remove();
    },11000);

}

setInterval(createFloatingItem,500);

