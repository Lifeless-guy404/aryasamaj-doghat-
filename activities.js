
/*
 * ARYA SAMAJ DOGHAT — EDITABLE CONTENT
 * Image paths point directly to files in the repository root.
 * Add years to ACTIVITY_YEARS when you add an archive year.
 */
const ACTIVITY_YEARS = [2026, 2025, 2024];
const MONTHS_HI = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

// Add/change the four featured posters here. More items are supported too.
const FEATURED_POSTERS = [
  { title: "आगामी कार्यक्रम", label: "पोस्टर 1", description: "यहाँ कार्यक्रम का छोटा विवरण लिखें।", image: "assets/events/poster-01.jpg", download: "assets/events/poster-01.jpg" },
  { title: "आगामी यज्ञ", label: "पोस्टर 2", description: "यहाँ कार्यक्रम का छोटा विवरण लिखें।", image: "assets/events/poster-02.jpg", download: "assets/events/poster-02.jpg" },
  { title: "सम्मेलन एवं निमंत्रण", label: "पोस्टर 3", description: "यहाँ कार्यक्रम का छोटा विवरण लिखें।", image: "assets/events/poster-03.jpg", download: "assets/events/poster-03.jpg" },
  { title: "प्रशिक्षण कार्यक्रम", label: "पोस्टर 4", description: "यहाँ कार्यक्रम का छोटा विवरण लिखें।", image: "assets/events/poster-04.jpg", download: "assets/events/poster-04.jpg" }
];

const ACTIVITY_DATA = {
  satra: {},
  monthly: {},
  weekly: {},
  sammelan: [],
  prashikshan: []
};

const DAYANAND_QUOTES = [
  {
    text: "संसार में सब कामों से उत्तम काम परोपकार है।",
    source: "सत्यार्थ प्रकाश"
  },
  {
    text: "सूर्य और अन्नादि पदार्थ सब के लिये बनाये हैं वैसे ही वेद भी सब के लिये प्रकाशित किये हैं।",
    source: "सत्यार्थ प्रकाश, पृष्ठ 68"
  },
  {
    text: "जो बलवान होकर निर्बलों की रक्षा करता है वही मनुष्य कहलाता है।",
    source: "सत्यार्थ प्रकाश, पृष्ठ 5"
  },
  {
    text: "मनुष्य जाति में बहका कर, विरुद्ध बुद्धि कराके, एक दूसरे को शत्रु बना, लड़ाना विद्वानों के स्वभाव से बहिः है।",
    source: "सत्यार्थ प्रकाश, भूमिका"
  }
];

const LEADERS = {
  mantri: { name: "[मंत्री का नाम]", image: "assets/members/mantri.jpg", quote: "[मंत्री जी का उद्धरण यहाँ जोड़ें।]", tenure: "[वर्ष–वर्ष]" },
  adhyaksh: { name: "[अध्यक्ष का नाम]", image: "assets/members/adhyaksh.jpg", quote: "[अध्यक्ष जी का उद्धरण यहाँ जोड़ें।]", tenure: "[वर्ष–वर्ष]" },
  koshadhyaksh: { name: "[कोषाध्यक्ष का नाम]", image: "assets/members/koshadhyaksh.jpg", quote: "[कोषाध्यक्ष जी का उद्धरण यहाँ जोड़ें।]", tenure: "[वर्ष–वर्ष]" }
};

const EBOOKS = [
  { title: "ई-पुस्तक का शीर्षक", description: "पुस्तक का संक्षिप्त परिचय यहाँ लिखें।", file: "book-01.pdf" },
  { title: "ई-पुस्तक का शीर्षक", description: "पुस्तक का संक्षिप्त परिचय यहाँ लिखें।", file: "book-02.pdf" }
];

const MEMBER_LIST = [
  { name: "[सदस्य का नाम]", note: "[वर्ष या भूमिका]" },
  { name: "[सदस्य का नाम]", note: "[वर्ष या भूमिका]" }
];

const archiveRoot = document.getElementById("activity-archive");

function makeDetails(summaryText, className) {
  const details = document.createElement("details");
  details.className = className;
  const summary = document.createElement("summary");
  summary.textContent = summaryText;
  details.append(summary);
  return details;
}

function addEntryContent(container, entry, emptyMessage) {
  const content = document.createElement("div");
  content.className = "archive-entry-content";

  if (entry?.details) {
    const p = document.createElement("p");
    p.className = "archive-details";
    p.textContent = entry.details;
    content.append(p);
  }

  const images = Array.isArray(entry?.images) ? entry.images : [];

  if (images.length) {
    const gallery = document.createElement("div");
    gallery.className = "archive-gallery";

    images.forEach((path, i) => {
      const card = document.createElement("article");
      card.className = "archive-photo";

      const img = document.createElement("img");
      img.src = path;
      img.alt = `कार्यक्रम की तस्वीर ${i + 1}`;
      img.loading = "lazy";
      img.onerror = () => {
        card.classList.add("photo-missing");
        img.alt = "तस्वीर का पथ जाँचें";
      };

      card.append(img);

      const actions = document.createElement("div");
      actions.className = "archive-photo-actions";

      const a = document.createElement("a");
      a.className = "archive-download";
      a.href = path;
      a.download = path.split("/").pop() || `photo-${i + 1}`;
      a.textContent = "तस्वीर डाउनलोड करें";

      actions.append(a);
      card.append(actions);
      gallery.append(card);
    });

    content.append(gallery);
  }

  if (!entry?.details && !images.length) {
    const p = document.createElement("p");
    p.className = "archive-empty";
    p.textContent = emptyMessage;
    content.append(p);
  }

  container.append(content);
}

function addMonthArchive(parent, type, year, monthIndex, includeWeeks = false) {
  const month = MONTHS_HI[monthIndex];
  const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const monthDetails = makeDetails(`${month} ${year}`, "archive-month");

  if (includeWeeks) {
    const nested = document.createElement("div");
    nested.className = "archive-nested";

    for (let week = 1; week <= 5; week++) {
      const wk = makeDetails(`सप्ताह ${week}`, "archive-week");
      addEntryContent(
        wk,
        ACTIVITY_DATA.weekly[`${key}-${week}`],
        "इस सप्ताह की तस्वीरें और विवरण अभी नहीं जोड़े गए हैं।"
      );
      nested.append(wk);
    }

    monthDetails.append(nested);
  } else {
    addEntryContent(
      monthDetails,
      ACTIVITY_DATA[type][key],
      "इस महीने की तस्वीरें और विवरण अभी नहीं जोड़े गए हैं।"
    );
  }

  parent.append(monthDetails);
}

function addYearArchive(parent, type, year, weekly = false) {
  const yr = makeDetails(String(year), "archive-year");
  const nested = document.createElement("div");
  nested.className = "archive-nested";

  MONTHS_HI.forEach((_, i) =>
    addMonthArchive(nested, type, year, i, weekly)
  );

  yr.append(nested);
  parent.append(yr);
}

function addMonthlyYagna(parent) {
  const group = makeDetails("मासिक", "archive-year");
  const nested = document.createElement("div");
  nested.className = "archive-nested";

  ACTIVITY_YEARS.forEach(y => addYearArchive(nested, "monthly", y));
  group.append(nested);
  parent.append(group);
}

function addWeeklyYagna(parent) {
  const group = makeDetails("साप्ताहिक", "archive-year");
  const nested = document.createElement("div");
  nested.className = "archive-nested";

  ACTIVITY_YEARS.forEach(y => addYearArchive(nested, "weekly", y, true));
  group.append(nested);
  parent.append(group);
}

function addEventCategory(parent, title, key) {
  const category = makeDetails(title, "archive-category");
  const nested = document.createElement("div");
  nested.className = "archive-nested";

  const events = ACTIVITY_DATA[key] || [];

  if (!events.length) {
    const p = document.createElement("p");
    p.className = "archive-empty";
    p.textContent = "इस श्रेणी के कार्यक्रम जोड़ने के लिए activities.js में ACTIVITY_DATA सूची संपादित करें।";
    nested.append(p);
  }

  events.forEach(event => {
    const item = makeDetails(
      `${event.title || title} — ${event.date || "तिथि जोड़ें"}`,
      "archive-event"
    );
    addEntryContent(
      item,
      event,
      "इस कार्यक्रम की तस्वीरें और विवरण अभी नहीं जोड़े गए हैं।"
    );
    nested.append(item);
  });

  category.append(nested);
  parent.append(category);
}

function renderArchive() {
  if (!archiveRoot || archiveRoot.dataset.rendered === "true") return;

  archiveRoot.dataset.rendered = "true";

  const satra = makeDetails("सत्र", "archive-category");
  const satraNest = document.createElement("div");
  satraNest.className = "archive-nested";

  ACTIVITY_YEARS.forEach(y => addYearArchive(satraNest, "satra", y));
  satra.append(satraNest);
  archiveRoot.append(satra);

  const yagna = makeDetails("यज्ञ", "archive-category");
  const yagnaNest = document.createElement("div");
  yagnaNest.className = "archive-nested";

  addMonthlyYagna(yagnaNest);
  addWeeklyYagna(yagnaNest);
  yagna.append(yagnaNest);
  archiveRoot.append(yagna);

  addEventCategory(archiveRoot, "सम्मेलन", "sammelan");
  addEventCategory(archiveRoot, "प्रशिक्षण कार्यक्रम", "prashikshan");
}

function renderCarousel() {
  const root = document.getElementById("featured-carousel");
  const slides = document.getElementById("featured-slides");
  const dots = document.getElementById("carousel-dots");

  if (!root || !slides || !dots || !FEATURED_POSTERS.length ||
      slides.dataset.rendered === "true") return;

  slides.dataset.rendered = "true";

  let active = 0;
  let timer = null;
  let hovering = false;
  let focused = false;

  FEATURED_POSTERS.forEach((item, i) => {
    const slide = document.createElement("article");
    slide.className = `featured-slide${i === 0 ? " is-active" : ""}`;
    slide.setAttribute("aria-label", `${i + 1} / ${FEATURED_POSTERS.length}`);

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title || item.label || "कार्यक्रम का पोस्टर";
    img.loading = i === 0 ? "eager" : "lazy";
    img.onerror = () => {
      img.style.display = "none";
      slide.classList.add("poster-missing");
    };

    const copy = document.createElement("div");
    copy.className = "featured-slide-copy";

    const label = document.createElement("small");
    label.textContent = item.label || "कार्यक्रम";

    const title = document.createElement("h3");
    title.textContent = item.title || "कार्यक्रम का पोस्टर";

    const desc = document.createElement("p");
    desc.textContent = item.description || "";

    copy.append(label, title, desc);

    if (item.download) {
      const a = document.createElement("a");
      a.href = item.download;
      a.download = item.download.split("/").pop() || "poster";
      a.textContent = "पोस्टर डाउनलोड करें";
      copy.append(a);
    }

    slide.append(img, copy);
    slides.append(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `पोस्टर ${i + 1} दिखाएँ`);
    dot.setAttribute("aria-current", i === 0 ? "true" : "false");
    dot.addEventListener("click", () => {
      show(i);
      restart();
    });

    dots.append(dot);
  });

  const show = next => {
    active = (next + FEATURED_POSTERS.length) % FEATURED_POSTERS.length;

    [...slides.children].forEach((el, i) =>
      el.classList.toggle("is-active", i === active)
    );

    [...dots.children].forEach((el, i) =>
      el.setAttribute("aria-current", i === active ? "true" : "false")
    );
  };

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (!hovering && !focused && FEATURED_POSTERS.length > 1) {
      timer = window.setInterval(() => show(active + 1), 5000);
    }
  };

  const restart = () => start();

  root.querySelector(".carousel-prev")?.addEventListener("click", () => {
    show(active - 1);
    restart();
  });

  root.querySelector(".carousel-next")?.addEventListener("click", () => {
    show(active + 1);
    restart();
  });

  root.addEventListener("mouseenter", () => {
    hovering = true;
    stop();
  });

  root.addEventListener("mouseleave", () => {
    hovering = false;
    start();
  });

  root.addEventListener("focusin", () => {
    focused = true;
    stop();
  });

  root.addEventListener("focusout", e => {
    if (!root.contains(e.relatedTarget)) {
      focused = false;
      start();
    }
  });

  root.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") {
      show(active - 1);
      restart();
    }
    if (e.key === "ArrowRight") {
      show(active + 1);
      restart();
    }
  });

  start();
}

function renderKnowledgeSlides() {
  const slides = [...document.querySelectorAll("[data-knowledge-slide]")];
  const prev = document.getElementById("knowledge-prev");
  const next = document.getElementById("knowledge-next");
  const counter = document.getElementById("knowledge-counter");

  if (!slides.length || !prev || !next || !counter) return;

  let active = 0;

  const show = index => {
    active = Math.max(0, Math.min(index, slides.length - 1));

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === active);
      slide.setAttribute("aria-hidden", i === active ? "false" : "true");
    });

    prev.disabled = active === 0;
    next.disabled = active === slides.length - 1;
    counter.textContent = `${active + 1} / ${slides.length}`;
  };

  prev.addEventListener("click", () => show(active - 1));
  next.addEventListener("click", () => show(active + 1));
  show(0);
}

function renderQuotes() {
  const box = document.getElementById("dayanand-quote-box");
  const quote = document.getElementById("dayanand-quote");

  if (!box || !quote || !DAYANAND_QUOTES.length) return;

  let index = 0;
  let timer = null;
  let hovered = false;
  let focused = false;

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const show = nextIndex => {
    index = nextIndex % DAYANAND_QUOTES.length;

    quote.classList.add("quote-switching");

    window.setTimeout(() => {
      quote.textContent = DAYANAND_QUOTES[index].text;

      const source = document.getElementById("dayanand-quote-source");
      if (source) {
        source.textContent = `— ${DAYANAND_QUOTES[index].source}`;
      }

      quote.classList.remove("quote-switching");
    }, 220);
  };

  const start = () => {
    stop();

    if (!hovered && !focused && DAYANAND_QUOTES.length > 1) {
      timer = window.setInterval(() => show(index + 1), 5000);
    }
  };

  quote.textContent = DAYANAND_QUOTES[0].text;

  const source = document.getElementById("dayanand-quote-source");
  if (source) {
    source.textContent = `— ${DAYANAND_QUOTES[0].source}`;
  }

  box.addEventListener("mouseenter", () => {
    hovered = true;
    stop();
  });

  box.addEventListener("mouseleave", () => {
    hovered = false;
    start();
  });

  box.addEventListener("focusin", () => {
    focused = true;
    stop();
  });

  box.addEventListener("focusout", e => {
    if (!box.contains(e.relatedTarget)) {
      focused = false;
      start();
    }
  });

  start();
}

function renderMembers() {
  Object.entries(LEADERS).forEach(([key, data]) => {
    const name = document.querySelector(`[data-leader-name="${key}"]`);
    const quote = document.querySelector(`[data-leader-quote="${key}"]`);
    const tenure = document.querySelector(`[data-leader-tenure="${key}"]`);
    const image = document.querySelector(`[data-leader-image="${key}"]`);

    if (name) name.textContent = data.name;
    if (quote) quote.textContent = data.quote;
    if (tenure) tenure.textContent = data.tenure;

    if (image) {
      image.src = data.image;
      image.alt = data.name;
    }
  });

  const list = document.getElementById("member-list");

  if (list) {
    MEMBER_LIST.forEach(member => {
      const li = document.createElement("li");
      const name = document.createElement("strong");
      const note = document.createElement("span");

      name.textContent = member.name;
      note.textContent = ` — ${member.note}`;

      li.append(name, note);
      list.append(li);
    });
  }
}

renderArchive();
renderCarousel();
renderKnowledgeSlides();
renderQuotes();
renderMembers();
