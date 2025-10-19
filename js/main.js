let lineas = document.querySelectorAll(".linea");
let burger = document.querySelector(".burger");
let menu = document.querySelector(".menu");

burger.addEventListener("click", ()=>{
    menu.classList.toggle("activo");
    lineas.forEach(linea=>{
        linea.classList.toggle("activa");
    })
})