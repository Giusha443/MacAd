document.addEventListener("DOMContentLoaded", () => {
  function Adanimation() {
    const arrows = document.querySelectorAll(".figure");
    const img1 = document.querySelector(".img1");
    const img2 = document.querySelector(".img2");
    const ab1 = document.querySelector(".ab1");
    const ab2 = document.querySelector(".ab2");
    const img3 = document.querySelector(".img3");
    const ab3 = document.querySelector(".ab3");
    const img4 = document.querySelector(".img4");
    const headline = document.querySelector(".headline");
    const Logo = document.querySelector(".Logo");
    const btn = document.querySelector(".btn");
    const txt = document.querySelector(".txt");
    const b1 = document.querySelector(".b1");
    const b2 = document.querySelector(".b2");
    const b3 = document.querySelector(".b3");
    const priceBBImage = document.querySelector(".PriceBB div img");
    const bbImage = document.querySelector(".bb-image");
    const bbText = document.querySelector(".text-image");

    Logo.style.animation = "SHOW 1s forwards, HIDE 0.1s 11.4s forwards";
    headline.style.animation = "showText 2.8s forwards ease-in-out";
    btn.style.animation = "slidePop 2s 9.4s forwards, HIDE 0.2s 11.3s forwards";
    txt.style.animation = "grow 0.4s 9.5s forwards, HIDE 0.2s 11.3s forwards";

    function showArrow(time) {
      setTimeout(() => {
        arrows.forEach((arrow, index) => {
          let delay = 0.2 + index * 0.2 - 0.2;
          arrow.style.opacity = 0;
          arrow.style.animation = `showArrow 0.4s ${delay}s forwards`;
        });
      }, time);
    }

    function arrowsHidePopUp(time) {
      setTimeout(() => {
        bbImage.style.animation = "BBpopUp 0.5s forwards";
        void bbImage.offsetWidth;
        arrows.forEach((arrow) => {
          arrow.style.animation = "ArrowsHide 0.5s forwards";
        });
        setTimeout(() => {
          bbImage.style.animation = "none";
        }, 2300);
      }, time);
    }

    function FirstMenu(delay) {
      setTimeout(() => {
        img1.style.animation = "SHOW 0.1s forwards";
        ab1.style.animation = "SHOW 0.1s forwards";
        Logo.style.animation = "SHOW 1s forwards";
        headline.style.animation = "showTextStop 0.6s forwards";
      }, delay);
    }

    function controlAbsolute(index, appearTime, hideTime) {
      const abElement = document.querySelector(`.ab${index}`);
      if (index === 1) {
        return (abElement.style.animation = `BurgerPopUp 0.6s ${appearTime}s ease forwards, HIDE 0.1s ${hideTime}s forwards`);
      }
      abElement.style.animation = `SHOW 0.1s ${appearTime}s forwards, BurgerPopUp 0.6s ${hideTime}s ease forwards`;
    }

    function controlImages(index, appearTime, hideTime) {
      const imgElement = document.querySelector(`.img${index}`);
      if (index === 1) {
        return (imgElement.style.animation = `HIDE 0.1s ${appearTime} forwards;`);
      }
      imgElement.style.animation = `SHOW 0.1s ${appearTime}s forwards, HIDE 0.1s ${hideTime}s forwards`;
    }

    function controlBurger(index, appearTime, hideTime) {
      const burgerElement = document.querySelector(`.b${index}`);
      burgerElement.style.animation = `BurgerShow 0.2s ${appearTime}s forwards, HIDE 0.1s ${hideTime}s forwards`;
    }

    function controlAnimations({
      index,
      imgAppearTime,
      imgHideTime,
      abAppearTime,
      abHideTime,
      bAppearTime,
      bHideTime,
    }) {
      controlImages(index, imgAppearTime, imgHideTime);
      controlAbsolute(index, abAppearTime, abHideTime);
      controlBurger(index, bAppearTime, bHideTime);
    }

    function showBBTextAndImage() {
      bbText.style.animation = "showBB 0.6s forwards";
      bbImage.style.animation = "showBB 0.6s forwards";
    }

    function hidePriceBBImage() {
      bbImage.style.animation = "HIDE 0.3s forwards";
      bbText.style.animation = "HIDE 0.3s forwards";
    }

    controlAnimations({
      index: 1,
      imgAppearTime: 4.6,
      imgHideTime: null,
      abAppearTime: 4.6,
      abHideTime: 5.2,
      bAppearTime: 3.5,
      bHideTime: 4.5,
    });
    showArrow(500);
    setTimeout(showBBTextAndImage, 2800);
    arrowsHidePopUp(4600);

    controlAnimations({
      index: 2,
      imgAppearTime: 4.5,
      imgHideTime: 6.9,
      abAppearTime: 4.8,
      abHideTime: 7,
      bAppearTime: 6.2,
      bHideTime: 7,
    });
    showArrow(5100);
    arrowsHidePopUp(7000);

    controlAnimations({
      index: 3,
      imgAppearTime: 6.9,
      imgHideTime: 9.3,
      abAppearTime: 6.9,
      abHideTime: 9.3,
      bAppearTime: 8.4,
      bHideTime: 9.3,
    });
    showArrow(7400);
    setTimeout(hidePriceBBImage, 9200);
    setTimeout(() => {
      arrows.forEach((arrow) => {
        arrow.style.animation = "ArrowsHide 0.5s forwards";
      });
    }, 9300);
    setTimeout(() => {
      Logo.style.animation = "none";
    }, 11300);

    controlImages(4, 9.2, 11.4);

    FirstMenu(11400);
    showArrow(11500);

    const resetAnimations = () => {
      const elementsToReset = [
        img1,
        img2,
        img3,
        img4,
        ab1,
        ab2,
        ab3,
        bbImage,
        bbText,
        Logo,
        headline,
        btn,
        txt,
        b1,
        b2,
        b3,
        bbText,
        bbImage,
        ...arrows,
        priceBBImage,
      ];

      elementsToReset.forEach((element) => {
        element.style.animation = "none";
        void element.offsetWidth;
      });
    };

    setInterval(() => {
      resetAnimations();
      Adanimation();
    }, 13000);
  }

  Adanimation();
});
