function welcome(){

alert("Welcome to Psywell! Start your wellness journey.");

}

function toggleMenu(){

document.getElementById("nav").classList.toggle("show");

}

function setMood(mood){

let message="";

if(mood==="happy"){
message="That's great! Keep spreading positivity.";
}

else if(mood==="stressed"){
message="Try deep breathing and take short study breaks.";
}

else if(mood==="sad"){
message="Talk to someone you trust and take a small walk.";
}

document.getElementById("moodResult").innerText=message;

}

const quotes=[

"Believe in yourself.",
"Your health is your greatest wealth.",
"Small progress is still progress.",
"Take care of your mind.",
"Stay consistent."

];

function newQuote(){

let random=Math.floor(Math.random()*quotes.length);

document.getElementById("quote").innerText=quotes[random];

}

newQuote();

function darkMode(){

document.body.classList.toggle("dark");

}

document.getElementById("feedbackForm").addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("feedbackMessage").innerText="Thank you for your feedback! 💚";

this.reset();

});