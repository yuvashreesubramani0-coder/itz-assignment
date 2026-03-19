// script.js

// Ensure all HTML elements are loaded before running GSAP
document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Prepare Headline Text
    const headline = document.getElementById("headline");
    const rawText = "WELCOME ITZFIZZ";
    headline.innerHTML = ""; // Clear existing fallback content

    // Create spanned characters for staggered animations
    const charElements = rawText.split("").map(char => {
        if (char === " ") return `<span class="inline-block w-8 md:w-16"></span>`;
        return `<span class="inline-block opacity-0 translate-y-8 headline-char color-transition relative z-10">${char}</span>`;
    });
    headline.innerHTML = charElements.join("");

    /* 
     * 1. INITIAL LOAD ANIMATIONS
     */
    const tlLoad = gsap.timeline();

    // Fade in Nav Bar
    tlLoad.to("#navbar", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
    })
    // Bounce in letters staggering
    .to(".headline-char", {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "back.out(1.7)"
    }, "-=0.5")
    // Slide up the statistical cards
    .fromTo(".stat-card", {
        opacity: 0,
        y: 40
    }, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.4");


    /* 
     * 2. SCROLL-BASED ANIMATIONS
     */
    const car = document.getElementById("car");
    const trail = document.getElementById("trail");
    const allChars = document.querySelectorAll('.headline-char');

    // Make sure car starts outside the screen
    gsap.set(car, { x: -300 });

    const tlScroll = gsap.timeline({
        scrollTrigger: {
            trigger: "#hero-wrap",     // The 200vh container
            start: "top top",          // Start when top of hero-wrap hits top of viewport
            end: "bottom top",         // End when bottom of hero-wrap hits top of viewport
            scrub: true,               // Natural smoothing tied strictly to scroll
        }
    });

    const endX = window.innerWidth + 300; // Car drives entirely off screen right

    // Drive Car
    tlScroll.to(car, {
        x: endX,
        ease: "none",
    }, 0);

    // Expand laser trail behind the car
    tlScroll.to(trail, {
        width: "100%", // Extends across the screen
        ease: "none",
    }, 0);

    // Add interactivity - When car passes a letter, illuminate it
    let carWidth = car.offsetWidth || 300;

    tlScroll.eventCallback("onUpdate", function() {
        // Find current X center of the car image
        const currentCarX = gsap.getProperty(car, "x") + (carWidth / 2);

        // Iterate through all characters to toggle glow state
        allChars.forEach(char => {
            const rect = char.getBoundingClientRect();
            // X center of the character
            const charCenterX = rect.left + (rect.width / 2);

            // Light up character if the car has passed it
            if (currentCarX > charCenterX) {
                char.classList.add("glow-text");
            } else {
                char.classList.remove("glow-text");
            }
        });
    });

    // Refresh scroll triggers on resize to recalculate paths
    window.addEventListener("resize", () => {
        carWidth = car.offsetWidth || 300;
        ScrollTrigger.refresh();
    });
});
