const change = document.getElementById("change")
change.addEventListener("click", change_all)

function change_all(){
     if(document.getElementsByTagName("div")[0].innerHTML==="Васильева") {
         document.getElementsByTagName("div")[0].innerHTML = "Vasilyeva"
         document.getElementsByTagName("div")[1].innerHTML = "Vasilisa"
         document.getElementsByTagName("div")[2].innerHTML = "Vasilyevna"
         document.getElementsByTagName("div")[3].innerHTML="Female &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 08.07.1989"
         document.getElementsByTagName("div")[6].innerHTML="UMVD FOR THE YAROSLAVL REGION"
         document.getElementsByTagName("div")[7].innerHTML="G. RYBINSK"
     }
     else{
         document.getElementsByTagName("div")[0].innerHTML="Васильева"
         document.getElementsByTagName("div")[1].innerHTML="Василиса"
         document.getElementsByTagName("div")[2].innerHTML="Васильевна"
         document.getElementsByTagName("div")[3].innerHTML="Жен &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 08.07.1989"
         document.getElementsByTagName("div")[6].innerHTML="УМДВ ПО ЯРОСЛАВКОЙ ОБЛАСТИ"
         document.getElementsByTagName("div")[7].innerHTML="Г.РЫБИНСК"

     }
}