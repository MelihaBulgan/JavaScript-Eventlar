//MOUSE EVENTLARI

//DOMContentLoaded  sayfa yüklendiğinde
//load              yüklendiğinde
//click             tek tıklama
//dblclick          çift tıklama
//mouseover         mouse üzerine geldiğinde
//mouseout          mouse ile o elementin üzerinden çıktığında
//mouseenter        sadece hedefteki element üzerinde çalışır onun içindeki elementleri etkilemez
//mouseleave        elementin dışına çıktığında

//document.addEventListener("DOMContentLoaded",run);
//window.addEventListener("load",run);

//function run(){
 //   alert("Sayfa Yüklendi");
//}

/*const cardTitle = document.querySelectorAll(".card-title")[1];

cardTitle.addEventListener("click",run);

function run(e)
{
    console.log(e.type);
}*/

//KLAVYE EVENTLARI

//keypress   harf ve sayılarda tetiklenir

//keydown    klavyedeki her şey çalışır

//keyup      tuştan elini kaldırdığında çalışan event


//document.addEventListener("keydown",run);

//function run(e){
   // console.log(e.key); 
   //console.log(e.keyCode);  //ASCII karşılığını verir
   //console.log(e.which);  aynı işe yarar
   //if(e.keyCode==116){
 //   alert("sayfa yenileme engellendi!");
   //}
   //e.prevenDefault();
//}

/*const cardTitle = document.querySelectorAll(".card-title")[0];
const input = document.querySelectorAll("#todoName");

input.addEventListener("keyup",run);

function run(e){
    console.log(e.target.value);
}*/


//INPUT EVENTLARI 

//focus  inputun içine odaklandığınızda çalışır
//blur   inputtan çıkıldığında
//copy   inputun içindeki veri kopyalandığında
//paste  kopyalanan bir şey inputa yapıştırılırsa
//cut    input içinden veri kesildiğinde
//select input içinden bir şeyi seçtiğinizde 

const todo = document.querySelectorAll("#todoName");

//todo.addEventListener("focus",run);
//todo.addEventListener("blur",run);
//todo.addEventListener("copy",run);
//todo.addEventListener("paste",run);
//todo.addEventListener("cut",run);
todo.addEventListener("select",run);

function run(e){
    console.log(e.type);
}