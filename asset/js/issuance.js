gsap.registerPlugin(ScrollTrigger);
window.addEventListener("load", () => {
  keyvisualAni();
});

// keyvisual 로테이션
const keyvisualImg1 = document.querySelector(".keyvisual_img1");
const keyvisualImg2 = document.querySelector(".keyvisual_img2");
const keyvisualImg3 = document.querySelector(".keyvisual_img3");
const keyvisualImg5 = document.querySelector(".keyvisual_img5");
let time1 = 0;
let time2 = 0;
let time3 = 0;

function keyvisualAni() {
  keyvisualImg1.style.transform = `translate(30%, -45%) rotate(${(time1 += 0.3)}deg)`;
  keyvisualImg2.style.transform = `translate(40%, -55%) rotate(${(time2 += 0.4)}deg)`;
  keyvisualImg3.style.transform = `translate(30%, -55%) rotate(${(time3 -= 0.5)}deg)`;

  requestAnimationFrame(keyvisualAni);
}

// 로딩
const tl = gsap.timeline();
tl.to(".loading", {
  delay: 0.1,
  yPercent: -100,
})
  .from(
    ".keyvisualTitle_h .char",
    {
      yPercent: 100,
      stagger: {
        amount: 0.3,
      },
    },
    ">-=0.5"
  )
  .from(
    ".keyvisualTitle_p",
    {
      yPercent: 30,
      opacity: 0,
    },
    ">-=0.4"
  )
  .from(
    ".keyvisual_img",
    {
      opacity: 0,
      stagger: {
        amount: 1,
      },
    },
    ">-=0.4"
  );

function info() {
  ScrollTrigger.saveStyles(
    ".info_mask_1, .info_mask_2, .manage_title_h, .manage_text_p, .manage_span_mask, .issuance_content"
  );
  ScrollTrigger.matchMedia({
    "(min-width:1100px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".info_now",
            scrub: true,

            end: "100% 50%",
          },
        })
        .to(".info_mask_1", {
          xPercent: -100,
        })
        .to(
          ".info_mask_2",
          {
            xPercent: 100,
          },
          ">-=0.5"
        );

      const tl2 = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".manage_wrap",
            start: "0 70%",

            toggleActions: "play reverse restart reverse",
          },
        })
        .from(".manage_title_h", {
          opacity: 0,
          yPercent: 20,
          stagger: {
            amount: 0.3,
          },
        })
        .from(
          ".manage_text_p",
          {
            opacity: 0,
            yPercent: 20,
          },
          "-=0.3"
        )
        .to(
          ".manage_span_mask",
          {
            width: 0,
          },
          ">-=0.5"
        );
      const tl3 = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".issuance_wrap",
            start: "0 70%",

            toggleActions: "play reverse restart reverse",
          },
        })
        .from(".issuance_content", {
          yPercent: 10,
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
            trigger: ".info_now",
            scrub: true,
            end: "100% 50%",
          },
        })
        .to(".info_mask_1", {
          xPercent: -100,
        })
        .to(
          ".info_mask_2",
          {
            xPercent: 100,
          },
          ">-=0.5"
        );

      const tl2 = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".manage_wrap",
            start: "0 70%",

            toggleActions: "play reverse restart reverse",
          },
        })
        .from(".manage_title_h", {
          opacity: 0,
          yPercent: 20,
          stagger: {
            amount: 0.3,
          },
        })
        .from(
          ".manage_text_p",
          {
            opacity: 0,
            yPercent: 20,
          },
          "-=0.3"
        )
        .to(
          ".manage_span_mask",
          {
            width: 0,
          },
          ">-=0.5"
        );

      const contents = gsap.utils.toArray(".issuance_content");
      contents.forEach((content) => {
        const tl3 = gsap
          .timeline({
            scrollTrigger: {
              trigger: content,
              start: "0 70%",

              end: "100% 20%",
              toggleActions: "play reverse restart reverse",
            },
          })
          .from(content, {
            yPercent: 10,
            opacity: 0,
          });
      });
    },
  });
}
function sign() {
  ScrollTrigger.saveStyles(".sign_title_h .char, .sign_btn");
  ScrollTrigger.matchMedia({
    "(min-width:1100px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".sign_title",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .from(".sign_title_h .char", {
          yPercent: 100,
          stagger: {
            amount: 0.3,
          },
        })
        .from(".sign_btn", {
          yPercent: 10,
          opacity: 0,
          stagger: {
            amount: 0.2,
          },
        });
    },
    "(max-width:1099px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".sign_title",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .from(".sign_title_h .char", {
          yPercent: 100,
          stagger: {
            amount: 0.3,
          },
        })
        .from(".sign_btn", {
          yPercent: 10,
          opacity: 0,
          stagger: {
            amount: 0.2,
          },
        });
    },
  });
}
function del() {
  ScrollTrigger.saveStyles(
    ".delete_title_p .char, .delete_title_h .char,  .delete_content"
  );
  ScrollTrigger.matchMedia({
    "(min-width:1100px)": () => {
      const tl = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".delete_title",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .from(".delete_title_p .char", {
          yPercent: 100,
          stagger: {
            amount: 0.3,
          },
        })
        .from(
          ".delete_title_h .char",
          {
            yPercent: 100,
            stagger: {
              amount: 0.3,
            },
          },
          "-=0.3"
        );

      const tl2 = gsap
        .timeline({
          scrollTrigger: {
            trigger: ".delete_contents",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .from(".delete_content", {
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
            trigger: ".delete_title",
            toggleActions: "play reverse restart reverse",
            start: "0 70%",
          },
        })
        .from(".delete_title_p .char", {
          yPercent: 100,
          stagger: {
            amount: 0.3,
          },
        })
        .from(
          ".delete_title_h .char",
          {
            yPercent: 100,
            stagger: {
              amount: 0.3,
            },
          },
          "-=0.3"
        );
      const contents = gsap.utils.toArray(".delete_content");
      contents.forEach((content) => {
        const tl2 = gsap
          .timeline({
            scrollTrigger: {
              trigger: content,
              toggleActions: "play reverse restart reverse",
              start: "0 70%",
            },
          })
          .from(content, {
            yPercent: 20,
            opacity: 0,
            stagger: {
              amount: 0.3,
            },
          });
      });
    },
  });
}
info();
sign();
del();

document.querySelectorAll("img").forEach((img) => {
  if (img.complete) {
    ScrollTrigger.refresh();
  } else {
    img.addEventListener("load", (imgLoaded) => ScrollTrigger.refresh());
  }
});
