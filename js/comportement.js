// Check pour les options de couleurs du Stockage local
let mainColors = localStorage.getItem("color_option");

if(mainColors != null){
    document.documentElement.style.setProperty('--main-color', mainColors);
    
    //Supprimer la class "active" from tous les "li"
    document.querySelectorAll(".colors-list li").forEach(element => {
        element.classList.remove("active");
    //Ajouter la classe "active" sur l'element "active"
    if(element.dataset.color === mainColors){
        //ajouter la class "active"
        element.classList.add("active");
    }
    });
}

//Random Arriere plan Option
let backgroundOption = true;
//Variable pour controler l'interval des arrieres plan
let backgroundInterval;

//Check pour Random Bakcground Item dans le stockage local
let backgroundLocalItem = localStorage.getItem("background_option");

//check Si y'a une image dans le stockage local
if(backgroundLocalItem !== null){

    if(backgroundLocalItem === 'true'){
        backgroundOption = true;
    }
    else{
        backgroundOption = false;
    }
    
    //Enlever la classe "active" des "span's"
    document.querySelectorAll(".random-backgrounds span").forEach(element => {
        element.classList.remove("active");
    });

    if(backgroundLocalItem == 'true'){
        document.querySelector(".random-backgrounds .yes").classList.add("active");
    }
    else{
        document.querySelector(".random-backgrounds .no").classList.add("active");    
    }
}

//Basculer Le menu, l'icone n'apparait pas pour quelque raison
document.querySelector(".toggle-settings .fa-gear").onclick = function(){
    //class pour qu'il fait une rotation sur lui meme, Ne marche pas ...
    this.classList.toggle("fa-spin");
    // class pour ouvrir les parametres (doc jquery)
    document.querySelector(".settings-box").classList.toggle("open");    
}

//Pour changer la couleur du site
const colorsLi = document.querySelectorAll(".colors-list li");
//Loop sur les "li's"
colorsLi.forEach(li => {
    //click sur les elements du "li"
    li.addEventListener("click", (e) =>{
        //Choisir La couleur
        document.documentElement.style.setProperty('--main-color', e.target.dataset.color);
        //Choisir la couleur du stockage local
        localStorage.getItem("color_option", e.target.dataset.color);
        
        handleActive(e); //ligne 226-232 function
    });
});

//Semblable à celle au dessus îîî

//Pour changer l'arriere plan du site
const randomBackEl = document.querySelectorAll(".random-backgrounds span");
//Loop sur les spans
randomBackEl.forEach(span => {
    //click sur les elements du "span"
    span.addEventListener("click", (e) => {

        handleActive(e); //ligne 226-232 function

        if(e.target.dataset.background === 'yes'){
            backgroundOption = true;
            randomizeImgs();
            localStorage.setItem("background_option", true);
        }
        else{
            backgroundOption = false;
            clearInterval(backgroundInterval);  
            localStorage.setItem("background_option", false);         
        }
    });
});

// Selectionner Les Elements Du Landing Page
let landingPage = document.querySelector(".landing-page");
// Recupere mon Array D'images
let imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

//Fonction pour randomizer Imgs
function randomizeImgs(){
    if(backgroundOption === true){
        backgroundInterval = setInterval(() =>{
            // Get Random Number
            let randomNumber = Math.floor(Math.random() * imgsArray.length);
            //Depasse pas le Numero =<4
            // Changer Image Du Background toute les 5 secondes
            landingPage.style.backgroundImage = 'url("imgs/'+imgsArray[randomNumber]+'")'; 
        }, 5000) 
    }
}
randomizeImgs();
/***************************************************************************************** */

//Selectionner mes compétences

let ourSkills = document.querySelector(".skills");
// petite animation MySkils lors du scrolling
window.onscroll = function(){
    //Skills offset Top
    let skillsOffsetTop = ourSkills.offsetTop
    
    //Skills outer height
    let skillsOuterHeight = ourSkills.offsetHeight
    
    //Window Height
    let windowHeight = this.innerHeight;

    //Window ScrollingTop
    let windowScrollTop = this.pageYOffset;

    if(windowScrollTop > (skillsOffsetTop + skillsOuterHeight - windowHeight)){
        //this.console.log('Le Niveaau de Compétence Atteint')
        let allSkills = document.querySelectorAll(".skill-box .skill-progress span");
        
        allSkills.forEach(skill => {
            skill.style.width = skill.dataset.progress; 
        });
    }
};

//Creer un "popup" avec les images
let ourGallery = document.querySelectorAll(".gallery img");
ourGallery.forEach(img => {
    img.addEventListener('click', (e) =>{
        //Creer un overlay element
        let overlay = document.createElement("div");
        //Ajouter class to Overlay
        overlay.className = 'popup-overlay';
        //Ajouter l'overlay au Body (append)
        document.body.appendChild(overlay);
        //Creer le PopupBox
        let popupBox = document.createElement("div");
        //Ajouter la class to the popupBox 
        popupBox.className = 'popup-box';

        if(img.alt !== null){
            //Creer le heading
            let imgHeading = document.createElement("h3");
            //Creer un text pour le Heading
            let imgText = document.createTextNode(img.alt);
            //Ajouter le text au heading
            imgHeading.appendChild(imgText);
            //Ajouter le heading au PopupBox
            popupBox.appendChild(imgHeading);
        }

        //Creer l'image
        let popupImage = document.createElement("img");
        //Set la src d'image
        popupImage.src = img.src;
        // Ajouter l'image au popupBox
        popupBox.appendChild(popupImage);
        //Ajouter le PopupBox au Body
        document.body.appendChild(popupBox);

        //Creer le span pour fermer 
        let closeButton = document.createElement("span");
        //Creer le Boutton
        let closeButtonText = document.createTextNode("X");
        //Ajouter un text au boutton
        closeButton.appendChild(closeButtonText);
        //Ajouter la class au boutton
        closeButton.className = 'close-button';
        //Ajouter le boutton au popupBox
        popupBox.appendChild(closeButton);

    });
});

//Fermer le Popup avec le boutton creer 
document.addEventListener("click", function(e){
    if(e.target.className == 'close-button'){
        //Supprimer le Popup
        e.target.parentNode.remove();
        //SUpprimer le Overlay
        document.querySelector(".popup-overlay").remove();
    }
})

//Slectionner tous les Bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet");

//Slectionner tous les Links
const allLinks = document.querySelectorAll(".links a");

function scrollToSomewhere(elements){
    elements.forEach(ele => {
        ele.addEventListener("click", (e) => {
            e.preventDefault();
            //me permet de naviguer entre les liens
            document.querySelector(e.target.dataset.section).scrollIntoView({
                //https://developer.mozilla.org/fr/docs/Web/API/Element/scrollIntoView
                //WebAPI
                behavior: 'smooth'
            });
        });
    });
}
scrollToSomewhere(allBullets);
scrollToSomewhere(allLinks);

//Gérer la classe "active"
function handleActive(ev) {
    //Supprimer la class "active" from tous les childs
    ev.target.parentElement.querySelectorAll(".active").forEach(element =>{
        element.classList.remove("active");        
    });
    //Ajouter la class "active" sur la couleur choisi
    ev.target.classList.add("active");
}

let bulletsSpan = document.querySelectorAll(".bullets-option span");

let bulletsContainer = document.querySelector(".nav-bullets");

let bulletLocalItem = localStorage.getItem("bullets_option");
if(bulletLocalItem !== null){
    bulletsSpan.forEach(span =>{
        span.classList.remove("active");
    });

    if(bulletLocalItem === 'block'){
        bulletsContainer.style.display ='block';
        document.querySelector(".bullets-option .yes").classList.add("active");
    }else{
        bulletsContainer.style.display ='none';
        document.querySelector(".bullets-option .no").classList.add("active");
    }
}

bulletsSpan.forEach(span => {
    span.addEventListener("click", (e) =>{
        if(span.dataset.display === 'show'){
            bulletsContainer.style.display ='block';

            localStorage.setItem("bullets_option", 'block');

        }else{
            bulletsContainer.style.display ='none';

            localStorage.setItem("bullets_option", 'none');
        }
        handleActive(e);
    });
});

//Reset Button
document.querySelector(".reset-options").onclick = function (){
    //1st clear the local storage
    localStorage.clear();
    //localStorage.removeItem("color_option");
    //localStorage.removeItem("background_option");
    //localStorage.removeItem("bullets_option");
    //On peut utiliser meme ces 3 ligne de commentaire au lieu du clear
    //mais dans notre cas ca ne nous met pas de problemes si on supprime
    // tous le stockage local
    
    //2nd Reload the site
    window.location.reload();
};

//Toggle Menu
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".links");

toggleBtn.onclick = function(e){
    //Arreter La Propagation
    e.stopPropagation();

    //Toggle class "menu-active" sur le boutton
    this.classList.toggle("menu-active");
    //Toggle class "open" sur les liens
    tLinks.classList.toggle("open");
};

//Click Anywhere outside Menu and Toggle le Boutton
document.addEventListener("click", (e) => {
    
    if(e.target !== toggleBtn && e.target !== tLinks){
        //Check Si le menu est Ouvert
        if(tLinks.classList.contains("open")){
            //Toggle class "menu-active" sur le boutton
            toggleBtn.classList.toggle("menu-active");
            //Toggle class "open" sur les liens
            tLinks.classList.toggle("open");            
        }
    }
});
//Arreter la propagation du menu
tLinks.onclick = function (e){
    e.stopPropagation();
}
