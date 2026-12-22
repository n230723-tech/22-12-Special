let section1=document.getElementById('section1');
let section2=document.getElementById('section2');
let section3=document.getElementById('section3');
let section4=document.getElementById('section4');

let button=document.getElementById('btn');
button.onclick=function(){
    let name=document.getElementById('username').value.trim();
    if (name===""){
        alert("Please enter ur name!");
        return;
    }
    document.getElementById('greeting').innerText=
    "Hey,"+name+"!❤️";

    section1.classList.add("hidden");
    section2.classList.remove("hidden");
}

let submit=document.getElementById('sbt');
submit.addEventListener("click",function(event){
    event.preventDefault(); 
    let answer=document.getElementById("guess").value.trim().toLowerCase();

    if(answer===""){
        alert("Please enter ur guess!");
        return;
    }
    section2.classList.add("hidden");
    if(
        answer==="maths day" || answer==="mathematics day"
        || answer==="national mathematics day" 
    ){
        section3.classList.remove("hidden");
    }
    else{
         section4.classList.remove("hidden");
    }
});