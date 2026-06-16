gsap.registerPlugin(ScrollTrigger);
var tl = gsap.timeline();

tl.from("nav h1, nav h4, nav button", {
  y: -30,
  duration: 0.8,
  delay: 0.5,
  opacity: 0,
  stagger: 0.15,
});

tl.from(".center-part1 h1", {
  x: -300,
  opacity: 0,
  duration: 0.5,
});

tl.from(".center-part1 p", {
  x: -100,
  opacity: 0,
  duration: 0.4,
});

tl.from(".center-part1 button", {
  opacity: 0,
  duration: 0.4,
});

tl.from(
  ".center-part2 img",
  {
    opacity: 0,
    duration: 0.5,
    x: 200,
  },
  "-=3",
);

tl.from(".section1bottom img", {
  opacity: 0,
  y: 30,
  stagger: 0.15,
  duration: 0.6,
  scrollTrigger: {
    trigger: ".section1bottom",
    scroller: "body",
    scrub: 2,
  },
});



var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section2",
    scroller: "body",
    scrub: 2,
  },
});

tl2.from(".services",{
x:-300,
opacity:0
})


gsap.registerPlugin(ScrollTrigger);

// 1st & 3rd box (LEFT se)
gsap.from(".left", {
  x: -200,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".container",
    start: "top 80%",
    scrub: 1,
  },
});

// 2nd & 4th box (RIGHT se)
gsap.from(".right", {
  x: 200,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".container",
    start: "top 80%",
    scrub: 1,
  },
});