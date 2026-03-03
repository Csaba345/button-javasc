let bodyElem=document.querySelector("body")
bodyElem.innerHTML='<button>Irj</button>'
let gombElem=document.querySelectorAll("button")
console.log(gombElem[0])
gombElem[0].addEventListener("click",function (){
    bodyElem.innerHTML+='<p id="szoveg">Jó munka!</p>'
    let pElem = document.getElementById("szoveg")
    console.log(pElem);
    esemenyKezelok(pElem);

    
})

function esemenyKezelok(pElem){
    pElem.addEventListener("mouseover",function() {
    pElem.classList.add("formazas")
    });
    pElem.addEventListener("mouseout",function() {
    pElem.classList.remove("formazas")
    });
}



