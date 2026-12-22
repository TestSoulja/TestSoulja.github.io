(function () {
  "use strict";

  var select = function (selector, all) {
    return all
      ? Array.prototype.slice.call(document.querySelectorAll(selector))
      : document.querySelector(selector);
  };

  /* ------------------------------------------------------------------ *
   * Mobile navigation
   * ------------------------------------------------------------------ */
  var navbar = select("#navbar");
  var navToggle = select(".mobile-nav-toggle");

  function closeMobileNav() {
    if (navbar && navbar.classList.contains("navbar-mobile")) {
      navbar.classList.remove("navbar-mobile");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (navToggle && navbar) {
    navToggle.addEventListener("click", function () {
      var open = navbar.classList.toggle("navbar-mobile");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var firstLink = navbar.querySelector(".nav-link");
        if (firstLink) firstLink.focus({ preventScroll: true });
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Home page: native anchor scrolling and active navigation link
   * ------------------------------------------------------------------ */
  var sectionIds = ["header", "resume", "portfolio", "contact"];
  var navLinks = select("#navbar .nav-link", true);

  function setActiveNav(hash) {
    navLinks.forEach(function (item) {
      item.classList.toggle("active", item.getAttribute("href") === hash);
    });
  }

  function pageSections() {
    return sectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean)
      .sort(function (a, b) { return a.offsetTop - b.offsetTop; });
  }

  function updateActiveNav() {
    var current = "#header";
    var marker = window.scrollY + Math.min(window.innerHeight * 0.35, 220);
    pageSections().forEach(function (section) {
      if (section.offsetTop <= marker) current = "#" + section.id;
    });
    setActiveNav(current);
  }

  if (select("#resume")) {
    var navTicking = false;
    window.addEventListener("scroll", function () {
      if (navTicking) return;
      navTicking = true;
      window.requestAnimationFrame(function () {
        navTicking = false;
        updateActiveNav();
      });
    }, { passive: true });
    window.addEventListener("hashchange", updateActiveNav);
    window.addEventListener("load", updateActiveNav);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMobileNav();
    });
  });

  /* ------------------------------------------------------------------ *
   * Language switcher: keep the current section and scroll position
   * ------------------------------------------------------------------ */
  var VIEW_KEY = "lang-view";
  var langLinks = select(".lang-switcher a", true);

  function currentSectionHash() {
    var hash = window.location.hash;
    if (hash && sectionIds.some(function (id) { return hash === "#" + id; })) {
      return hash;
    }
    if (!select("#resume") || window.scrollY < 20) return "";
    var current = "";
    var marker = window.scrollY + window.innerHeight * 0.35;
    pageSections().forEach(function (section) {
      if (section.offsetTop <= marker && section.id !== "header") current = "#" + section.id;
    });
    return current;
  }

  function rememberView(targetPath) {
    var doc = document.documentElement;
    try {
      sessionStorage.setItem(VIEW_KEY, JSON.stringify({
        path: targetPath,
        hash: currentSectionHash(),
        y: window.scrollY,
        max: Math.max(doc.scrollHeight - window.innerHeight, 0)
      }));
    } catch (error) {
      /* sessionStorage can be unavailable, the switch still works */
    }
  }

  function restoreView() {
    var saved = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(VIEW_KEY) || "null");
      sessionStorage.removeItem(VIEW_KEY);
    } catch (error) {
      return;
    }
    if (!saved || saved.path !== window.location.pathname) return;
    if ((saved.hash || "") !== (window.location.hash || "")) return;
    if (!saved.y) return;

    window.requestAnimationFrame(function () {
      var max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      var top = saved.max > 0 ? Math.round(saved.y / saved.max * max) : 0;
      window.scrollTo(0, Math.min(top, max));
      updateActiveNav();
    });
  }

  window.addEventListener("load", restoreView);

  langLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var hash = currentSectionHash();
      var url = new URL(link.getAttribute("href"), window.location.origin);
      url.hash = hash;
      link.setAttribute("href", url.pathname + url.search + url.hash);
      rememberView(url.pathname);
    });
  });

  /* ------------------------------------------------------------------ *
   * Blog tag filter (replaces Isotope)
   * ------------------------------------------------------------------ */
  var filterList = select("#portfolio-flters");
  if (filterList) {
    var items = select(".portfolio-container .portfolio-item", true);
    filterList.addEventListener("click", function (event) {
      var target = event.target.closest("li[data-filter]");
      if (!target) return;

      filterList.querySelectorAll("li").forEach(function (li) {
        li.classList.remove("filter-active");
      });
      target.classList.add("filter-active");

      var filter = target.getAttribute("data-filter");
      items.forEach(function (item) {
        item.hidden = filter !== "*" && !item.classList.contains(filter.slice(1));
      });
    });
  }

  /* ------------------------------------------------------------------ *
   * Lightbox for portfolio cards and blog posts
   * Loads the target page in an iframe only when it is opened.
   * ------------------------------------------------------------------ */
  var detailLinks = select(".portfolio-details-lightbox", true);
  if (detailLinks.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML =
      '<div class="lightbox-panel">' +
      '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
      '<iframe title="Project details" allowfullscreen></iframe>' +
      "</div>";
    document.body.appendChild(lightbox);

    var frame = lightbox.querySelector("iframe");
    var closeButton = lightbox.querySelector(".lightbox-close");
    var lastFocused = null;

    function openLightbox(url, title, trigger) {
      lastFocused = trigger || document.activeElement;
      frame.title = title || "Project details";
      frame.src = url;
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      frame.src = "about:blank";
      document.body.classList.remove("lightbox-open");
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    detailLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        openLightbox(link.href, link.textContent.trim(), link);
      });
    });

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (!lightbox.hidden && event.key === "Escape") closeLightbox();
    });
  }
})();
