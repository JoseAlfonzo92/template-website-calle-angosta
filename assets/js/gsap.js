window.addEventListener('DOMContentLoaded', () => {
  gsap.from("main h1", {
     y: -50, opacity: 0,
      duration: 1,
       ease: "power3.out" 
      });

  gsap.from("main p", {
     y: -30, opacity: 0,
      duration: 1, 
      delay: 0.5, 
      ease: "power3.out" 
    });

  gsap.from("main ul li", {
     x: -50, 
     opacity: 0,
      duration: 0.8, 
      delay: 1, 
      stagger: 0.2,
       ease: "power3.out" 
      });

  gsap.from("main button", {
     scale: 0.8,
      opacity: 0,
       duration: 1,
        delay: 2,
         ease: "elastic.out(1, 0.5)" 
        });

});


document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from("#experiencia h2", {
    scrollTrigger: {
      trigger: "#experiencia h2",
      start: "top 80%",
    },
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  gsap.from("#experiencia p", {
    scrollTrigger: {
      trigger: "#experiencia p",
      start: "top 80%",
    },
    y: -30,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power3.out"
  });

  gsap.from(".experience-card", {
  scrollTrigger: {
    trigger: ".experience-cards-wrapper",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.3,
  ease: "power3.out"
});


  gsap.from(".experience-list li", {
    scrollTrigger: {
      trigger: ".experience-cards-wrapper",
      start: "top 70%",
    },
    x: -20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    delay: 0.5,
    ease: "power2.out"
  });
});





