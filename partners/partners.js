(() => {
  const categories = window.SKYVEX_PARTNER_CATEGORIES;
  const partners = window.SKYVEX_PARTNERS;
  const categoryRoot = document.getElementById("partner-categories");

  if (!Array.isArray(categories) || !Array.isArray(partners)) {
    throw new TypeError("SKYVEX partner data must define categories and partners.");
  }

  function makePartnerCard(partner) {
    const card = document.createElement("article");
    card.className = "partner-directory-card";

    const logoFrame = document.createElement("div");
    logoFrame.className = "partner-directory-logo";
    if (partner.logo) {
      const image = document.createElement("img");
      image.src = new URL(partner.logo, new URL("../", window.location.href)).href;
      image.alt = `${partner.name} logo`;
      image.loading = "lazy";
      logoFrame.append(image);
    } else {
      const textMark = document.createElement("span");
      textMark.className = "partner-directory-text-mark";
      textMark.textContent = partner.name;
      textMark.setAttribute("aria-label", `${partner.name}; logo not provided`);
      logoFrame.append(textMark);
    }

    const category = document.createElement("p");
    category.className = "partner-directory-category";
    category.textContent = partner.category;

    const name = document.createElement("h3");
    name.textContent = partner.name;

    const description = document.createElement("p");
    description.className = "partner-directory-description";
    description.textContent = partner.description;

    card.append(logoFrame, category, name, description);
    if (partner.website) {
      const link = document.createElement("a");
      link.className = "partner-website";
      link.href = partner.website;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Visit website";
      link.setAttribute("aria-label", `Visit ${partner.name} website`);
      card.append(link);
    }

    return card;
  }

  categories.forEach(categoryName => {
    const categoryPartners = partners
      .filter(partner => partner.category === categoryName)
      .sort((a, b) => a.order - b.order);
    const section = document.createElement("section");
    section.className = "partner-category-section";

    const heading = document.createElement("div");
    heading.className = "partner-category-heading";
    const title = document.createElement("h2");
    title.textContent = categoryName;
    const count = document.createElement("span");
    count.textContent = String(categoryPartners.length).padStart(2, "0");
    heading.append(title, count);
    section.append(heading);

    if (categoryPartners.length) {
      const grid = document.createElement("div");
      grid.className = "partner-directory-grid";
      categoryPartners.forEach(partner => grid.append(makePartnerCard(partner)));
      section.append(grid);
    } else {
      const pending = document.createElement("p");
      pending.className = "partner-category-pending";
      pending.textContent = "Organizations in this category will be listed once confirmed.";
      section.append(pending);
    }

    categoryRoot.append(section);
  });
})();
