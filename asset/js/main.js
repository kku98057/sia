Splitting();
const body = document.querySelector("body");
let scrollOn = true;
const fullBullets = [
  "01 메인",
  "02 보안",
  "03 발급방법",
  "04 사용방법",
  "05 필요한 곳",
  "06 프리셋",
];
let swiper = new Swiper(".full_container", {
  speed: 1000,
  direction: "vertical",
  watchOverflow: true,
  allowTouchMove: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    bulletClass: "full_bullet",
    bulletActiveClass: "full_bullet-active",
    renderBullet: function (index, className) {
      // return '<div class="' + className + '"><span>' + (fullBullets[index]) + '</span></div>';
      return `<div class="${className}"><span>${fullBullets[index]}</span></div>`;
    },
  },
  preventInteractionOnTransition: true,
  mousewheel: {
    sensitivity: 1,
    thresholdTime: 1000,
  },
  breakpoints: {
    0: { mousewheel: false },
    1100: {
      mousewheel: {
        sensitivity: 1,
        thresholdTime: 1000,
      },
    },
  },
  on: {
    transitionStart: function () {
      setTimeout(function () {
        swiper.params.touchReleaseOnEdges = false;
        swiper.params.mousewheel.releaseOnEdges = false;

        window.scroll(0, 0);
      });
    },
    reachEnd: function () {
      setTimeout(function () {
        swiper.params.touchReleaseOnEdges = true;
        swiper.params.mousewheel.releaseOnEdges = true;
      }, 500);
    },
    reachBeginning: function () {
      setTimeout(function () {
        swiper.params.touchReleaseOnEdges = true;
        swiper.params.mousewheel.releaseOnEdges = true;
      }, 500);
    },
    /**
     *다음 스와이프로 넘어가기전 애니메이션
     * @param {index} 다음 스와이프번호
     */
    slideNextTransitionStart: () => {
      setAni();
    },
    slideNextTransitionEnd: (index) => {
      if (index.activeIndex === 1) {
        endInfo();
      } else if (index.activeIndex === 2) {
        endIssue();
      } else if (index.activeIndex === 3) {
        endQr();
      } else if (index.activeIndex === 4) {
        endOk();
      } else if (index.activeIndex === 5) {
        endFreeset();
      }
    },
    slidePrevTransitionStart: () => {
      setAni();
    },
    slidePrevTransitionEnd: (index) => {
      if (index.activeIndex === 0) {
        endMain();
      } else if (index.activeIndex === 1) {
        endInfo();
      } else if (index.activeIndex === 2) {
        endIssue();
      } else if (index.activeIndex === 3) {
        endQr();
      } else if (index.activeIndex === 4) {
        endOk();
      } else if (index.activeIndex === 5) {
        endFreeset();
      }
    },
  },
});
let swiper3 = new Swiper(".okPhone", {
  effect: "fade",
  // centeredSlides: true,
  fadeEffect: {
    crossFade: false,
    // crossFade: true,
  },
});
let swiper2 = new Swiper(".okSlider", {
  loop: false,
  centeredSlides: true,
  slideToClickedSlide: true,
  speed: 1000,
  slidesPerView: 5,
  thumbs: {
    swiper: swiper3,
  },
  autoplay: {
    delay: 3000,
  },
  effect: "coverflow",
  coverflowEffect: {
    slideShadows: false,
    rotate: 0,
    depth: 120,
    stretch: -50,
  },
  breakpoints: {
    0: {
      slidesPerView: 3,
    },
    640: {
      slidesPerView: 5,
    },
  },
});

// animation
function setAni() {
  // 메인
  gsap.to(".mainTitle_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".mainTitle_p", {
    yPercent: 30,
    opacity: 0,
    duration: 0.3,
  });
  gsap.to(".keyvisual_btn", {
    opacity: 0,
    yPercent: 30,
    stagger: {
      amount: 0.3,
    },
  });
  const main = gsap.timeline();
  main
    .to(".phoneImg", {
      opacity: 0,
    })
    .to(
      ".idCardImg",
      {
        xPercent: 30,
        opacity: 0,
      },
      ">-=0.5"
    );

  // 보안

  gsap.to(".infoTitle_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".infoTitle_p", {
    yPercent: 30,
    opacity: 0,
    duration: 0.3,
  });

  gsap.to(".infoPhoneImg", {
    opacity: 0,
    yPercent: -30,
    duration: 0.2,
  });
  const info = gsap.timeline();
  info
    .to(".speechBubble_white", {
      opacity: 0,
      xPercent: -30,
    })
    .to(".infoTextAni", {
      text: "",
    });
  const info2 = gsap.timeline();
  info2
    .to(".speechBubble_blue", {
      opacity: 0,
      xPercent: 30,
    })
    .to(".infoTextAni_2", {
      text: "",
    });

  // 발급방법

  gsap.to(".issuanceTitle_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".wayAni", {
    yPercent: 30,
    opacity: 0,
  });
  gsap.to(".issuance_speechBubble", {
    opacity: 0,
  });
  gsap.to(".issuance_phone", {
    opacity: 0,
  });

  // 사용방법

  gsap.to(".qrTitle_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".qrTitle_h .blue img", {
    opacity: 0,
  });
  gsap.to(".wayAni2", {
    opacity: 0,
    yPercent: 30,
  });

  // 필요한곳

  gsap.to(".okTitle_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".okTitle_p", {
    opacity: 0,
    yPercent: 30,
  });
  gsap.to(".okslideWrap", {
    opacity: 0,
  });
  // 프리셋

  gsap.to(".freeset_h .char", {
    yPercent: 100,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".freeset_p", {
    yPercent: 30,
    opacity: 0,
  });
  gsap.to(".freeset_content", {
    top: 50,
    opacity: 0,
  });
}
/**
 * 보안 애니메이션
 */
function endInfo() {
  gsap.to(".infoTitle_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".infoTitle_p", {
    yPercent: 0,
    opacity: 1,
    duration: 0.3,
  });

  gsap.to(".infoPhoneImg", {
    opacity: 1,
    yPercent: 0,
    duration: 0.2,
  });
  const info = gsap.timeline();
  info
    .to(".speechBubble_white", {
      opacity: 1,
      xPercent: 0,
    })
    .to(".infoTextAni", {
      text: `맥주 사는데 이름, 주민번호, 주소까지<br> 다 보여줘야하나요?`,
    });
  const info2 = gsap.timeline();
  info2
    .to(".speechBubble_blue", {
      opacity: 1,
      xPercent: 0,
    })
    .to(".infoTextAni_2", {
      text: `기존 신분증과 달리 정보인증은 <br>필요한 정보만 골라서 제공할수 있습니다.`,
    });
}
/**
 * 발급방법 애니메이션
 */
function endIssue() {
  const tl = gsap.timeline();

  gsap.to(".issuanceTitle_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".wayAni", {
    yPercent: 0,
    opacity: 1,
  });

  tl.to(".issuance_phone", {
    opacity: 1,
    duration: 0.3,
  }).to(
    ".issuance_speechBubble",
    {
      opacity: 1,
      stagger: {
        amount: 0.3,
      },
    },
    ">-=0.3"
  );
}

/**
 * 사용방법 애니메이션
 */
function endQr() {
  const tl = gsap.timeline();
  tl.to(".qrTitle_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  }).to(
    ".qrTitle_h .blue img",
    {
      opacity: 1,
      duration: 0.3,
    },
    ">-=0.3"
  );

  gsap.to(".wayAni2", {
    opacity: 1,
    yPercent: 0,
  });
}

/**
 * 필요한곳 애니메이션
 */
function endOk() {
  // 필요한곳

  gsap.to(".okTitle_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".okTitle_p", {
    opacity: 1,
    yPercent: 0,
  });
  gsap.to(".okslideWrap", {
    opacity: 1,
  });
}

/**
 * 프리셋 애니메이션
 */
function endFreeset() {
  gsap.to(".freeset_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".freeset_p", {
    yPercent: 0,
    opacity: 1,
  });
  gsap.to(".freeset_content", {
    top: 0,
    opacity: 1,
    stagger: {
      amount: 0.3,
    },
  });
}

function endMain() {
  gsap.to(".mainTitle_h .char", {
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  gsap.to(".mainTitle_p", {
    yPercent: 0,
    opacity: 1,
    duration: 0.3,
  });
  gsap.to(".keyvisual_btn", {
    opacity: 1,
    yPercent: 0,
    stagger: {
      amount: 0.3,
    },
  });
  const main = gsap.timeline();
  main
    .to(".phoneImg", {
      opacity: 1,
    })
    .to(
      ".idCardImg",
      {
        xPercent: 0,
        opacity: 1,
        stagger: {
          amount: 0.3,
        },
      },
      ">-=0.5"
    );
}

function startAni() {
  const tl = gsap.timeline();

  tl.to(".loading", {
    yPercent: -100,
  })
    .from(
      ".mainTitle_h .char",
      {
        yPercent: 100,
        stagger: {
          amount: 0.3,
        },
      },
      ">-=0.25"
    )
    .from(
      ".mainTitle_p",
      {
        yPercent: 30,
        opacity: 0,
        duration: 0.3,
      },
      ">-=0.25"
    )
    .from(
      ".keyvisual_btn",
      {
        opacity: 0,
        yPercent: 30,
        stagger: {
          amount: 0.3,
        },
      },
      ">-=0.25"
    )
    .from(
      ".phoneImg",
      {
        opacity: 0,
        duration: 0.3,
      },
      ">-=0.5"
    )
    .from(
      ".idCardImg",
      {
        xPercent: 10,
        opacity: 0,
        stagger: {
          amount: 0.3,
        },
      },
      ">-=0.25"
    );
}
startAni();
