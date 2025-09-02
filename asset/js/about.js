function keyvisual() {
  ScrollTrigger.matchMedia({
    all: () => {
      const tl = gsap.timeline();
      tl.to(".loading", {
        delay: 0.2,
        yPercent: -100,
      }).from(".keyvisual_title_h .char", {
        yPercent: 100,
        stagger: {
          amount: 0.5,
        },
      });
    },
  });
}
function about() {
  ScrollTrigger.saveStyles(
    ".about_title_h_maks, .about_title_p_mask, .about_content"
  );
  ScrollTrigger.matchMedia({
    "(min-width:1100px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about_title",
            toggleActions: "play reverse restart reverse",

            end: "100% 50%",
            start: "0 70%",
            scrub: true,
          },
        })
        .to(".about_title_h_maks", {
          xPercent: 100,
        })
        .to(
          ".about_title_p_mask",
          {
            xPercent: 100,
          },
          "-=0.25"
        );

      const tl2 = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about_contents",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
            end: "100% 30%",
          },
        })
        .from(".about_content", {
          yPercent: 20,
          opacity: 0,
          stagger: {
            amount: 0.3,
          },
        });
    },
    "(max-width:1099px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".about_title",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .to(".about_title_h_maks", {
          xPercent: 100,
        })
        .to(
          ".about_title_p_mask",
          {
            xPercent: 100,
          },
          "-=0.25"
        );

      const aboutContents = gsap.utils.toArray(".about_content");
      aboutContents.forEach((aboutContent) => {
        const tl2 = gsap
          .timeline({
            scrollTrigger: {
              trigger: ".about_contents",
              pin: true,
              scrub: 0.5,

              end: "+=3000",
            },
          })
          .to(aboutContents[0], {
            opacity: 0,
          })
          .to(aboutContents[1], {
            opacity: 1,
          })
          .to(aboutContents[1], {
            opacity: 0,
          })

          .to(aboutContents[2], {
            opacity: 1,
          });
      });
    },
  });
}
function svgAnimation() {
  ScrollTrigger.matchMedia({
    "(min-width:1100px)": () => {
      const contents = gsap.utils.toArray(".svg");

      contents.forEach((content) => {
        const paths = document.querySelectorAll("path");
        paths.forEach((path) => {
          const pathLength = path.getTotalLength();
          path.style.setProperty("--length-", pathLength);
        });
        const paths2 = content.querySelectorAll("path");
        paths2.forEach((path2) => {
          const tl = gsap
            .timeline({
              scrollTrigger: {
                trigger: content,
                toggleActions: "play reverse restart reverse",
                start: "0% 80%",
                end: "100% 30%",
              },
            })
            .to(path2, {
              strokeDashoffset: 0,
              duration: 0.5,
              ease: "none",
            });
        });
      });

      const rendingAnis = gsap.utils.toArray(".rendingAni");
      rendingAnis.forEach((rendingAni) => {
        const tl = gsap
          .timeline({
            scrollTrigger: {
              trigger: rendingAni,
              scrub: 0.5,

              end: "100% 30%",
            },
          })
          .to(rendingAni, {
            yPercent: -50,
          });
      });
    },
    "(max-width:1099px)": () => {
      const contents = gsap.utils.toArray(".svg");

      contents.forEach((content) => {
        const paths = document.querySelectorAll("path");
        paths.forEach((path) => {
          const pathLength = path.getTotalLength();
          path.style.setProperty("--length-", pathLength);
        });
        const paths2 = content.querySelectorAll("path");
        paths2.forEach((path2) => {
          const tl = gsap
            .timeline({
              scrollTrigger: {
                trigger: content,
                toggleActions: "play reverse restart reverse",
                start: "0% 80%",
                end: "100% 30%",
              },
            })
            .to(path2, {
              strokeDashoffset: 0,
              duration: 1,
              ease: "none",
            });
        });
      });

      const rendingAnis = gsap.utils.toArray(".rendingAni");
      rendingAnis.forEach((rendingAni) => {
        const tl = gsap
          .timeline({
            scrollTrigger: {
              trigger: rendingAni,
              scrub: 0.5,

              end: "100% 30%",
            },
          })
          .to(rendingAni, {
            yPercent: -50,
          });
      });
    },
  });
}
keyvisual();
about();
svgAnimation();
document.querySelectorAll("svg").forEach((svg) => {
  if (svg.complete) {
    ScrollTrigger.refresh();
  } else {
    svg.addEventListener("load", (svgLoaded) => ScrollTrigger.refresh());
  }
});
