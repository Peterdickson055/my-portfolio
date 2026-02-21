const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const scrollTopBtn = document.getElementById("scroll-top");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const homeLinks = document.querySelectorAll('a[href="#home"]');

homeLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (mainNav && menuToggle) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

const socialIcons = Array.from(document.querySelectorAll(".icon-img"));

if (socialIcons.length > 0) {
  const applyIconFallback = (img) => {
    const host = img.closest("a, button, span");
    if (!host) return;

    const label = host.getAttribute("aria-label") || host.getAttribute("title") || "SOC";
    host.classList.add("icon-fallback");
    host.setAttribute("data-fallback", label.slice(0, 2).toUpperCase());
  };

  socialIcons.forEach((img) => {
    img.addEventListener("error", () => applyIconFallback(img));

    if (img.complete && img.naturalWidth === 0) {
      applyIconFallback(img);
    }
  });
}

const skillIcons = Array.from(document.querySelectorAll(".skill-pill .skill-icon"));

if (skillIcons.length > 0) {
  const applySkillFallback = (img) => {
    const pill = img.closest(".skill-pill");
    if (!pill) return;

    const label = pill.getAttribute("aria-label") || "SK";
    pill.classList.add("icon-fallback");
    pill.setAttribute("data-fallback", label.slice(0, 3).toUpperCase());
  };

  skillIcons.forEach((img) => {
    img.addEventListener("error", () => applySkillFallback(img));

    if (img.complete && img.naturalWidth === 0) {
      applySkillFallback(img);
    }
  });
}

const resumeTabs = Array.from(document.querySelectorAll(".resume-tabs [role='tab']"));
const resumePanels = Array.from(document.querySelectorAll(".resume-panel"));

if (resumeTabs.length > 0 && resumePanels.length > 0) {
  const activateResumeTab = (tab, focusTab = false) => {
    const targetPanelId = tab.getAttribute("aria-controls");

    resumeTabs.forEach((button) => {
      const isActive = button === tab;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });

    resumePanels.forEach((panel) => {
      const isActive = panel.id === targetPanelId;
      panel.hidden = !isActive;
      panel.classList.toggle("active", isActive);
    });

    if (focusTab) {
      tab.focus();
    }
  };

  resumeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activateResumeTab(tab);
    });

    tab.addEventListener("keydown", (event) => {
      const currentIndex = resumeTabs.indexOf(tab);
      let nextIndex = currentIndex;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (currentIndex + 1) % resumeTabs.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (currentIndex - 1 + resumeTabs.length) % resumeTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = resumeTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateResumeTab(resumeTabs[nextIndex], true);
    });
  });
}

const revealElements = document.querySelectorAll(".reveal, .reveal-delay");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((item) => revealObserver.observe(item));
} else {
  revealElements.forEach((item) => item.classList.add("visible"));
}

window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  const shouldShow = window.scrollY > 600;
  scrollTopBtn.classList.toggle("show", shouldShow);
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you. Your message has been prepared.");
    contactForm.reset();
  });
}