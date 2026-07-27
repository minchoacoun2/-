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

  /* ==============================
     상품 텍스트 스크롤 인터랙션
  ============================== */

  const productContents = document.querySelectorAll(
    ".product .product__content"
  );

  if (productContents.length) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      productContents.forEach(function (content) {
        content.classList.add("is-text-visible");
      });
    } else {
      let productTextTicking = false;

      function revealVisibleProductText() {
        const triggerLine = window.innerHeight * 0.88;

        productContents.forEach(function (content) {
          if (content.classList.contains("is-text-visible")) {
            return;
          }

          const contentRect = content.getBoundingClientRect();

          if (
            contentRect.top < triggerLine &&
            contentRect.bottom > 0
          ) {
            content.classList.add("is-text-visible");
          }
        });

        productTextTicking = false;
      }

      function requestProductTextReveal() {
        if (productTextTicking) {
          return;
        }

        productTextTicking = true;
        window.requestAnimationFrame(revealVisibleProductText);
      }

      window.addEventListener(
        "scroll",
        requestProductTextReveal,
        { passive: true }
      );
      window.addEventListener("resize", requestProductTextReveal);
      window.addEventListener("load", requestProductTextReveal);

      requestProductTextReveal();
    }
  }

  /* ==============================
     한 번에 한 섹션씩 부드럽게 이동
  ============================== */

  const pageSections = Array.from(
    document.querySelectorAll("main > section, .footer")
  );

  if (pageSections.length) {
    const scrollingElement = document.scrollingElement;
    const reducePageMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let isSectionScrolling = false;
    let sectionScrollFrame = null;
    let touchStartY = null;

    function getHeaderHeight() {
      const pageHeader = document.querySelector(".header");
      return pageHeader ? pageHeader.offsetHeight : 0;
    }

    function getClosestSectionIndex() {
      const referencePosition = window.scrollY + getHeaderHeight();
      let closestIndex = 0;
      let closestDistance = Infinity;

      pageSections.forEach(function (section, index) {
        const distance = Math.abs(
          section.offsetTop - referencePosition
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    }

    function moveToSection(direction) {
      if (isSectionScrolling) {
        return;
      }

      const currentIndex = getClosestSectionIndex();
      const targetIndex = Math.min(
        pageSections.length - 1,
        Math.max(0, currentIndex + direction)
      );

      if (targetIndex === currentIndex) {
        return;
      }

      const startPosition = window.scrollY;
      const maximumScroll =
        scrollingElement.scrollHeight - window.innerHeight;
      const targetPosition = Math.min(
        maximumScroll,
        Math.max(
          0,
          pageSections[targetIndex].offsetTop - getHeaderHeight()
        )
      );
      const distance = targetPosition - startPosition;
      const duration = reducePageMotion ? 0 : 900;
      const startTime = performance.now();

      isSectionScrolling = true;

      function animateSectionScroll(currentTime) {
        const progress =
          duration === 0
            ? 1
            : Math.min(1, (currentTime - startTime) / duration);
        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        scrollingElement.scrollTop =
          startPosition + distance * easedProgress;

        if (progress < 1) {
          sectionScrollFrame =
            window.requestAnimationFrame(animateSectionScroll);
        } else {
          scrollingElement.scrollTop = targetPosition;
          sectionScrollFrame = null;

          window.setTimeout(function () {
            isSectionScrolling = false;
          }, 120);
        }
      }

      sectionScrollFrame =
        window.requestAnimationFrame(animateSectionScroll);
    }

    window.addEventListener(
      "wheel",
      function (event) {
        if (event.ctrlKey || Math.abs(event.deltaY) < 8) {
          return;
        }

        event.preventDefault();

        if (!isSectionScrolling) {
          moveToSection(event.deltaY > 0 ? 1 : -1);
        }
      },
      { passive: false }
    );

    window.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches.length === 1) {
          touchStartY = event.touches[0].clientY;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      function (event) {
        if (
          touchStartY !== null &&
          event.touches.length === 1 &&
          Math.abs(touchStartY - event.touches[0].clientY) > 10
        ) {
          event.preventDefault();
        }
      },
      { passive: false }
    );

    window.addEventListener(
      "touchend",
      function (event) {
        if (
          touchStartY === null ||
          event.changedTouches.length !== 1
        ) {
          touchStartY = null;
          return;
        }

        const touchDistance =
          touchStartY - event.changedTouches[0].clientY;
        touchStartY = null;

        if (Math.abs(touchDistance) >= 55) {
          moveToSection(touchDistance > 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }
});
