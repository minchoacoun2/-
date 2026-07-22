document.addEventListener("DOMContentLoaded", function () {
  /* ==============================
     고탑 버튼
  ============================== */

  const goTopButton = document.querySelector(".go-top");

  if (goTopButton) {
    function toggleGoTopButton() {
      goTopButton.classList.toggle(
        "is-visible",
        window.scrollY > 300
      );
    }

    window.addEventListener("scroll", toggleGoTopButton);
    toggleGoTopButton();

    goTopButton.addEventListener("click", function (event) {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
      });
    });
  }


  /* ==============================
     모바일 메뉴
  ============================== */

  const menuButton = document.querySelector(
    ".header__menu-button"
  );

  const navigation = document.querySelector(
    ".header__nav"
  );

  const menuLinks = document.querySelectorAll(
    ".header__menu a"
  );

  if (menuButton && navigation) {
    function openMenu() {
      menuButton.classList.add("is-open");
      navigation.classList.add("is-open");

      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "메뉴 닫기");
    }

    function closeMenu() {
      menuButton.classList.remove("is-open");
      navigation.classList.remove("is-open");

      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "메뉴 열기");
    }

    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.contains("is-open");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    /* 메뉴 선택 시 닫기 */
    menuLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    /* Esc 키로 닫기 */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    /* PC 크기로 변경하면 메뉴 초기화 */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 767) {
        closeMenu();
      }
    });
  }


  /* ==============================
     스크롤 헤더
  ============================== */

  const header = document.querySelector(".header");

  if (header) {
    function updateHeader() {
      header.classList.toggle(
        "is-scrolled",
        window.scrollY > 50
      );
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();
  }

  const promotionVideo = document.querySelector(
  ".video-section__media"
);

const soundButton = document.querySelector(
  ".video-section__sound"
);

if (promotionVideo && soundButton) {
  soundButton.addEventListener("click", function () {
    promotionVideo.muted = !promotionVideo.muted;

    if (promotionVideo.muted) {
      soundButton.textContent = "🔇 소리 켜기";
      soundButton.setAttribute("aria-label", "영상 소리 켜기");
    } else {
      soundButton.textContent = "🔊 소리 끄기";
      soundButton.setAttribute("aria-label", "영상 소리 끄기");

      promotionVideo.play().catch(function () {});
    }
  });

  const videoObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          promotionVideo.play().catch(function () {});
        } else {
          promotionVideo.pause();
        }
      });
    },
    {
      threshold: 0.3
    }
  );

  videoObserver.observe(promotionVideo);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      promotionVideo.pause();
    }
  });
}
});