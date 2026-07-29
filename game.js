// ==================================
// BAMBOO FIGHTING 2.0
// GAME.JS
// ==================================


// GAME VARIABLES

let playerHealth = 100;
let enemyHealth = 100;

let wins = 0;
let round = 1;

let bossHealth = 200;

let playerCharacter = "";
let enemyCharacter = "";

let selected = false;
let gameOver = false;

let playerPosition = 150;
let jumping = false;





// CHARACTER IMAGES

let characterImages = {

"Bamboo Warrior":"images/bamboo.png",

"Flame Ninja":"images/flame.png",

"Ice Fighter":"images/ice.png",

"Thunder Monk":"images/thunder.png",

"Dragon Master":"images/dragon.png",

"Shadow Assassin":"images/shadow.png",

"Water Samurai":"images/water.png",

"Wind Fighter":"images/wind.png",

"Rock Titan":"images/rock.png",

"Sun Warrior":"images/sun.png"

};





// CHARACTER SELECT


document.querySelectorAll(".character").forEach(button=>{


button.onclick=function(){


document.querySelectorAll(".character")
.forEach(btn=>btn.style.background="white");


this.style.background="#ffd54f";


playerCharacter=this.dataset.name;


selected=true;


};


});





// START BUTTON


document.getElementById("startBtn").onclick=function(){


if(selected==false){

alert("Choose a fighter first!");

return;

}


startFight();


};






// START FIGHT


function startFight(){


document.getElementById("menu").style.display="none";

document.getElementById("game").style.display="block";



playerHealth=100;

gameOver=false;



if(wins>=10){


enemyCharacter="👑 Bamboo Overlord";


enemyHealth=bossHealth;


document.getElementById("bossWarning")
.innerHTML="⚠️ FINAL BOSS ⚠️";


document.getElementById("enemy")
.classList.add("boss");


}

else{


enemyCharacter=
getRandomEnemy();


enemyHealth=100;


document.getElementById("bossWarning")
.innerHTML="";


}




document.getElementById("playerName")
.innerHTML=playerCharacter;


document.getElementById("enemyName")
.innerHTML=enemyCharacter;



document.getElementById("round")
.innerHTML=round;


document.getElementById("wins")
.innerHTML=wins;




// LOAD SPRITES


document.getElementById("playerSprite")
.src=characterImages[playerCharacter];



if(enemyCharacter=="👑 Bamboo Overlord"){


document.getElementById("enemySprite")
.src="images/boss.png";


}

else{


document.getElementById("enemySprite")
.src=characterImages[enemyCharacter];


}



updateHealth();



document.getElementById("message")
.innerHTML="FIGHT! 🥋";


}







// RANDOM ENEMY


function getRandomEnemy(){


let enemy;


do{


enemy=
Object.keys(characterImages)
[Math.floor(Math.random()*10)];


}
while(enemy==playerCharacter);


return enemy;


}








// HEALTH UPDATE


function updateHealth(){


document.getElementById("playerHealth")
.style.width=playerHealth+"%";


if(wins>=10){


document.getElementById("enemyHealth")
.style.width=
(enemyHealth/bossHealth)*100+"%";


}

else{


document.getElementById("enemyHealth")
.style.width=enemyHealth+"%";


}


}







// ATTACK BUTTONS


document.getElementById("punchBtn").onclick=function(){

attack("punch");

};


document.getElementById("kickBtn").onclick=function(){

attack("kick");

};


document.getElementById("specialBtn").onclick=function(){

attack("special");

};


document.getElementById("blockBtn").onclick=function(){

block();

};








// ATTACK FUNCTION


function attack(type){


if(gameOver)return;



let damage;



if(type=="punch"){

damage=random(5,10);

}


if(type=="kick"){

damage=random(8,15);

}


if(type=="special"){

damage=random(15,30);

specialEffect();

}





enemyHealth-=damage;


if(enemyHealth<0)
enemyHealth=0;



playerAnimation(type);

enemyHit();



updateHealth();




document.getElementById("message")
.innerHTML=
"You used "+type+"! Damage: "+damage;



if(enemyHealth<=0){


winFight();

return;


}



setTimeout(enemyAttack,800);


}








// ENEMY ATTACK


function enemyAttack(){


if(gameOver)return;



let damage=random(5,15);



playerHealth-=damage;


if(playerHealth<0)
playerHealth=0;



updateHealth();



document.getElementById("message")
.innerHTML=
enemyCharacter+" attacked!";



if(playerHealth<=0){

loseFight();

}


}








// BLOCK


function block(){


playerHealth+=10;


if(playerHealth>100)
playerHealth=100;



document.getElementById("message")
.innerHTML="🛡️ Block +10 HP";


updateHealth();


}








// WIN


function winFight(){


gameOver=true;


wins++;

round++;



if(wins%10==0){

bossHealth+=25;

}



document.getElementById("message")
.innerHTML="🏆 YOU WIN!";


setTimeout(playAgain,2000);


}






// LOSE


function loseFight(){


gameOver=true;


document.getElementById("message")
.innerHTML="💀 YOU LOST!";


setTimeout(playAgain,2000);


}








// PLAY AGAIN


function playAgain(){


document.getElementById("menu")
.style.display="block";


document.getElementById("game")
.style.display="none";


}







// KEYBOARD CONTROLS


document.addEventListener("keydown",function(e){


if(gameOver)return;



if(e.key=="a"){

playerPosition-=20;

}



if(e.key=="d"){

playerPosition+=20;

}



document.getElementById("player")
.style.left=playerPosition+"px";





if(e.key=="w"){

jump();

}



if(e.key=="j"){

attack("punch");

}



if(e.key=="k"){

attack("kick");

}



if(e.key=="l"){

attack("special");

}


});








// JUMP


function jump(){


if(jumping)return;


jumping=true;


let player=
document.getElementById("player");


player.classList.add("jump");



setTimeout(()=>{


player.classList.remove("jump");


jumping=false;


},500);


}







// ANIMATIONS


function playerAnimation(type){


let player=
document.getElementById("player");


player.classList.remove(
"attackPunch",
"attackKick",
"powerAttack"
);



if(type=="punch")
player.classList.add("attackPunch");



if(type=="kick")
player.classList.add("attackKick");



if(type=="special")
player.classList.add("powerAttack");


}






function enemyHit(){


let enemy=
document.getElementById("enemy");


enemy.classList.add("damageShake");



setTimeout(()=>{


enemy.classList.remove("damageShake");


},300);


}







function specialEffect(){


document.getElementById("arena")
.classList.add("shake");



setTimeout(()=>{


document.getElementById("arena")
.classList.remove("shake");


},300);


}







function random(min,max){


return Math.floor(Math.random()*(max-min+1))+min;


}
