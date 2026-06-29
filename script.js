// ==========================================
// HERO BACKGROUND SLIDER
// ==========================================

const hero = document.querySelector(".hero");

const heroImages = [

"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80",

"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",

"https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1600&q=80"

];

let current = 0;

setInterval(function(){

current++;

if(current >= heroImages.length){

current = 0;

}

hero.style.backgroundImage = `url(${heroImages[current]})`;

},5000);


// ==========================================
// SCROLL TO MENU
// ==========================================

const heroButton = document.querySelector(".hero-content button");

heroButton.addEventListener("click",function(){

document.querySelector("#menu").scrollIntoView({

behavior:"smooth"

});

});


// ==========================================
// ORDER BUTTON
// ==========================================

const orderButtons = document.querySelectorAll(".card button");

orderButtons.forEach(function(button){

button.addEventListener("click",function(){

alert("☕ Terima kasih!\nPesanan Anda berhasil ditambahkan.");

});

});


// ==========================================
// CONTACT FORM
// ==========================================

const form = document.querySelector("form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("📩 Terima kasih!\nPesan Anda berhasil dikirim.");

form.reset();

});


// ==========================================
// HEADER SCROLL
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll",function(){

if(window.scrollY > 50){

header.style.background = "#3e2723";

}else{

header.style.background = "rgba(0,0,0,.75)";

}

});


// ==========================================
// IMAGE GALLERY ZOOM
// ==========================================

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(function(img){

img.addEventListener("click",function(){

window.open(img.src,"_blank");

});

});


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="25px";
topBtn.style.bottom="25px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.background="#6f4e37";
topBtn.style.color="white";
topBtn.style.fontSize="22px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";
topBtn.style.boxShadow="0 5px 15px rgba(0,0,0,.3)";
topBtn.style.zIndex="999";

window.addEventListener("scroll",function(){

if(window.scrollY > 400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

});


// ==========================================
// FADE ANIMATION
// ==========================================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition=".6s";

observer.observe(card);

});


// ==========================================
// SOCIAL ICON
// ==========================================

const social = document.querySelectorAll(".social i");

social.forEach(icon=>{

icon.addEventListener("click",function(){

alert("Menuju halaman media sosial CoffeeTime ☕");

});

});


// ==========================================
// WELCOME MESSAGE
// ==========================================

console.log("CoffeeTime Website Loaded Successfully ☕");