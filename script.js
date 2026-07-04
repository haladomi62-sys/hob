gsap.registerPlugin(ScrollTrigger);

/*=========================
LOADER
=========================*/

window.addEventListener("load", () => {

    gsap.to("#loader", {

        opacity: 0,

        duration: 1,

        delay: 1,

        onComplete: () => {

            document.getElementById("loader").style.display = "none";

        }

    });

});


/*=========================
MENU
=========================*/

const menu = document.querySelector(".menu");

const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

});


/*=========================
HERO ANIMATION
=========================*/

gsap.from(".hero-content h1", {

    y: 120,

    opacity: 0,

    duration: 1.6,

    ease: "power4.out"

});

gsap.from(".hero-content p", {

    y: 60,

    opacity: 0,

    delay: .4,

    duration: 1.3,

    ease: "power3.out"

});

gsap.from("header", {

    y: -100,

    opacity: 0,

    duration: 1

});

gsap.from(".left-nav", {

    x: -50,

    opacity: 0,

    duration: 1,

    delay: .5

});

gsap.from(".scroll-text", {

    x: 50,

    opacity: 0,

    duration: 1,

    delay: .5

});


/*=========================
HERO PARALLAX
=========================*/

gsap.to(".hero-img", {

    y: 180,

    scale: 1.25,

    ease: "none",

    scrollTrigger: {

        trigger: ".hero",

        start: "top top",

        end: "bottom top",

        scrub: true

    }

});


/*=========================
SECTION ANIMATION
=========================*/

gsap.utils.toArray(".story").forEach(section => {

    gsap.from(section.querySelector(".story-text"), {

        x: -120,

        opacity: 0,

        duration: 1.3,

        scrollTrigger: {

            trigger: section,

            start: "top 75%"

        }

    });

    gsap.from(section.querySelector(".story-image"), {

        x: 120,

        opacity: 0,

        duration: 1.3,

        scrollTrigger: {

            trigger: section,

            start: "top 75%"

        }

    });

});


/*=========================
IMAGE ZOOM
=========================*/

gsap.utils.toArray(".story-image img").forEach(img => {

    gsap.fromTo(img,

        {

            scale: 1.2

        },

        {

            scale: 1,

            ease: "none",

            scrollTrigger: {

                trigger: img,

                start: "top bottom",

                end: "bottom top",

                scrub: true

            }

        });

});
/*=========================
SCROLL PROGRESS
=========================*/

const progress = document.querySelector(".progress");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent = (scrollTop / scrollHeight) * 100;

    progress.style.width = percent + "%";

});


/*=========================
TEXT REVEAL
=========================*/

gsap.utils.toArray(".story-text h2").forEach(title => {

    gsap.from(title, {

        y: 80,

        opacity: 0,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {

            trigger: title,

            start: "top 85%"

        }

    });

});


gsap.utils.toArray(".story-text p").forEach(text => {

    gsap.from(text, {

        y: 40,

        opacity: 0,

        duration: .8,

        delay: .2,

        ease: "power2.out",

        scrollTrigger: {

            trigger: text,

            start: "top 90%"

        }

    });

});


gsap.utils.toArray(".story-text a").forEach(btn => {

    gsap.from(btn, {

        y: 30,

        opacity: 0,

        duration: .8,

        delay: .4,

        ease: "power2.out",

        scrollTrigger: {

            trigger: btn,

            start: "top 90%"

        }

    });

});


/*=========================
FOOTER
=========================*/

gsap.from("footer", {

    y: 100,

    opacity: 0,

    duration: 1.2,

    scrollTrigger: {

        trigger: "footer",

        start: "top 90%"

    }

});


/*=========================
MOUSE PARALLAX
=========================*/

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth - 0.5) * 40;

    const y = (e.clientY / window.innerHeight - 0.5) * 40;

    gsap.to(".hero-img", {

        x: x,

        y: y,

        duration: 1.5,

        ease: "power3.out"

    });

});


hero.addEventListener("mouseleave", () => {

    gsap.to(".hero-img", {

        x: 0,

        y: 0,

        duration: 1.5,

        ease: "power3.out"

    });

});


/*=========================
MENU CLOSE ON LINK CLICK
=========================*/

document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});


/*=========================
ACTIVE SECTION DOTS
=========================*/

const dots = document.querySelectorAll(".dot");

const sections = document.querySelectorAll(".hero, .story");

sections.forEach((section, index) => {

    ScrollTrigger.create({

        trigger: section,

        start: "top center",

        end: "bottom center",

        onEnter: () => {

            dots.forEach(dot => dot.classList.remove("active"));

            if (dots[index]) dots[index].classList.add("active");

        },

        onEnterBack: () => {

            dots.forEach(dot => dot.classList.remove("active"));

            if (dots[index]) dots[index].classList.add("active");

        }

    });

});


/*=========================
FADE IMAGES
=========================*/

document.querySelectorAll(".story-image img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        gsap.to(img, {

            scale: 1.08,

            duration: .8

        });

    });

    img.addEventListener("mouseleave", () => {

        gsap.to(img, {

            scale: 1,

            duration: .8

        });

    });

});


/*=========================
SMOOTH INTRO
=========================*/

gsap.from("body", {

    opacity: 0,

    duration: .8

});