const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");
const shareStatus = document.querySelector(".share-status");

if (year) year.textContent = new Date().getFullYear();

const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeMeta) themeMeta.content = theme === "light" ? "#f8f7fb" : "#111117";

  if (themeToggle) {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const label = theme === "dark" ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle.title = `Switch to ${nextTheme} theme`;
    const themeLabel = themeToggle.querySelector(".theme-label");
    if (themeLabel) themeLabel.textContent = label;
  }
}

let savedTheme = null;
try {
  savedTheme = window.localStorage.getItem("pkp-theme");
} catch (error) {
  console.error("Could not read the saved theme preference.", error);
}

const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : prefersLight ? "light" : "dark");

themeToggle?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);

  try {
    window.localStorage.setItem("pkp-theme", nextTheme);
  } catch (error) {
    console.error("Could not save the theme preference.", error);
  }
});

if (shareStatus) {
  const shareUrl = new URL(window.location.href);
  shareUrl.hash = "";
  const shareTitle = "Pixel Kraft Productions — Ideas, made delightful.";
  const shareText = "Thoughtful apps and digital experiences, made for the way you live.";
  const encodedShareUrl = encodeURIComponent(shareUrl.href);
  const encodedShareText = encodeURIComponent(`${shareText} ${shareUrl.href}`);

  document.querySelector('[data-share="whatsapp"]').href =
    `https://wa.me/?text=${encodedShareText}`;
  document.querySelector('[data-share="x"]').href =
    `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodedShareUrl}`;
  document.querySelector('[data-share="linkedin"]').href =
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodedShareUrl}`;

  const nativeShareButton = document.querySelector(".share-native");
  if (navigator.share) nativeShareButton.hidden = false;

  nativeShareButton.addEventListener("click", async () => {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url: shareUrl.href });
      shareStatus.textContent = "Thanks for sharing Pixel Kraft Productions.";
    } catch (error) {
      if (!(error instanceof Error) || error.name !== "AbortError") {
        console.error("Could not share the website.", error);
        shareStatus.textContent = "Sharing failed. Try one of the other share options.";
      }
    }
  });

  document.querySelector(".copy-link").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareUrl.href);
      shareStatus.textContent = "Website link copied to your clipboard.";
    } catch (error) {
      console.error("Could not copy the website link.", error);
      shareStatus.textContent = "Could not copy automatically. You can copy the page URL from your browser.";
    }
  });
}

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const revealElements = document.querySelectorAll(".reveal");

const journeyStops = document.querySelector("#journey-stops");
let journeyRevealElements = [];
if (journeyStops && window.pkpProjects) {
  const stepHeight = 410;
  const desktopStart = 210;
  const mobileStart = 250;
  const roadHeight = desktopStart + (window.pkpProjects.length * stepHeight) + 180;
  const journeyRoad = journeyStops.closest(".journey-road");
  if (journeyRoad) journeyRoad.style.minHeight = `${roadHeight}px`;
  journeyStops.style.height = `${roadHeight - 200}px`;
  const forest = document.querySelector(".journey-forest");
  if (forest) {
    forest.querySelectorAll(".dynamic-scenery").forEach((item) => item.remove());
    forest.innerHTML += window.pkpProjects.map((project, index) => `
      <span class="dynamic-scenery scenery-${index % 4 === 0 ? "tree" : "bush"} scenery-left" style="--scene-top:${390 + (index * stepHeight)}px"></span>
      <span class="dynamic-scenery scenery-${index % 3 === 0 ? "flower" : "bush"} scenery-right" style="--scene-top:${560 + (index * stepHeight)}px"></span>`).join("");
  }
  journeyStops.innerHTML = window.pkpProjects.map((project, index) => `
    <article class="journey-stop ${index % 2 ? "stop-right" : "stop-left"} reveal" style="--stop-color:${project.color};--stop-top:${desktopStart + (index * stepHeight)}px;--mobile-top:${mobileStart + (index * stepHeight)}px">
      <span class="stop-marker">${project.year}</span>
      <div class="journey-card">
        <div class="journey-card-top"><span class="journey-type">${project.type}</span><span class="journey-icon"><img src="${project.icon}" alt="" loading="lazy" /></span></div>
        <h3>${project.title}</h3><p>${project.description}</p>
        <div class="journey-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        <div class="journey-actions"><a class="journey-link" href="${project.href}" ${project.href.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}>Explore app <span>↗</span></a><a class="play-store-action" href="${project.playStore}" target="_blank" rel="noreferrer" aria-label="Open ${project.title} on Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.3 2.8 14.8 12 3.3 21.2c-.4-.3-.6-.8-.6-1.4V4.2c0-.6.2-1.1.6-1.4Z"/><path fill="#4285f4" d="m3.3 2.8 13.2 7.8-3.1 1.4-10.1-9.2Z"/><path fill="#fbbc04" d="m3.3 21.2 13.2-7.8-3.1-1.4-10.1 9.2Z"/><path fill="#ea4335" d="m16.5 10.6 3.8 2.2c1 .6 1 1.8 0 2.4l-3.8 2.2-3.1-5.3 3.1-1.5Z"/></svg></a></div>
      </div>
    </article>`).join("");
  journeyRevealElements = [...journeyStops.querySelectorAll(".reveal")];
  journeyStops.querySelectorAll(".journey-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (window.matchMedia("(max-width: 800px)").matches) return;
      const rect = card.getBoundingClientRect();
      const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
      const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
      card.style.transform = `perspective(900px) translateY(-10px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

const appsArrayGrid = document.querySelector("#apps-array-grid");
if (appsArrayGrid && window.pkpProjects) {
  const categoryFor = (type) => /GAME|PUZZLE|CREATIVE|MEDIA/.test(type) ? "play" : /HOME|MONEY|PHOTO|FILE/.test(type) ? "life" : "tools";
  appsArrayGrid.innerHTML = window.pkpProjects.map((project, index) => `
    <article class="array-app-card reveal" data-category="${categoryFor(project.type)}" data-app-name="${project.title}" style="--app-accent:${project.color};--card-delay:${index * 55}ms">
      <div class="array-app-main">
        <div class="array-app-orbit"></div>
        <div class="array-app-top"><span class="array-app-icon"><img src="${project.icon}" alt="${project.title} icon" loading="lazy"></span><span class="array-app-index">${project.year}</span></div>
        <span class="array-app-category">${project.type}</span><h3>${project.title}</h3><p>${project.description}</p>
        <div class="array-app-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        <div class="array-app-actions"><a class="array-app-link" href="${project.href}" ${project.href.startsWith('http') ? 'target="_blank" rel="noreferrer"' : ''}>Explore app <b>↗</b></a><a class="play-store-action" href="${project.playStore}" target="_blank" rel="noreferrer" aria-label="Open ${project.title} on Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34a853" d="M3.3 2.8 14.8 12 3.3 21.2c-.4-.3-.6-.8-.6-1.4V4.2c0-.6.2-1.1.6-1.4Z"/><path fill="#4285f4" d="m3.3 2.8 13.2 7.8-3.1 1.4-10.1-9.2Z"/><path fill="#fbbc04" d="m3.3 21.2 13.2-7.8-3.1-1.4-10.1 9.2Z"/><path fill="#ea4335" d="m16.5 10.6 3.8 2.2c1 .6 1 1.8 0 2.4l-3.8 2.2-3.1-5.3 3.1-1.5Z"/></svg></a></div>
      </div>
    </article>`).join("");
  appsArrayGrid.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const appCards = [...document.querySelectorAll(".app-card[data-app-name], .array-app-card[data-app-name]")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const appSearch = document.querySelector("[data-app-search]");
const appCount = document.querySelector("[data-app-count]");
let activeFilter = "all";

function filterApps() {
  const query = appSearch?.value.trim().toLowerCase() || "";
  let visible = 0;

  appCards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category.split(" ").includes(activeFilter);
    const matchesSearch = !query || card.dataset.appName.toLowerCase().includes(query);
    const shouldShow = matchesFilter && matchesSearch;
    card.classList.toggle("is-hidden", !shouldShow);
    if (shouldShow) visible += 1;
  });

  if (appCount) appCount.textContent = String(visible);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    filterApps();
  });
});

appSearch?.addEventListener("input", filterApps);
filterApps();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  [...revealElements, ...journeyRevealElements].forEach((element) => revealObserver.observe(element));
} else {
  [...revealElements, ...journeyRevealElements].forEach((element) => element.classList.add("is-visible"));
}
