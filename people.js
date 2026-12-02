(() => {
  const people = window.SKYVEX_PEOPLE;
  if (!Array.isArray(people)) {
    throw new TypeError("SKYVEX_PEOPLE must be an array of confirmed profiles.");
  }

  const isDirectoryPage = document.body.classList.contains("judges-mentors-page");

  function createProfileCard(profile, includeBio) {
    const card = document.createElement("article");
    card.className = "people-card";

    const photoFrame = document.createElement("div");
    photoFrame.className = "people-card-photo";
    const photo = document.createElement("img");
    photo.src = isDirectoryPage ? `../${profile.photo}` : profile.photo;
    photo.alt = profile.name;
    photo.loading = "lazy";
    photoFrame.append(photo);

    const details = document.createElement("div");
    details.className = "people-card-details";
    const category = document.createElement("p");
    category.className = "people-category";
    category.textContent = profile.category;
    const name = document.createElement("h3");
    name.textContent = profile.name;
    const designation = document.createElement("p");
    designation.className = "people-designation";
    designation.textContent = profile.designation;
    const organization = document.createElement("p");
    organization.className = "people-organization";
    organization.textContent = profile.organization;

    details.append(category, name, designation, organization);
    if (includeBio && profile.bio) {
      const bio = document.createElement("p");
      bio.className = "people-bio";
      bio.textContent = profile.bio;
      details.append(bio);
    }

    if (profile.linkedin) {
      const linkedIn = document.createElement("a");
      linkedIn.className = "people-linkedin";
      linkedIn.href = profile.linkedin;
      linkedIn.target = "_blank";
      linkedIn.rel = "noopener noreferrer";
      linkedIn.textContent = "LinkedIn ↗";
      linkedIn.setAttribute("aria-label", `${profile.name} on LinkedIn`);
      details.append(linkedIn);
    }

    card.append(photoFrame, details);
    return card;
  }

  function showAnnouncement(container, className) {
    const announcement = document.createElement("p");
    announcement.className = className;
    announcement.textContent = "To be announced";
    container.replaceChildren(announcement);
  }

  const featuredViewport = document.getElementById("featured-people-viewport");
  if (featuredViewport) {
    const featured = people.filter(profile => profile.featured);
    if (featured.length) {
      featuredViewport.dataset.profileCount = String(featured.length);
      featuredViewport.replaceChildren(...featured.map(profile => createProfileCard(profile, false)));
    } else {
      showAnnouncement(featuredViewport, "people-announcement");
      featuredViewport.removeAttribute("tabindex");
    }

    const controls = document.getElementById("featured-people-controls");
    const previous = document.getElementById("featured-people-previous");
    const next = document.getElementById("featured-people-next");

    function updateControls() {
      controls.hidden = featured.length < 2 || featuredViewport.scrollWidth <= featuredViewport.clientWidth + 1;
    }

    function scrollCarousel(direction) {
      const card = featuredViewport.querySelector(".people-card");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(featuredViewport).columnGap) || 0;
      featuredViewport.scrollBy({
        left: direction * (card.getBoundingClientRect().width + gap),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }

    previous.addEventListener("click", () => scrollCarousel(-1));
    next.addEventListener("click", () => scrollCarousel(1));
    featuredViewport.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        scrollCarousel(event.key === "ArrowRight" ? 1 : -1);
      }
    });
    featuredViewport.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();
  }

  const judgesGrid = document.getElementById("judges-grid");
  const mentorsGrid = document.getElementById("mentors-grid");
  if (judgesGrid && mentorsGrid) {
    const judges = people.filter(profile => profile.category.toLowerCase() === "judge");
    const mentors = people.filter(profile => profile.category.toLowerCase() === "mentor");

    if (judges.length) {
      judgesGrid.replaceChildren(...judges.map(profile => createProfileCard(profile, false)));
    } else {
      showAnnouncement(judgesGrid, "people-roster-announcement");
    }

    if (mentors.length) {
      mentorsGrid.replaceChildren(...mentors.map(profile => createProfileCard(profile, true)));
    } else {
      showAnnouncement(mentorsGrid, "people-roster-announcement");
    }
  }
})();
