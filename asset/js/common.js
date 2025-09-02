Splitting();
const menuBtn = document.querySelector(".menu");
const menuWrap = document.querySelector(".menuWrap");
const menuBars = document.querySelectorAll(".menubar");

let menuToggle = true;

menuBtn.addEventListener("click", () => {
  if (menuToggle) {
    menuBars.forEach((menuBar) => {
      menuBar.classList.add("active");
    });
    const tl = gsap.timeline();
    tl.to(".menuWrap", {
      height: "100vh",
    })
      .to(
        ".menu_bg",
        {
          height: "100%",
          stagger: {
            amount: 0.3,
          },
        },
        "-=0.5"
      )
      .fromTo(
        ".menuUl_list .char",
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          stagger: {
            amount: 0.5,
          },
        }
      );

    menuToggle = false;
  } else {
    menuBars.forEach((menuBar) => {
      menuBar.classList.remove("active");
    });
    const tl = gsap.timeline();
    tl.to(".menuUl_list .char", {
      yPercent: 100,
      stagger: {
        amount: 0.5,
      },
    })
      .to(".menu_bg", {
        height: "0%",
        stagger: {
          amount: 0.3,
          from: "end",
        },
      })
      .to(".menuWrap", {
        height: "0vh",
      });

    menuToggle = true;
  }
});
