const data = window.SKYVEX_DATA;

function registrationMarkup(label = "Register Now") {
  if (data.unstopEventUrl) {
    return `<a class="button button-register" href="${data.unstopEventUrl}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">→</span></a>`;
  }
  return '<span class="button registration-pending" aria-disabled="true">Registration Opening Soon</span>';
}

document.querySelectorAll("[data-registration-slot]").forEach(slot => {
  slot.innerHTML = registrationMarkup();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const mobileNavigation = window.matchMedia("(max-width: 1100px)");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

if (!document.documentElement.classList.contains("opening-intro-pending")) {
  document.body.classList.add("intro-reveal");
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

nav.addEventListener("click", event => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

mobileNavigation.addEventListener("change", () => {
  setMenuOpen(false);
});

const navigationLinks = [...nav.querySelectorAll('a[href^="#"]')];
const navigationSections = navigationLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navigationObserver = new IntersectionObserver(entries => {
    const activeEntry = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!activeEntry) return;

    navigationLinks.forEach(link => {
      const active = link.hash === `#${activeEntry.target.id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .2, .5] });
  navigationSections.forEach(section => navigationObserver.observe(section));
}

document.getElementById("timeline-list").innerHTML = data.timeline.map((row, index) =>
  `<article class="timeline-card"><span class="timeline-number">${String(index + 1).padStart(2, "0")}</span><div><h3>${row.milestone}</h3><strong>${row.date}</strong><p>${row.detail}</p></div></article>`
).join("");

const trackIds = ["healthtech", "agriculture", "climatetech", "digital-trust", "education"];
const trackIcons = [
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 39 8.5 24.5a9 9 0 0 1 13-12.4L24 15l2.5-2.9a9 9 0 0 1 13 12.4L24 39Z"/><path d="M12 25h8l3-6 4 12 3-6h6"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42V20m0 9c-9 0-14-5-14-13 9 0 14 5 14 13Zm0-7c0-9 5-14 14-14 0 9-5 14-14 14Z"/><path d="M16 42h16"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c5 5 8 11 8 18s-3 13-8 18c-5-5-8-11-8-18s3-13 8-18Z"/><path d="m31 8 2-4 3 3 4-1-1 4 3 3-4 2"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5 39 11v11c0 10-6 16-15 21C15 38 9 32 9 22V11l15-6Z"/><rect x="19" y="21" width="10" height="9" rx="2"/><path d="M21 21v-3a3 3 0 0 1 6 0v3"/></svg>',
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m5 17 19-10 19 10-19 10L5 17Z"/><path d="M13 22v10c6 6 16 6 22 0V22M43 18v14"/><path d="M19 38h10"/></svg>'
];
const themeGrid = document.getElementById("theme-grid");
const trackProblems = document.getElementById("track-problems");
themeGrid.innerHTML = data.themes.map((theme, index) =>
  `<a class="theme-card" href="#problem-statement-${trackIds[index]}" data-track-link><span class="theme-icon">${trackIcons[index]}</span><span class="theme-number">${String(index + 1).padStart(2, "0")}</span><h3>${theme[0]}</h3><span class="theme-card-link">View track <b aria-hidden="true">↗</b></span></a>`
).join("");
trackProblems.innerHTML = data.themes.map((theme, index) =>
  `<article class="track-problem-card" id="problem-statement-${trackIds[index]}"><span class="track-problem-index">${String(index + 1).padStart(2, "0")} / TRACK</span><h3>${theme[0]}</h3><p>${theme[1]}</p><small>Official problem statements will be announced. Teams may bring their own idea for this track.</small></article>`
).join("");
document.getElementById("recognition-list").innerHTML = data.specialRecognitions.map(item => `<strong>${item}</strong>`).join("");

document.getElementById("award-list").innerHTML = data.awards.map(award =>
  `<article class="reward-card"><small>${award.place}</small><strong>${award.amount}</strong></article>`
).join("");

const partners = window.SKYVEX_PARTNERS;
const featuredPartners = partners.filter(partner => partner.featured).sort((a, b) => a.order - b.order);
const prizePartner = partners.find(partner => partner.id === "coding-thinker");

if (prizePartner) {
  document.querySelectorAll("[data-prize-partner-name]").forEach(name => {
    name.textContent = prizePartner.name;
  });
  const prizePartnerLogo = document.querySelector("[data-prize-partner-logo]");
  if (prizePartnerLogo) {
    prizePartnerLogo.src = prizePartner.logo;
    prizePartnerLogo.alt = prizePartner.name;
  }
}

const marquee = document.querySelector("[data-partner-marquee]");
const partnerShowcase = document.querySelector(".partner-showcase");
const partnerOverlay = document.getElementById("partners-overlay");
const featuredNames = document.querySelector("[data-featured-partner-names]");
featuredNames.textContent = `Featured partners: ${featuredPartners.map(partner => partner.name).join(", ")}.`;

function createMarqueeGroup(partnersInGroup, hidden = false) {
  const group = document.createElement("div");
  group.className = "partner-marquee-group";
  group.setAttribute("role", "list");
  if (hidden) group.setAttribute("aria-hidden", "true");

  partnersInGroup.forEach(partner => {
    const item = document.createElement("div");
    item.className = "partner-marquee-item";
    item.setAttribute("role", "listitem");
    if (partner.logo) {
      const image = document.createElement("img");
      image.src = partner.logo;
      image.alt = hidden ? "" : partner.name;
      image.loading = "lazy";
      item.append(image);
    } else {
      const textMark = document.createElement("span");
      textMark.className = "partner-text-mark";
      textMark.textContent = partner.name;
      item.append(textMark);
    }
    group.append(item);
  });

  return group;
}

function renderPartnerMarquee() {
  if (!marquee || featuredPartners.length === 0) {
    if (partnerShowcase) partnerShowcase.hidden = true;
    return;
  }

  partnerShowcase.hidden = false;
  const marqueeWidth = Math.max(marquee.clientWidth, window.innerWidth * 0.9);
  const itemsPerGroup = Math.max(1, Math.ceil((marqueeWidth * 1.3) / (220 * featuredPartners.length)));
  const repeatedPartners = Array.from({ length: itemsPerGroup }, () => featuredPartners).flat();
  const filledGroup = createMarqueeGroup(repeatedPartners);
  const duplicateGroup = createMarqueeGroup(repeatedPartners, true);
  marquee.replaceChildren(filledGroup, duplicateGroup);
  const duration = Math.max(25, Math.round(filledGroup.scrollWidth / 45));
  marquee.style.setProperty("--partner-marquee-duration", `${duration}s`);
}

let marqueeResizeTimer;
window.addEventListener("resize", () => {
  window.clearTimeout(marqueeResizeTimer);
  marqueeResizeTimer = window.setTimeout(renderPartnerMarquee, 120);
});
renderPartnerMarquee();

const touchTrigger = document.querySelector(".partner-touch-trigger");
function setPartnerOverlayOpen(open) {
  partnerOverlay.setAttribute("aria-hidden", String(!open));
  partnerOverlay.inert = !open;
}

setPartnerOverlayOpen(false);

partnerShowcase.addEventListener("pointerenter", () => setPartnerOverlayOpen(true));
partnerShowcase.addEventListener("pointerleave", () => {
  if (partnerShowcase.classList.contains("is-active") || partnerShowcase.contains(document.activeElement)) return;
  setPartnerOverlayOpen(false);
});
partnerShowcase.addEventListener("focusin", () => setPartnerOverlayOpen(true));
partnerShowcase.addEventListener("focusout", event => {
  if (partnerShowcase.contains(event.relatedTarget)) return;
  if (partnerShowcase.classList.contains("is-active")) return;
  if (window.matchMedia("(hover: hover)").matches && partnerShowcase.matches(":hover")) return;
  setPartnerOverlayOpen(false);
});

touchTrigger.addEventListener("click", () => {
  const isActive = partnerShowcase.classList.toggle("is-active");
  touchTrigger.setAttribute("aria-expanded", String(isActive));
  setPartnerOverlayOpen(isActive);
  if (!isActive) touchTrigger.blur();
});

partnerShowcase.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !partnerShowcase.classList.contains("is-active")) return;
  partnerShowcase.classList.remove("is-active");
  touchTrigger.setAttribute("aria-expanded", "false");
  setPartnerOverlayOpen(false);
  touchTrigger.focus();
});

document.getElementById("arrival-copy").textContent = data.schedule.arrival;
document.getElementById("build-copy").textContent = data.schedule.build;
document.getElementById("pitch-copy").textContent = data.schedule.pitch;

const tabs = [...document.querySelectorAll("[role=tab]")];
tabs.forEach(tab => {
  tab.addEventListener("click", () => activateTab(tab));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let index = tabs.indexOf(tab);
    if (event.key === "ArrowLeft") index = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "ArrowRight") index = (index + 1) % tabs.length;
    if (event.key === "Home") index = 0;
    if (event.key === "End") index = tabs.length - 1;
    activateTab(tabs[index]);
    tabs[index].focus();
  });
});
function activateTab(tab) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
  });
}

document.getElementById("faq-list").innerHTML = data.faqs.map(([question, answer], index) => `
  <article class="faq-item">
    <h3><button type="button" id="faq-button-${index}" aria-expanded="${index === 0}" aria-controls="faq-answer-${index}">${question}</button></h3>
    <div class="faq-answer" id="faq-answer-${index}" role="region" aria-labelledby="faq-button-${index}" ${index === 0 ? "" : "hidden"}><p>${answer}</p></div>
  </article>
`).join("");

document.querySelectorAll(".faq-item button").forEach(button => {
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    document.getElementById(button.getAttribute("aria-controls")).hidden = open;
  });
});

document.getElementById("registration-status").textContent = data.unstopEventUrl
  ? "Team registration is open on Unstop."
  : "Registrations opening soon on Unstop";

const venueCarousel = document.querySelector(".venue-photo");

if (venueCarousel) {
  const venueSlides = [...venueCarousel.querySelectorAll(".venue-slide")];
  const venueDots = [...venueCarousel.querySelectorAll(".venue-dot")];
  let venueSlideIndex = 0;
  let venueTimer;

  function showVenueSlide(index) {
    venueSlideIndex = (index + venueSlides.length) % venueSlides.length;
    venueSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === venueSlideIndex);
    });
    venueDots.forEach((dot, dotIndex) => {
      const active = dotIndex === venueSlideIndex;
      dot.classList.toggle("active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function startVenueCarousel() {
    window.clearInterval(venueTimer);
    venueTimer = window.setInterval(() => showVenueSlide(venueSlideIndex + 1), 3500);
  }

  venueCarousel.querySelector(".venue-prev").addEventListener("click", () => {
    showVenueSlide(venueSlideIndex - 1);
    startVenueCarousel();
  });
  venueCarousel.querySelector(".venue-next").addEventListener("click", () => {
    showVenueSlide(venueSlideIndex + 1);
    startVenueCarousel();
  });
  venueDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showVenueSlide(index);
      startVenueCarousel();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearInterval(venueTimer);
    else startVenueCarousel();
  });

  showVenueSlide(0);
  startVenueCarousel();
}

const heroScene = document.getElementById("hero-scene");
const canParallax = window.matchMedia("(hover: hover) and (pointer: fine)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroScene && canParallax.matches && !reduceMotion.matches) {
  const cube = heroScene.querySelector(".hero-cube");
  heroScene.addEventListener("pointermove", event => {
    const bounds = heroScene.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    heroScene.style.setProperty("--cube-x", `${x * 12}px`);
    heroScene.style.setProperty("--cube-y", `${y * 10}px`);
    heroScene.style.setProperty("--space-x", `${x * -8}px`);
    heroScene.style.setProperty("--space-y", `${y * -6}px`);
    cube.style.setProperty("--cube-tilt-x", `${y * -4}deg`);
    cube.style.setProperty("--cube-tilt-y", `${x * 5}deg`);
  });
  heroScene.addEventListener("pointerleave", () => {
    heroScene.style.setProperty("--cube-x", "0px");
    heroScene.style.setProperty("--cube-y", "0px");
    heroScene.style.setProperty("--space-x", "0px");
    heroScene.style.setProperty("--space-y", "0px");
    heroScene.querySelector(".hero-cube").style.setProperty("--cube-tilt-x", "0deg");
    heroScene.querySelector(".hero-cube").style.setProperty("--cube-tilt-y", "0deg");
  });
}

if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.removeAttribute("data-reveal-pending");
      entry.target.classList.add("is-revealed");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: "0px 0px -36px 0px" });
  document.querySelectorAll(
    ".reveal-section, .reveal-card, .event-fact, .theme-card, .track-problem-card, .timeline-card, .round-card, .reward-card"
  ).forEach((element, index) => {
    element.dataset.revealPending = "";
    element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 70}ms`);
    revealObserver.observe(element);
  });
}
