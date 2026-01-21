// assets/app.js
// Full app logic with SEARCH + TAG FILTERS + DATE FILTER
// Works with window.UAP_DATA and dateRange fields

function $(id) {
  return document.getElementById(id);
}

function copyText(text) {
  if (!navigator.clipboard) {
    prompt("Copy this link:", text);
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied to clipboard.");
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function uniqueTags(items) {
  return [...new Set(items.flatMap(i => i.tags || []))]
    .sort((a, b) => a.localeCompare(b));
}

function buildTagBar(tagBarEl, allTags, activeTags, onChange) {
  tagBarEl.innerHTML = "";
  allTags.forEach(tag => {
    const el = document.createElement("div");
    el.className = "tag";
    el.textContent = tag;
    el.onclick = () => {
      if (activeTags.has(tag)) {
        activeTags.delete(tag);
        el.classList.remove("active");
      } else {
        activeTags.add(tag);
        el.classList.add("active");
      }
      onChange();
    };
    tagBarEl.appendChild(el);
  });
}

function matchItem(item, query, activeTags, selectedDate) {
  const text = [
    item.title,
    item.desc,
    item.agency,
    item.type,
    ...(item.tags || [])
  ].join(" ").toLowerCase();

  const queryOk =
    !query || text.includes(query.toLowerCase());

  const tagsOk =
    activeTags.size === 0 ||
    (item.tags || []).some(t => activeTags.has(t));

  const dateOk =
    selectedDate === "all" ||
    (item.dateRange || "unknown") === selectedDate;

  return queryOk && tagsOk && dateOk;
}

function cardHTML(item) {
  const pills = (item.tags || [])
    .map(t => `<span class="pill">${escapeHtml(t)}</span>`)
    .join(" ");

  return `
    <div class="card">
      ${item.img ? `<img src="${item.img}" alt="${escapeHtml(item.title)}">` : ""}
      <div class="pad">
        <div class="kicker">
          <span class="pill">${escapeHtml(item.agency || "—")}</span>
          <span class="pill">${escapeHtml(item.type || "—")}</span>
          <span class="pill">${escapeHtml(item.dateRange || "unknown")}</span>
        </div>
        <div class="title">${escapeHtml(item.title)}</div>
        ${item.desc ? `<p class="desc">${escapeHtml(item.desc)}</p>` : ""}
        <div class="links"></div>
        ${pills ? `<div class="small">Tags: ${pills}</div>` : ""}
      </div>
    </div>
  `;
}

function fillLinks(cardEl, links) {
  const box = cardEl.querySelector(".links");
  if (!box || !links) return;

  links.forEach(l => {
    const a = document.createElement("a");
    a.className = "btn";
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = l.label;
    box.appendChild(a);

    const b = document.createElement("button");
    b.className = "btn";
    b.textContent = "Copy link";
    b.onclick = () => copyText(l.url);
    box.appendChild(b);
  });
}

function renderCards(gridEl, items) {
  gridEl.innerHTML = "";

  if (!items.length) {
    gridEl.innerHTML = `
      <div class="card">
        <div class="pad">
          <div class="title">No matches</div>
          <p class="desc">Try removing filters or using fewer search words.</p>
        </div>
      </div>`;
    return;
  }

  items.forEach(item => {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = cardHTML(item);
    const card = wrapper.firstElementChild;
    fillLinks(card, item.links);
    gridEl.appendChild(card);
  });
}

/* ===============================
   MAIN INITIALIZER
   =============================== */

function initPage(dataArray) {
  const grid = $("grid");
  const searchBox = $("q");
  const tagBar = $("tagBar");
  const dateFilter = $("dateFilter");

  const activeTags = new Set();
  const allTags = uniqueTags(dataArray);

  buildTagBar(tagBar, allTags, activeTags, render);

  function render() {
    const query = searchBox.value.trim();
    const selectedDate = dateFilter ? dateFilter.value : "all";

    const filtered = dataArray.filter(item =>
      matchItem(item, query, activeTags, selectedDate)
    );

    renderCards(grid, filtered);
  }

  if (searchBox) searchBox.addEventListener("input", render);
  if (dateFilter) dateFilter.addEventListener("change", render);

  render();
}