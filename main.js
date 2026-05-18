let stars=document.getElementById("stars");
let moon=document.getElementById("moon");
let mountains3=document.getElementById("mountains3");
let mountains4=document.getElementById("mountains4");
let river=document.getElementById("river");
let boat=document.getElementById("boat");
let nouvil=document.querySelector(".nouvil");

window.onscroll = function(){
    let value =window.scrollY;
    stars.style.left = value + "px";
    moon.style.top = value *4 + "px";
   mountains3.style.top = value *2 + "px";
   mountains4.style.top = value *1.5 + "px";
   river.style.top = value + "px";
   boat.style.top = value + "px";
   boat.style.left = value *2.5 + "px";
   nouvil.style.fontSize = value +"px";
   if(scrollY>=70){
    nouvil.style.fontSize = 70 +"px";
    nouvil.style.position = "fixed";
   }
   if(scrollY>=478){
    nouvil.style.display = "none";
   }else{
    nouvil.style.display = "block";
   }
   if(scrollY>=127){
    document.querySelector(".main").style.background = "linear-gradient(rgb(6, 138, 214),rgb(11, 1, 53))"
   }else{
    document.querySelector(".main").style.background ="linear-gradient(rgb(78, 0, 68),rgb(11, 1, 53))"
   }

}