/*=========================================
  PORTFOLIO JAVASCRIPT
  Author: Sivasankari Portfolio
=========================================*/

// ================================
// LOADER
// ================================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 600);

});

// ================================
// TYPING ANIMATION
// ================================

const typingText = document.getElementById("typing");

const professions = [

    "Computer Science Engineer",

    "Full Stack Developer",

    "AI Enthusiast",

    "UI/UX Designer",

    "Java Developer",

    "Frontend Developer"

];

let professionIndex = 0;

let charIndex = 0;

let deleting = false;

function typeAnimation() {

    if (!typingText) return;

    let current = professions[professionIndex];

    if (!deleting) {

        typingText.textContent = current.substring(0, charIndex);

        charIndex++;

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeAnimation, 1500);

            return;

        }

    } else {

        typingText.textContent = current.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            professionIndex++;

            if (professionIndex >= professions.length)

                professionIndex = 0;

        }

    }

    setTimeout(typeAnimation, deleting ? 50 : 100);

}

typeAnimation();


// ================================
// STICKY HEADER
// ================================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 80) {

        header.style.background = "rgba(255,255,255,.92)";

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    } else {

        header.style.background = "rgba(255,255,255,.25)";

        header.style.boxShadow = "none";

    }

});

// ================================
// MOBILE MENU
// ================================

const menu = document.querySelector(".menu");

const nav = document.querySelector("nav ul");

if (menu) {

    menu.addEventListener("click", () => {

        if (nav.style.display === "flex") {

            nav.style.display = "none";

        } else {

            nav.style.display = "flex";

            nav.style.flexDirection = "column";

            nav.style.position = "absolute";

            nav.style.top = "80px";

            nav.style.right = "20px";

            nav.style.background = "#fff";

            nav.style.padding = "20px";

            nav.style.borderRadius = "15px";

            nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.2)";

        }

    });

}

// ================================
// SCROLL REVEAL
// ================================

const revealElements = document.querySelectorAll(

".edu-card,.skill-box,.project-card,.exp-card,.contact-card,.resume-box,.about-container"

);

function reveal() {

    const trigger = window.innerHeight - 100;

    revealElements.forEach((item) => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";

            item.style.transform = "translateY(0px)";

        }

    });

}

revealElements.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform = "translateY(80px)";

    item.style.transition = "1s";

});

window.addEventListener("scroll", reveal);

reveal();

// ================================
// ACTIVE NAV LINK
// ================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ================================
// COUNTER ANIMATION
// ================================

const counters = document.querySelectorAll(".counter");

const speed = 200;

function runCounter() {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / speed;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(runCounter, 20);

        } else {

            counter.innerText = target;

        }

    });

}

runCounter();

// ================================
// SCROLL TO TOP BUTTON
// ================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

topButton.id = "topBtn";

topButton.style.position = "fixed";

topButton.style.bottom = "30px";

topButton.style.right = "30px";

topButton.style.width = "50px";

topButton.style.height = "50px";

topButton.style.border = "none";

topButton.style.borderRadius = "50%";

topButton.style.background = "#00A8FF";

topButton.style.color = "#fff";

topButton.style.fontSize = "22px";

topButton.style.cursor = "pointer";

topButton.style.display = "none";

topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// ================================
// DARK MODE
// ================================

const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

document.body.appendChild(darkButton);

darkButton.id = "darkBtn";

darkButton.style.position = "fixed";

darkButton.style.bottom = "95px";

darkButton.style.right = "30px";

darkButton.style.width = "50px";

darkButton.style.height = "50px";

darkButton.style.borderRadius = "50%";

darkButton.style.border = "none";

darkButton.style.cursor = "pointer";

darkButton.style.background = "#111";

darkButton.style.color = "#fff";

darkButton.style.fontSize = "20px";

darkButton.style.zIndex = "999";

let dark = false;

darkButton.onclick = function () {

    dark = !dark;

    if (dark) {

        document.body.style.background = "#0f172a";

        document.body.style.color = "white";

        darkButton.innerHTML = "☀️";

    } else {

        document.body.style.background = "";

        document.body.style.color = "#222";

        darkButton.innerHTML = "🌙";

    }

};

// ================================
// PROJECT CARD HOVER
// ================================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});

// ================================
// BUTTON RIPPLE EFFECT
// ================================

document.querySelectorAll(".btn,.btn2").forEach(btn => {

    btn.addEventListener("click", function(e){

        let x = e.clientX - e.target.offsetLeft;

        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement("span");

        ripple.style.left = x + "px";

        ripple.style.top = y + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

