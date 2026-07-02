const images=[
"image1.jpeg",
"image2.jpeg",
"image3.jpeg"
];

let current=0;

const slider=document.getElementById("slider");

function showImage(){
    slider.src=images[current];
}

document.getElementById("next").onclick=function(){

    current++;

    if(current>=images.length){
        current=0;
    }

    showImage();

}

document.getElementById("prev").onclick=function(){

    current--;

    if(current<0){
        current=images.length-1;
    }

    showImage();

}

setInterval(function(){

    current++;

    if(current>=images.length){
        current=0;
    }

    showImage();

},3000);
// FAQ Toggle

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;
        const icon = button.querySelector(".icon");

        if (answer.style.display === "block") {

            answer.style.display = "none";
            icon.textContent = "+";

        } else {

            answer.style.display = "block";
            icon.textContent = "−";

        }

    });

});
// Mobile Menu

const menu = document.querySelector(".menu");
const mobileMenu = document.getElementById("mobileMenu");

menu.addEventListener("click", function () {
    mobileMenu.classList.add("active");
});

function closeMenu() {
    mobileMenu.classList.remove("active");
}
function fakeLoading(event){

    event.preventDefault();

    closeMenu();

    document.getElementById("loader").style.display="block";

    setTimeout(function(){

        document.getElementById("loader").style.display="none";

    },2000);

}