const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

setInterval(() => {

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);

}, 5000);

const facilities = {

dining:{
image:"resturant1.png",
title:"Fine Dining",
text:"World-class culinary experiences with breathtaking ocean views."
},

spa:{
image:"spa1.png",
title:"Spa & Wellness",
text:"Rejuvenate your body and mind in our tropical wellness sanctuary."
},

gym:{
image:"gym1.png",
title:"Ocean View Gym",
text:"State-of-the-art fitness facilities overlooking the ocean."
},

kids:{
image:"kidsplay.png",
title:"Kids Adventure Zone",
text:"Safe, exciting and unforgettable family fun."
},

lounge:{
image:"about.png",
title:"Gaming Lounge",
text:"Premium entertainment and relaxation experiences."
},

bonfire:{
image:"bonfire1.png",
title:"Beach Bonfire",
text:"Magical evenings under the stars by the sea."
},

yoga:{
image:"yoga1.png",
title:"Sunrise Yoga",
text:"Find balance and serenity overlooking the ocean."
},

kayaking:{
image:"kayaking1.png",
title:"Luxury Kayaking",
text:"Explore crystal-clear waters and hidden coastal beauty."
},

cinema:{
image:"cinema1.png",
title:"Outdoor Cinema",
text:"Watch movies beneath the stars in paradise."
}

};

function changeFacility(name){

document.getElementById("facilityImage").src =
facilities[name].image;

document.getElementById("facilityTitle").innerText =
facilities[name].title;

document.getElementById("facilityText").innerText =
facilities[name].text;

}

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

header.classList.toggle(
"scrolled",
window.scrollY > 50
);

});

const menuToggle =
document.querySelector(".menu-toggle");

const navLinks =
document.querySelector(".nav-links");

const closeMenu =
document.querySelector(".close-menu");

const overlay =
document.querySelector(".menu-overlay");

menuToggle.addEventListener("click",()=>{

navLinks.classList.add("active");

overlay.classList.add("active");

});

closeMenu.addEventListener("click",()=>{

navLinks.classList.remove("active");

overlay.classList.remove("active");

});

overlay.addEventListener("click",()=>{

navLinks.classList.remove("active");

overlay.classList.remove("active");

});