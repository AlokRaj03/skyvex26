(() => {
const teamMembers = window.SKYVEX_TEAM;
const portraitViewport = document.getElementById("portrait-viewport");
const memberDetails = document.getElementById("member-details");
const memberName = document.getElementById("member-name");
const memberRole = document.querySelector(".member-role");
const memberSummary = document.getElementById("member-summary");
const readBioButton = document.getElementById("read-bio");
const memberLinks = document.getElementById("member-links");
const carouselControls = document.getElementById("carousel-controls");
const memberCount = document.getElementById("member-count");
const bioDialog = document.getElementById("bio-dialog");
const bioDialogName = document.getElementById("bio-dialog-name");
const bioDialogRole = document.getElementById("bio-dialog-role");
const bioDialogDescription = document.getElementById("bio-dialog-description");
let activeMemberIndex = 0;
let touchStartX = null;
let detailsTransition = 0;

if (!Array.isArray(teamMembers)) {
  throw new TypeError("SKYVEX_TEAM must be an array of team members.");
}

function createPortrait(member, position, direction, animate) {
  const card = document.createElement("article");
  const activeClass = position === "active" ? " is-active" : "";
  const directionClass = position === "active" && animate ? ` is-entering-${direction}` : "";
  card.className = `portrait-card portrait-${position}${activeClass}${directionClass}`;

  if (member.photo) {
    const image = document.createElement("img");
    image.src = member.photo;
    image.alt = `${member.name}, ${member.role}`;
    image.draggable = false;
    card.append(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "portrait-placeholder";
    placeholder.textContent = member.name
      .split(/\s+/)
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase();
    placeholder.setAttribute("aria-label", `Portrait for ${member.name} coming soon`);
    card.append(placeholder);
  }

  return card;
}

function updateMemberLinks(member) {
  const links = [
    ["Portfolio", member.portfolio],
    ["LinkedIn", member.linkedin],
    ["Instagram", member.instagram],
    ["GitHub", member.github]
  ].filter(([, url]) => url);
  const icons = {
    Portfolio: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"></path></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24"><path d="M5 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.5 10h3v10h-3zM9 10h2.9v1.4h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-4.9c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H9z"></path></svg>',
    Instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="18" cy="6" r="1" class="icon-dot"></circle></svg>',
    GitHub: '<svg viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.5v-2c-2 .4-2.5-.8-2.5-.8-.3-.8-.8-1-0.8-1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.9 2.2.7.1-.5.3-.9.5-1.1-1.6-.2-3.3-.8-3.3-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .7-.2 2.1.8a7.3 7.3 0 0 1 3.8 0c1.4-1 2.1-.8 2.1-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.3 3.7.3.3.5.7.5 1.4v2.5A9.5 9.5 0 0 0 12 2.5Z"></path></svg>'
  };

  memberLinks.replaceChildren(...links.map(([label, url]) => {
    const link = document.createElement("a");
    link.className = "member-link";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${member.name} — ${label}`);
    const icon = document.createElement("span");
    icon.className = "member-link-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = icons[label];
    icon.querySelector("svg").classList.add(`icon-${label.toLowerCase()}`);
    const text = document.createElement("span");
    text.textContent = label;
    link.append(icon, text);
    return link;
  }));
  memberLinks.hidden = links.length === 0;
}

function showMember(index, direction = "next", animate = true) {
  activeMemberIndex = (index + teamMembers.length) % teamMembers.length;
  const active = teamMembers[activeMemberIndex];
  const previous = teamMembers[(activeMemberIndex - 1 + teamMembers.length) % teamMembers.length];
  const next = teamMembers[(activeMemberIndex + 1) % teamMembers.length];
  let cards;

  if (teamMembers.length === 1) {
    cards = [createPortrait(active, "active", direction, animate)];
  } else if (teamMembers.length === 2) {
    const neighbor = teamMembers[(activeMemberIndex + 1) % teamMembers.length];
    cards = [
      createPortrait(neighbor, "previous", direction, animate),
      createPortrait(active, "active", direction, animate)
    ];
  } else {
    cards = [
      createPortrait(previous, "previous", direction, animate),
      createPortrait(active, "active", direction, animate),
      createPortrait(next, "next", direction, animate)
    ];
  }

  portraitViewport.replaceChildren(...cards);
  if (animate) {
    memberDetails.classList.remove("is-changing");
    void memberDetails.offsetWidth;
    memberDetails.classList.add("is-changing");
  }
  memberName.textContent = active.name;
  memberRole.textContent = active.role;
  memberSummary.textContent = active.summary || "";
  memberSummary.hidden = !active.summary;
  readBioButton.hidden = !active.description;
  readBioButton.setAttribute("aria-expanded", "false");

  updateMemberLinks(active);

  memberCount.textContent = `${String(activeMemberIndex + 1).padStart(2, "0")} / ${String(teamMembers.length).padStart(2, "0")}`;
  if (animate) {
    const transition = ++detailsTransition;
    requestAnimationFrame(() => {
      if (transition === detailsTransition) memberDetails.classList.remove("is-changing");
    });
  } else {
    memberDetails.classList.remove("is-changing");
  }
}

if (teamMembers.length === 0) {
  carouselControls.hidden = true;
  memberDetails.hidden = true;
} else {
  memberName.textContent = "";
  memberRole.textContent = "";
  memberSummary.hidden = true;
  readBioButton.hidden = true;
  memberLinks.hidden = true;

  if (teamMembers.length === 1) {
    carouselControls.hidden = true;
  } else {
    carouselControls.hidden = false;
    document.getElementById("previous-member").addEventListener("click", () => showMember(activeMemberIndex - 1, "previous"));
    document.getElementById("next-member").addEventListener("click", () => showMember(activeMemberIndex + 1, "next"));
    portraitViewport.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showMember(activeMemberIndex - 1, "previous");
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showMember(activeMemberIndex + 1, "next");
      }
    });
    portraitViewport.addEventListener("pointerdown", event => {
      touchStartX = event.clientX;
      if (event.pointerType === "touch") portraitViewport.setPointerCapture(event.pointerId);
    });
    portraitViewport.addEventListener("pointerup", event => {
      if (touchStartX === null) return;
      const swipeDistance = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(swipeDistance) < 45) return;
      const direction = swipeDistance < 0 ? "next" : "previous";
      showMember(activeMemberIndex + (direction === "next" ? 1 : -1), direction);
    });
    portraitViewport.addEventListener("pointercancel", () => {
      touchStartX = null;
    });
  }

  showMember(0, "next", false);
}

readBioButton.addEventListener("click", () => {
  const active = teamMembers[activeMemberIndex];
  if (!active || !active.description) return;

  bioDialogName.textContent = active.name;
  bioDialogRole.textContent = active.role;
  bioDialogDescription.textContent = active.description;
  bioDialog.showModal();
  readBioButton.setAttribute("aria-expanded", "true");
});

bioDialog.addEventListener("close", () => {
  readBioButton.setAttribute("aria-expanded", "false");
});
document.getElementById("bio-dialog-close").addEventListener("click", () => bioDialog.close());
})();
