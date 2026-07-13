const slides = document.querySelectorAll(".slide");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let indice = 0;

function mostrarSlide(i){

    slides.forEach(slide => slide.classList.remove("active"));

    slides[i].classList.add("active");

}

next.addEventListener("click",()=>{

    indice++;

    if(indice >= slides.length){
        indice = 0;
    }

    mostrarSlide(indice);

});

prev.addEventListener("click",()=>{

    indice--;

    if(indice < 0){
        indice = slides.length-1;
    }

    mostrarSlide(indice);

});