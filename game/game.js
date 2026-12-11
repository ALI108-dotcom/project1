const input=document.getElementById("number");
const randomNumber=Math.floor(Math.random() * 100) + 1;
var msg=document.getElementById("message");
const liv=document.getElementById("Lives");
var Lives=10;
console.log(randomNumber);
function won() {
    var TargetNumber=Number(input.value);
    console.log(TargetNumber);
    Lives--;
    liv.textContent=Lives;
    if (TargetNumber==randomNumber){
        window.location.href="./win.html";
    }
    else if(Lives==0){
        window.location.href="./lose.html";
    }
    else if(TargetNumber>randomNumber){
        msg.innerHTML="Number is TOO high";
    }
    else{
        msg.innerHTML="Number is TOO small";
    }
}