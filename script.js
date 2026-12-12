
const $ = (s) => document.querySelector(s);
const safe = (v) => String(v ?? "");
const esc = (v) => safe(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const validUrl = (v) => {
  try {
    const u = new URL(v, location.href);
    return ["http:","https:"].includes(u.protocol) ? u.href : "";
  } catch {
    return "";
  }
};

async function loadContent() {
  try {
    const response = await fetch("content.json", {cache:"no-store"});
    if (!response.ok) throw new Error("Unable to load website content");
    const content = await response.json();
    render(content);
  } catch (error) {
    console.error(error);
    document.body.classList.add("content-error");
  }
}

function render(content) {
  const banners = content.banners?.length ? content.banners : [{
    headlineLine1: content.headlineLine1,
    headlineLine2: content.headlineLine2,
    tagline: content.tagline,
    intro: content.intro,
    image: content.heroImage
  }];

  let bannerIndex = 0;

  const showBanner = (index) => {
    const banner = banners[index] || banners[0];
    $("#heroLine1").textContent = banner.headlineLine1 || content.headlineLine1 || "";
    $("#heroLine2").textContent = banner.headlineLine2 || content.headlineLine2 || "";
    $("#tagline").textContent = banner.tagline || content.tagline || "";
    $("#intro").textContent = banner.intro || content.intro || "";
    $("#heroImage").src = validUrl(banner.image || content.heroImage);
  };

  showBanner(0);

  if (banners.length > 1) {
    window.setInterval(() => {
      bannerIndex = (bannerIndex + 1) % banners.length;
      showBanner(bannerIndex);
    }, 6500);
  }

  $("#creator").textContent = content.creator || "";
  $("#handle").textContent = content.handle || "";
  $("#aboutText").textContent = content.about || "";
  $("#aboutCreator").textContent = content.creator || "";
  $("#aboutHandle").textContent = content.handle || "";
  $("#aboutImage").src = validUrl(content.aboutImage);

  $("#collabTitle").textContent = content.collabTitle || "";
  $("#collabText").textContent = content.collabText || "";

  $("#gender").textContent = content.gender || "";
  $("#ageGroups").textContent = content.ageGroups || "";
  $("#cities").textContent = content.cities || "";
  $("#languages").textContent = content.languages || "";

  $("#reportingPeriod").textContent =
    `Instagram Professional Dashboard · ${content.reportingPeriod || "Reporting snapshot"}${content.lastUpdated ? " · Updated " + content.lastUpdated : ""}`;

  const nonFollower = (content.insights || []).find(x => /non.follow/i.test(x.label || ""));
  if (nonFollower) $("#discoveryPercent").textContent = nonFollower.value;

  $("#statsRibbon").innerHTML = (content.stats || []).map(s =>
    `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span><small>${esc(s.note)}</small></div>`
  ).join("");

  $("#metricGrid").innerHTML = (content.stats || []).map(s =>
    `<div class="metric"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span><small>${esc(s.note)}</small></div>`
  ).join("");

  $("#insightGrid").innerHTML = (content.insights || []).map(s =>
    `<div class="insight"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`
  ).join("");

  $("#categoryGrid").innerHTML = (content.categories || []).map(c => {
    const image = validUrl(c.image);
    const href = validUrl(c.url);

    return `<article class="category-card">
      ${image ? `<img src="${image}" alt="${esc(c.title)}" loading="lazy">` : ""}
      <div class="category-copy">
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.caption)}</p>
        ${href ? `<a href="${href}" target="_blank" rel="noopener">Explore ↗</a>` : ""}
      </div>
    </article>`;
  }).join("");

  $("#recipeGrid").innerHTML = (content.recipes || []).filter(r => r.title || r.image).map(r => {
    const image = validUrl(r.image);
    const href = validUrl(r.url);

    return `<article class="recipe-card">
      ${image ? `<img src="${image}" alt="${esc(r.title)}" loading="lazy">` : ""}
      <div>
        <span class="eyebrow">${esc(r.category || "RECIPE")}</span>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.description)}</p>
        ${href ? `<a href="${href}" target="_blank" rel="noopener">View recipe ↗</a>` : ""}
      </div>
    </article>`;
  }).join("");

  $("#reelGrid").innerHTML = (content.reels || []).map(r => {
    const image = validUrl(r.image);
    const href = validUrl(r.url);

    const body = `
      ${image ? `<img src="${image}" alt="${esc(r.title)}" loading="lazy">` : ""}
      <span class="play" aria-hidden="true">▶</span>
      <span class="reel-copy">
        <b>${esc(r.title)}</b>
        <small>${esc(r.caption)}</small>
      </span>`;

    return href
      ? `<a class="reel-card" href="${href}" target="_blank" rel="noopener">${body}</a>`
      : `<div class="reel-card reel-card-static">${body}</div>`;
  }).join("");

  const partners = content.brandPartners?.length
    ? content.brandPartners
    : (content.brands || []).map(name => ({name}));

  $("#brandCloud").innerHTML = partners.map(b => {
    const logo = validUrl(b.logo);
    const href = validUrl(b.url);

    const inner = logo
      ? `<img src="${logo}" alt="${esc(b.name)}" loading="lazy">`
      : `<span>${esc(b.name)}</span>`;

    return href
      ? `<a class="brand-partner" href="${href}" target="_blank" rel="noopener">${inner}</a>`
      : `<div class="brand-partner">${inner}</div>`;
  }).join("");

  const quotes = content.testimonials || [];

  function showQuote(i) {
    if (!quotes.length) return;

    const q = quotes[i] || quotes[0];

    $("#quoteText").textContent = q.quote || "";
    $("#quoteBy").textContent = q.by ? "— " + q.by : "";

    document.querySelectorAll("[data-quote]").forEach(b =>
      b.classList.toggle("selected", Number(b.dataset.quote) === i)
    );
  }

  document.querySelectorAll("[data-quote]").forEach(b =>
    b.addEventListener("click", () => showQuote(Number(b.dataset.quote)))
  );

  showQuote(0);

  document.querySelectorAll("[data-social]").forEach(a => {
    const href = validUrl(content.socials?.[a.dataset.social]);

    if (href) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.removeAttribute("href");
      a.classList.add("disabled");
    }
  });

  $("#year").textContent = new Date().getFullYear();
}

$("#menuToggle").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});

document.querySelectorAll("#mainNav a").forEach(a =>
  a.addEventListener("click", () => $("#mainNav").classList.remove("open"))
);

$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();

  $("#formNote").textContent =
    "Thank you. The secure enquiry service will be activated before the website launch. For now, please contact Dabba Story through Instagram.";

  $("#formNote").classList.add("form-notice");
});

loadContent();
