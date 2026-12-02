const data = window.SKYVEX_DATA;

function registrationMarkup(label = "Register Now") {
  if (data.unstopEventUrl) {
    return `<a class="button" href="${data.unstopEventUrl}" target="_blank" rel="noopener noreferrer">${label}</a>`;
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

document.getElementById("timeline-list").innerHTML = data.timeline.map((row, index) =>
  `<article class="timeline-card"><span class="timeline-number">${String(index + 1).padStart(2, "0")}</span><div><h3>${row.milestone}</h3><strong>${row.date}</strong><p>${row.detail}</p></div></article>`
).join("");

document.getElementById("theme-grid").innerHTML = data.themes.map((theme, index) =>
  `<article class="theme-card"><span>${String(index + 1).padStart(2, "0")}</span><h3>${theme[0]}</h3><p>${theme[1]}</p></article>`
).join("");
document.getElementById("recognition-list").innerHTML = data.specialRecognitions.map(item => `<strong>${item}</strong>`).join("");
document.getElementById("special-recognition-copy").textContent = data.specialRecognitions.join(" · ");

document.getElementById("award-list").innerHTML = data.awards.map(award =>
  `<article><small>${award.place}</small><strong>${award.amount}</strong></article>`
).join("");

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
