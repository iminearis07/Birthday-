const blowButton = document.getElementById("blowButton");
const music = document.getElementById("music");

blowButton.addEventListener("click", blowCandles);

function blowCandles(){

blowButton.disabled = true;

const flames = document.querySelectorAll(".flame");

flames.forEach(function(flame){

flame.classList.add("off");

const smoke = document.createElement("div");

smoke.className = "smoke";

smoke.style.left = flame.parentElement.offsetLeft + "px";

smoke.style.top = "180px";

document.querySelector(".cake").appendChild(smoke);

});

music.play();

for(let i=0;i<70;i++){

const heart=document.createElement("div");

heart.className="heart";

const icons=["❤️","💖","💕","💗","💘","🎉","✨"];

heart.innerHTML=icons[Math.floor(Math.random()*icons.length)];

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(4+Math.random()*3)+"s";

heart.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

for(let i=0;i<35;i++){

const fire=document.createElement("div");

fire.className="firework";

fire.innerHTML="🎆";

fire.style.left=Math.random()*100+"vw";

fire.style.top=Math.random()*70+"vh";

document.body.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1500);

}
setTimeout(function(){

window.location.href="wish.html";

},9000);

}