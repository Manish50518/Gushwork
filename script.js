document.addEventListener("DOMContentLoaded", () => {
  const prevBtn = document.querySelector(".slider-btn.prev");
  const nextBtn = document.querySelector(".slider-btn.next");
  const thumbs = document.querySelectorAll(".thumb");
  const mainImage = document.querySelector(".product-image");

  const images = [
    "hero-img.jpg",
    "https://images.unsplash.com/photo-1544372997-3f3dbbd341d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1508873699372-7aeab60b44ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ];

  let currentIndex = 0;

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", function () {
      changeImage(index);
    });
  });

  function changeImage(index) {
    if (index === currentIndex) return;

    thumbs[currentIndex].classList.remove("active");
    currentIndex = index;
    thumbs[currentIndex].classList.add("active");

    mainImage.style.opacity = "0";
    setTimeout(() => {
      mainImage.src = images[currentIndex];
      mainImage.onload = () => {
        mainImage.style.opacity = "1";
      };
    }, 300);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      let newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = images.length - 1;
      changeImage(newIndex);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      let newIndex = currentIndex + 1;
      if (newIndex >= images.length) newIndex = 0;
      changeImage(newIndex);
    });
  }

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach((faq) => {
        faq.classList.remove("active");
      });

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  const appSlider = document.getElementById("applicationsSlider");
  const appPrevBtn = document.querySelector(".applications-nav .prev-btn");
  const appNextBtn = document.querySelector(".applications-nav .next-btn");

  if (appSlider && appPrevBtn && appNextBtn) {
    const getScrollStep = () => {
      const card = appSlider.querySelector(".app-card");
      if (!card) return 320;
      const gap = parseFloat(getComputedStyle(appSlider).gap) || 20;
      return card.offsetWidth + gap;
    };

    appPrevBtn.addEventListener("click", () => {
      appSlider.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
    });

    appNextBtn.addEventListener("click", () => {
      appSlider.scrollBy({ left: getScrollStep(), behavior: "smooth" });
    });
  }

  const manufacturingTabs = document.querySelectorAll(".manufacturing-tab");
  const manufacturingPanels = document.querySelectorAll(".manufacturing-panel");

  manufacturingTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const index = tab.getAttribute("data-tab");

      manufacturingTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      manufacturingPanels.forEach((panel) => {
        const isActive = panel.getAttribute("data-panel") === index;
        panel.classList.toggle("active", isActive);
        panel.hidden = !isActive;
      });
    });
  });

  const manufacturingImages = [
    "hero-img.jpg",
    "https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ];

  document.querySelectorAll(".manufacturing-media").forEach((media) => {
    const img = media.querySelector(".manufacturing-image");
    const prevBtn = media.querySelector(".manufacturing-media-btn.prev");
    const nextBtn = media.querySelector(".manufacturing-media-btn.next");
    if (!img || !prevBtn || !nextBtn) return;

    let imgIndex = 0;

    const updateImage = (newIndex) => {
      imgIndex =
        (newIndex + manufacturingImages.length) % manufacturingImages.length;
      img.style.opacity = "0";
      setTimeout(() => {
        img.src = manufacturingImages[imgIndex];
        img.onload = () => {
          img.style.opacity = "1";
        };
      }, 200);
    };

    prevBtn.addEventListener("click", () => updateImage(imgIndex - 1));
    nextBtn.addEventListener("click", () => updateImage(imgIndex + 1));
  });
});
