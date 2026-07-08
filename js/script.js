var fans = document.querySelector(".fans");
/*console.log(fans);*/
var fish = document.querySelector(".fish");
/*console.log(fish);*/
var pets = document.querySelector(".pets");
/*console.log(pets);*/

fans.addEventListener("mouseover", function(){
    fans.innerText="123K";
});
fish.addEventListener("mouseover", function(){
    fish.innerText="47K";
});
pets.addEventListener("mouseover", function(){
    pets.innerText="20K";
});

var toggleSwitch = document.querySelector("#toggle");
var ball = document.querySelector(".ball");
var quincyTxt = document.querySelector("h1");
var body = document.querySelector("body");

toggleSwitch.addEventListener("click", function (){
    if (body.classList.contains("light")){
        body.classList.remove("light");
        ball.classList.remove("move-right");
        quincyTxt.innerText="Stealth Quincy";
    } else {
        body.classList.add("light");
        ball.classList.add("move-right");
        quincyTxt.innerText="Party Quincy";
    }
});