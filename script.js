/* ==========================================================================
   C. Abdul Hakeem College of Engineering and Technology (CAHCET)
   Main Interactive Script
   - Dark / Light Theme Toggle
   - Responsive Mobile Menu & Dropdowns
   - Hero Image Slider
   - Announcement Popup Modal
   - Global Site Search Modal
   - Smooth Scroll & Back-to-Top Button
   - Scroll Reveal Animations & Counters
   - Tabs, Gallery Filter, Lightbox, Event Filter, Student Dashboard
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNavAndDropdowns();
  initBackToTop();
  initHeroSlider();
  initAnnouncementPopup();
  initGlobalSearch();
  initTabs();
  initFilters();
  initLightbox();
  initVideoModal();
  initScrollReveal();
  initCounters();
  initStudentDashboard();
});

/* --------------------------------------------------------------------------
   1. Dark / Light Mode Toggle (persisted via localStorage)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("cahcet_theme") || "light";

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("cahcet_theme", next);
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggleBtn) {
      toggleBtn.innerHTML =
        theme === "dark"
          ? '<span aria-hidden="true">&#9728;</span> Light Mode'
          : '<span aria-hidden="true">&#9790;</span> Dark Mode';
      toggleBtn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    }
  }
}

/* --------------------------------------------------------------------------
   2. Responsive Mobile Menu & Interactive Dropdowns
   -------------------------------------------------------------------------- */
function initMobileNavAndDropdowns() {
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const navMenu = document.getElementById("primaryNavMenu");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  dropdownItems.forEach((item) => {
    const link = item.querySelector(".nav-link");
    if (!link) return;

    link.addEventListener("click", (e) => {
      // On mobile/tablet viewports, first tap expands dropdown
      if (window.innerWidth <= 960) {
        const wasOpen = item.classList.contains("open");
        dropdownItems.forEach((other) => other.classList.remove("open"));
        if (!wasOpen) {
          e.preventDefault();
          item.classList.add("open");
        }
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      navMenu &&
      navMenu.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      mobileToggle &&
      !mobileToggle.contains(e.target)
    ) {
      navMenu.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* --------------------------------------------------------------------------
   3. Back-to-Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 340) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --------------------------------------------------------------------------
   4. Hero Image Slider (Home Page)
   -------------------------------------------------------------------------- */
function initHeroSlider() {
  const slider = document.getElementById("heroSlider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".hero-slide");
  const dots = slider.querySelectorAll(".slider-dot");
  const prevBtn = slider.querySelector(".slider-prev");
  const nextBtn = slider.querySelector(".slider-next");
  if (!slides.length) return;

  let currentIndex = 0;
  let autoTimer;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentIndex));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => showSlide(currentIndex + 1), 5500);
  }

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      startAuto();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      startAuto();
    });
  });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  startAuto();
}

/* --------------------------------------------------------------------------
   5. Announcement Popup Modal
   -------------------------------------------------------------------------- */
function initAnnouncementPopup() {
  const modal = document.getElementById("announcementModal");
  const openBtn = document.getElementById("openAnnouncementBtn");
  if (!modal) return;

  const closeBtns = modal.querySelectorAll("[data-close-modal]");

  // Auto-open once per browser session on Home page
  if (modal.dataset.autoOpen === "true" && !sessionStorage.getItem("cahcet_notice_seen")) {
    setTimeout(() => {
      modal.classList.add("open");
      sessionStorage.setItem("cahcet_notice_seen", "1");
    }, 900);
  }

  if (openBtn) {
    openBtn.addEventListener("click", () => modal.classList.add("open"));
  }

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => modal.classList.remove("open"));
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* --------------------------------------------------------------------------
   6. Global Site Search Modal
   -------------------------------------------------------------------------- */
const SITE_SEARCH_INDEX = [
  { title: "Home - CAHCET", url: "index.html", tags: "home welcome vision mission courses placements announcements events" },
  { title: "About Us & Leadership", url: "about.html", tags: "history management chairman principal achievements vision mission" },
  { title: "All Engineering Departments", url: "departments.html", tags: "departments engineering ug pg laboratories faculty" },
  { title: "Computer Science and Engineering (CSE)", url: "dept-cse.html", tags: "cse computer science coding software labs hod faculty" },
  { title: "Artificial Intelligence and Data Science (AI & DS)", url: "dept-aids.html", tags: "ai ds artificial intelligence machine learning data science" },
  { title: "Electronics and Communication Engineering (ECE)", url: "dept-ece.html", tags: "ece electronics communication vlsi embedded systems" },
  { title: "Electrical and Electronics Engineering (EEE)", url: "dept-eee.html", tags: "eee electrical power systems machines renewable energy" },
  { title: "Mechanical Engineering (MECH)", url: "dept-mech.html", tags: "mechanical cad cam robotics thermal manufacturing" },
  { title: "Civil Engineering (CIVIL)", url: "dept-civil.html", tags: "civil structural surveying concrete smart cities" },
  { title: "Academics, Syllabus & Calendar", url: "academics.html", tags: "academics ug pg syllabus calendar examination regulations anna university" },
  { title: "Admissions & Online Application", url: "admissions.html", tags: "admissions eligibility fees application registration tnea scholarship" },
  { title: "Faculty Directory", url: "faculty.html", tags: "faculty professors hod qualification department" },
  { title: "Campus Facilities", url: "facilities.html", tags: "library hostel transport sports cafeteria auditorium wifi labs" },
  { title: "Placements & Career Cell", url: "placements.html", tags: "placements recruiters tcs infosys zoho highest package training" },
  { title: "Campus Events & Symposium", url: "events.html", tags: "events workshops symposium cultural sports hackathon" },
  { title: "Photo & Video Gallery", url: "gallery.html", tags: "gallery photos videos campus tour auditorium library" },
  { title: "Contact Us & Location Map", url: "contact.html", tags: "contact address phone email melvisharam ranipet map" },
  { title: "Student Portal Login", url: "login.html", tags: "login student portal dashboard attendance cgpa timetable" }
];

function initGlobalSearch() {
  const modal = document.getElementById("searchModal");
  const openBtn = document.getElementById("openSearchBtn");
  const input = document.getElementById("globalSearchInput");
  const resultsBox = document.getElementById("globalSearchResults");
  if (!modal || !input || !resultsBox) return;

  const closeBtns = modal.querySelectorAll("[data-close-modal]");

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      modal.classList.add("open");
      renderResults("");
      setTimeout(() => input.focus(), 100);
    });
  }

  closeBtns.forEach((b) => b.addEventListener("click", () => modal.classList.remove("open")));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  input.addEventListener("input", () => {
    renderResults(input.value.trim().toLowerCase());
  });

  function renderResults(query) {
    const matches = query
      ? SITE_SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(query) ||
            item.tags.toLowerCase().includes(query)
        )
      : SITE_SEARCH_INDEX.slice(0, 6);

    if (!matches.length) {
      resultsBox.innerHTML =
        '<p class="section-subtitle">No matching pages found. Try searching "CSE", "Fees", "Hostel", or "Placements".</p>';
      return;
    }

    resultsBox.innerHTML = matches
      .map(
        (m) => `
        <a href="${m.url}" class="search-result-item">
          <strong>${m.title}</strong>
          <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${m.url}</div>
        </a>`
      )
      .join("");
  }
}

/* --------------------------------------------------------------------------
   7. Interactive Tabs (Academics, Admissions, Placements, etc.)
   -------------------------------------------------------------------------- */
function initTabs() {
  const tabContainers = document.querySelectorAll("[data-tabs]");
  tabContainers.forEach((container) => {
    const btns = container.querySelectorAll(".tab-btn");
    const panels = container.querySelectorAll(".tab-panel");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        btns.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. Category Filters (Faculty, Events, Gallery)
   -------------------------------------------------------------------------- */
function initFilters() {
  const filterGroups = document.querySelectorAll("[data-filter-group]");
  filterGroups.forEach((group) => {
    const groupName = group.getAttribute("data-filter-group");
    const buttons = group.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(`[data-filter-item="${groupName}"]`);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");
        buttons.forEach((b) => b.classList.toggle("active", b === btn));

        items.forEach((item) => {
          const itemCat = item.getAttribute("data-category") || "";
          const match = category === "all" || itemCat.split(" ").includes(category);
          item.style.display = match ? "" : "none";
        });
      });
    });
  });

  // Optional live text search inside Faculty page
  const facultySearch = document.getElementById("facultySearchInput");
  if (facultySearch) {
    facultySearch.addEventListener("input", () => {
      const q = facultySearch.value.trim().toLowerCase();
      const cards = document.querySelectorAll('[data-filter-item="faculty"]');
      cards.forEach((card) => {
        const txt = card.textContent.toLowerCase();
        card.style.display = txt.includes(q) ? "" : "none";
      });
    });
  }
}

/* --------------------------------------------------------------------------
   9. Gallery Photo Lightbox Modal
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const imgEl = document.getElementById("lightboxImg");
  const captionEl = document.getElementById("lightboxCaption");
  if (!modal || !imgEl) return;

  document.querySelectorAll(".gallery-item[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      imgEl.src = card.getAttribute("data-lightbox-src");
      imgEl.alt = card.getAttribute("data-lightbox-title") || "Campus Photo";
      if (captionEl) {
        captionEl.textContent = card.getAttribute("data-lightbox-title") || "";
      }
      modal.classList.add("open");
    });
  });

  modal.querySelectorAll("[data-close-modal]").forEach((b) => {
    b.addEventListener("click", () => modal.classList.remove("open"));
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* --------------------------------------------------------------------------
   10. Video Gallery Preview Modal
   -------------------------------------------------------------------------- */
function initVideoModal() {
  const modal = document.getElementById("videoModal");
  const titleEl = document.getElementById("videoModalTitle");
  const descEl = document.getElementById("videoModalDesc");
  if (!modal) return;

  document.querySelectorAll("[data-video-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (titleEl) titleEl.textContent = btn.getAttribute("data-video-title");
      if (descEl) descEl.textContent = btn.getAttribute("data-video-desc");
      modal.classList.add("open");
    });
  });

  modal.querySelectorAll("[data-close-modal]").forEach((b) => {
    b.addEventListener("click", () => modal.classList.remove("open"));
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* --------------------------------------------------------------------------
   11. Scroll Reveal Animation
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   12. Animated Stat Counters
   -------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = target * progress;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((c) => obs.observe(c));
}

/* --------------------------------------------------------------------------
   13. Student Login Session & Dashboard Demo Helper
   -------------------------------------------------------------------------- */
function initStudentDashboard() {
  const loginSection = document.getElementById("loginCardSection");
  const dashboardSection = document.getElementById("studentDashboard");
  const logoutBtn = document.getElementById("studentLogoutBtn");
  if (!loginSection || !dashboardSection) return;

  const activeUser = sessionStorage.getItem("cahcet_student_user");
  if (activeUser) {
    showDashboard(JSON.parse(activeUser));
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("cahcet_student_user");
      dashboardSection.classList.remove("active");
      loginSection.style.display = "";
    });
  }

  window.activateStudentDashboard = showDashboard;

  function showDashboard(student) {
    loginSection.style.display = "none";
    dashboardSection.classList.add("active");
    const nameEl = document.getElementById("dashStudentName");
    const regEl = document.getElementById("dashStudentReg");
    if (nameEl) nameEl.textContent = student.name;
    if (regEl) regEl.textContent = `${student.regNo} | ${student.dept}`;
  }
}
