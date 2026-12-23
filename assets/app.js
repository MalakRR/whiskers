/* ============================================================
   Whiskers — app logic
   Plain JavaScript, no build step, no libraries.
   Everything saves to this browser only (localStorage).
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- small storage helper (fails quietly in private mode) ---------- */
const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem("whiskers:" + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem("whiskers:" + key, JSON.stringify(value)); } catch (e) {}
  }
};

const today = () => new Date().toISOString().slice(0, 10);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name, cls = "icon") => '<svg class="' + cls + '" aria-hidden="true"><use href="#' + name + '"/></svg>';

/* ============================================================
   Routing
   ============================================================ */
const VIEWS = ["home", "health", "vets", "shop", "safety", "community"];

function currentView() {
  const hash = location.hash.replace("#/", "").trim();
  return VIEWS.includes(hash) ? hash : "home";
}

function renderRoute() {
  const view = currentView();
  $$(".view").forEach((el) => el.classList.toggle("is-active", el.dataset.view === view));
  $$(".tab").forEach((a) => a.classList.toggle("is-active", a.dataset.tab === view));
  $$(".bottomnav a").forEach((a) => a.classList.toggle("is-active", a.dataset.tab === view));
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

window.addEventListener("hashchange", renderRoute);

/* ============================================================
   HOME — pet profile, reminders, tip of the day
   ============================================================ */
const PET_ICON = { cat: "i-cat", dog: "i-dog", other: "i-paw" };

function renderPet() {
  const pet = store.get("pet", null);
  const setup = $("#pet-setup");
  const card = $("#pet-card");
  if (!pet) {
    setup.classList.remove("is-hidden");
    card.classList.add("is-hidden");
    $("#greeting").textContent = "Everything your pet needs, in one place.";
    return;
  }
  setup.classList.add("is-hidden");
  card.classList.remove("is-hidden");
  $("#pet-avatar").innerHTML = icon(PET_ICON[pet.kind] || "i-paw");
  $("#pet-title").textContent = pet.name;
  const bits = [pet.kind, pet.breed, pet.age ? pet.age + (pet.age === "1" ? " year" : " years") : ""].filter(Boolean);
  $("#pet-sub").textContent = bits.join(" · ");
  $("#greeting").textContent = "Welcome back, " + pet.name + "'s human.";
  $("#booking-pet").value = pet.name;
  $("#records-pet").textContent = pet.name;
}

$("#pet-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pet = {
    name: $("#pet-name").value.trim() || "Fluffy",
    kind: $("#pet-kind").value,
    breed: $("#pet-breed").value.trim(),
    age: $("#pet-age").value.trim()
  };
  store.set("pet", pet);
  renderPet();
});

$("#pet-edit").addEventListener("click", () => {
  const pet = store.get("pet", {});
  $("#pet-name").value = pet.name || "";
  $("#pet-kind").value = pet.kind || "cat";
  $("#pet-breed").value = pet.breed || "";
  $("#pet-age").value = pet.age || "";
  $("#pet-card").classList.add("is-hidden");
  $("#pet-setup").classList.remove("is-hidden");
});

const DEFAULT_REMINDERS = [
  { text: "Grooming session this week", done: false },
  { text: "Rabies vaccine booster", done: false },
  { text: "Flea treatment, every 4 weeks", done: true }
];

function renderReminders() {
  const list = store.get("reminders", DEFAULT_REMINDERS);
  const ul = $("#reminders");
  ul.innerHTML = list.map((r, i) => `
    <li class="${r.done ? "done" : ""}">
      <input type="checkbox" data-i="${i}" ${r.done ? "checked" : ""} aria-label="Mark done">
      <span>${esc(r.text)}</span>
      <button type="button" data-remove="${i}" aria-label="Remove">✕</button>
    </li>`).join("");
  const left = list.filter((r) => !r.done).length;
  $("#reminder-count").textContent = left === 1 ? "1 left" : left + " left";
}

$("#reminders").addEventListener("change", (e) => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  const list = store.get("reminders", DEFAULT_REMINDERS);
  list[i].done = e.target.checked;
  store.set("reminders", list);
  renderReminders();
});

$("#reminders").addEventListener("click", (e) => {
  const i = e.target.dataset.remove;
  if (i === undefined) return;
  const list = store.get("reminders", DEFAULT_REMINDERS);
  list.splice(Number(i), 1);
  store.set("reminders", list);
  renderReminders();
});

$("#reminder-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#reminder-input");
  const text = input.value.trim();
  if (!text) return;
  const list = store.get("reminders", DEFAULT_REMINDERS);
  list.push({ text, done: false });
  store.set("reminders", list);
  input.value = "";
  renderReminders();
});

function renderTip() {
  const day = Math.floor(Date.now() / 86400000);
  const tip = TIPS[day % TIPS.length];
  $("#tip-text").textContent = tip;
  $("#tip-tag").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long" });
}

/* ============================================================
   HEALTH — live chat, AI helper, booking, records
   ============================================================ */
const CHAT_REPLIES = [
  { match: /vomit|sick|throw/i, text: "How many times, and was there food or bile in it? If it is more than three times in an hour, or there is blood, go to a clinic tonight instead of waiting." },
  { match: /not eat|appetite|hungry/i, text: "A cat that stops eating for more than 24 hours needs to be seen, it can affect the liver quickly. For a dog, 24 hours is usually the limit too. Has he been drinking?" },
  { match: /itch|scratch|skin|rash/i, text: "Where is it worst, and is there hair loss? Take a photo in daylight and check for fleas at the base of the tail. In the live app a vet could book a skin check from here." },
  { match: /vaccin|booster|shot/i, text: "Rabies and the core vaccines are yearly. In the live app the date on the last certificate would go straight into your reminders." },
  { match: /limp|leg|paw/i, text: "Check the paw for a cut or something stuck between the pads. If he will not put weight on it, or it started after a jump, that needs an X-ray." },
  { match: /groom|nail|bath/i, text: "In the live app grooming slots with partner clinics would show here. For now, tell me which area you are in and whether your pet handles the dryer well." },
  { match: /emergency|bleed|breath|collapse/i, text: "That sounds urgent. Do not wait for a reply here: open the Vet Locator, pick the 24/7 filter and call the clinic while you head over." }
];

function addMsg(log, text, who) {
  const div = document.createElement("div");
  div.className = "msg " + (who === "me" ? "msg-me" : "msg-them");
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function replyLater(log, text) {
  const typing = addMsg(log, "typing…", "them");
  typing.classList.add("msg-typing");
  setTimeout(() => {
    typing.classList.remove("msg-typing");
    typing.textContent = text;
    log.scrollTop = log.scrollHeight;
  }, 700);
}

const QUICK_QUESTIONS = ["My cat is not eating", "Vaccine schedule", "Book a grooming", "It is an emergency"];

function initChat() {
  const log = $("#chat-log");
  addMsg(log, "This is a demo chat. Tap a question below or type your own, and you will see a reply written in advance. Nothing here comes from a vet.", "them");
  const quick = $("#chat-quick");
  quick.innerHTML = QUICK_QUESTIONS.map((q) => `<button type="button">${esc(q)}</button>`).join("");
  quick.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    askChat(e.target.textContent);
  });
  $("#chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#chat-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    askChat(text);
  });
}

function askChat(text) {
  const log = $("#chat-log");
  addMsg(log, text, "me");
  const hit = CHAT_REPLIES.find((r) => r.match.test(text));
  replyLater(log, hit ? hit.text : "Got it. How long has this been going on, and is your pet eating and drinking normally?");
}

/* AI helper */
const AI_REPLIES = [
  { match: /vomit|threw up/i, text: "Vomiting: withhold food for 4 to 6 hours but keep water available, then offer small bland meals. See a vet today if it repeats more than three times, if there is blood, or if your pet is a puppy or kitten." },
  { match: /not eat|appetite/i, text: "Not eating: note when they last ate. More than 24 hours without food is a vet visit, and for cats sooner, because their liver reacts fast. Watch for hiding, vomiting or a change in drinking." },
  { match: /itch|scratch|skin/i, text: "Itching: check for fleas and look at the skin in daylight. Flea treatment every 4 weeks is the usual fix. If there is hair loss, crusting or a bad smell, a vet should look at it this week." },
  { match: /limp|leg|paw/i, text: "Limping: look at the paw for cuts or foreign objects, then rest your pet for a day. A limb that is not used at all, or swelling, needs an X-ray rather than waiting." },
  { match: /breath|choking|collapse|seizure|bleed/i, text: "This may be an emergency. Do not wait for an answer here: call the nearest open clinic now and follow their instructions. Use the Vet Locator with the 24/7 filter." },
  { match: /drink|water|thirst/i, text: "Drinking much more than usual can point to kidneys, diabetes or hormones. Track how much over 24 hours and book a blood test." }
];

function initAI() {
  const log = $("#ai-log");
  addMsg(log, "Describe what you are seeing. I will suggest the first steps and tell you when it needs a vet.", "them");
  $("#ai-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#ai-input");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    addMsg(log, text, "me");
    const hit = AI_REPLIES.find((r) => r.match.test(text));
    replyLater(log, (hit ? hit.text : "Thanks. Note when it started, whether your pet is eating, drinking and passing urine normally, and any change in behaviour. A photo helps. If anything gets worse, call a clinic rather than waiting.") + " This is guidance only, not a diagnosis.");
  });
}

/* Booking */
function initBooking() {
  const select = $("#booking-clinic");
  select.innerHTML = '<option value="">Pick a clinic</option>' +
    CLINICS.map((c) => `<option value="${esc(c.name)}">${esc(c.name)} — ${esc(c.area)}</option>`).join("");
  const date = $("#booking-date");
  date.min = today();
  $("#booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const clinic = select.value;
    const pet = $("#booking-pet").value.trim();
    const day = date.value;
    const time = $("#booking-time").value;
    const reason = $("#booking-reason").value.trim();
    if (!clinic || !pet || !day || !time) return;
    const pretty = new Date(day + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
    $("#booking-result").innerHTML = `
      <div class="confirm-card">
        <strong>Request saved for ${esc(pet)}</strong>
        <span>${esc(clinic)} · ${esc(pretty)} at ${esc(time)}${reason ? " · " + esc(reason) : ""}</span>
        <span class="fineprint">Demo only: nothing has been sent to the clinic. In the live app the clinic confirms the slot and you get a reminder.</span>
      </div>`;
    const all = store.get("bookings", []);
    all.push({ clinic, pet, day, time, reason });
    store.set("bookings", all);
  });
}

/* Records */
const DEFAULT_RECORDS = ["Rabies vaccine — 12 Mar 2026", "Neutering — 8 Jan 2026", "Flea and tick treatment — 2 Dec 2026"];

function renderRecords() {
  const list = store.get("records", DEFAULT_RECORDS);
  $("#record-list").innerHTML = list.map((r, i) => `
    <li><span>${esc(r)}</span><button type="button" data-remove="${i}" aria-label="Remove">✕</button></li>`).join("");
}

function initRecords() {
  renderRecords();
  $("#record-list").addEventListener("click", (e) => {
    const i = e.target.dataset.remove;
    if (i === undefined) return;
    const list = store.get("records", DEFAULT_RECORDS);
    list.splice(Number(i), 1);
    store.set("records", list);
    renderRecords();
  });
  $("#record-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#record-input");
    const text = input.value.trim();
    if (!text) return;
    const list = store.get("records", DEFAULT_RECORDS);
    list.push(text);
    store.set("records", list);
    input.value = "";
    renderRecords();
  });
}

/* ============================================================
   VET LOCATOR
   ============================================================ */
const vetState = { city: "all", area: "all", care: "all", species: "allpets", query: "" };

function vetMatches(c, s) {
  s = s || vetState;
  if (s.care === "open24" && !c.open24) return false;
  if (s.care === "surgery" && !c.surgery) return false;
  if (s.care === "dental" && !c.dental) return false;
  if (s.city !== "all" && (c.city || "Cairo") !== s.city) return false;
  if (s.area !== "all" && c.area !== s.area) return false;
  const species = c.species || [];
  if (s.species === "allpets") {
    if (species.length && species.every((sp) => sp === "equine")) return false;
  } else if (!species.includes(s.species)) return false;
  if (!s.query) return true;
  const hay = [c.name, c.city || "", c.area, c.address, c.hours, (c.tags || []).join(" "), c.speciesNote || ""].join(" ").toLowerCase();
  return hay.includes(s.query);
}

function vetCount(group, value) {
  const s = Object.assign({}, vetState, { [group]: value });
  return CLINICS.filter((c) => vetMatches(c, s)).length;
}

function chipRow(group, items, current) {
  return items.map((f) => {
    const n = vetCount(group, f.id);
    return `<button class="chip ${current === f.id ? "is-active" : ""}" data-group="${group}" data-value="${esc(f.id)}" type="button">${esc(f.label)}<span class="chip-n">${n}</span></button>`;
  }).join("");
}

function vetCities() {
  const seen = [...new Set(CLINICS.map((c) => c.city))];
  seen.sort((a, b) => (a === "Cairo" ? -1 : b === "Cairo" ? 1 : a.localeCompare(b)));
  return seen;
}

function mapsUrl(c) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(c.name + ", " + c.address + ", " + (c.city || "Cairo") + ", Egypt");
}

function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return url; }
}

function vetCard(c) {
  const tags = (c.tags || []).map((t) => {
    const cls = t === "Surgery" || t === "Orthopedic surgery" ? "tag tag-surgery" : t === "Dental" ? "tag tag-dental" : "tag";
    return `<span class="${cls}">${esc(t)}</span>`;
  }).join("");
  const phones = c.phones || [c.phone, c.phone2].filter(Boolean);
  const call = phones.length
    ? `<a class="btn btn-primary" href="tel:${esc(phones[0])}">Call ${esc(phones[0])}</a>`
    : '<span class="vet-note">Number not published</span>';
  const also = phones.length > 1 ? `<span class="vet-note">Also ${phones.slice(1, 3).map(esc).join(" · ")}</span>` : "";
  const dir = c.mobile
    ? '<span class="vet-note">Mobile vet, no clinic address</span>'
    : `<a class="btn btn-ghost" href="${mapsUrl(c)}" target="_blank" rel="noopener">Directions</a>`;
  const city = c.city || "Cairo";
  const where = c.area && c.area !== city ? `${city} · ${c.area}` : city;
  const treats = (c.species || []).length
    ? `<p class="vet-addr"><span class="muted">Treats:</span> ${c.species.map((sp) => SPECIES_LABEL[sp] || sp).join(", ")}</p>`
    : "";
  const srcLabel = c.sourceType || hostOf(c.source || c.site);
  const srcHref = c.source || c.site;
  return `
    <article class="vet-card">
      <div class="vet-top">
        <div>
          <div class="vet-area">${esc(where)}</div>
          <h3>${esc(c.name)}</h3>
        </div>
        ${c.open24 ? '<span class="badge-open">Open 24/7</span>' : ""}
      </div>
      <p class="vet-addr">${esc(c.address)}</p>
      <p class="vet-addr"><strong>${esc(c.hours)}</strong></p>
      ${treats}
      <div class="vet-tags">${tags}</div>
      <div class="vet-actions">
        ${call}
        ${dir}
      </div>
      ${also}
      <span class="vet-src">Source: <a href="${esc(srcHref)}" target="_blank" rel="noopener">${esc(srcLabel)}</a></span>
    </article>`;
}

function renderVets() {
  const legacy = $("#vet-chips");
  if (legacy) legacy.remove();
  $("#vet-city-chips").innerHTML = chipRow("city", [{ id: "all", label: "All Egypt" }].concat(vetCities().map((c) => ({ id: c, label: c }))), vetState.city);

  const areaRow = $("#vet-area-row");
  if (vetState.city === "all") {
    areaRow.hidden = true;
    $("#vet-area-chips").innerHTML = "";
  } else {
    areaRow.hidden = false;
    const areas = [...new Set(CLINICS.filter((c) => c.city === vetState.city).map((c) => c.area))].sort();
    $("#vet-area-chips").innerHTML = chipRow("area", [{ id: "all", label: "All areas" }].concat(areas.map((a) => ({ id: a, label: a }))), vetState.area);
  }

  $("#vet-care-chips").innerHTML = chipRow("care", VET_CARE, vetState.care);
  $("#vet-species-chips").innerHTML = chipRow("species", VET_SPECIES, vetState.species);

  const list = CLINICS.filter((c) => vetMatches(c));
  $("#vet-count").textContent = (list.length === 1 ? "1 clinic" : list.length + " clinics") +
    (vetState.species === "allpets" ? " · companion pets" : "");
  $("#vet-grid").innerHTML = list.length
    ? list.map(vetCard).join("")
    : '<p class="empty-state">No clinic matches that combination. Try another species, area or care filter.</p>';
}

function initVets() {
  renderVets();
  $(".vet-controls").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-group]");
    if (!btn) return;
    const group = btn.dataset.group;
    vetState[group] = btn.dataset.value;
    if (group === "city") vetState.area = "all";
    renderVets();
  });
  $("#vet-search").addEventListener("input", (e) => {
    vetState.query = e.target.value.trim().toLowerCase();
    renderVets();
  });
}

/* ============================================================
   SHOP
   ============================================================ */
const shopState = { group: "All" };

const SHOP_KIND_LABEL = {
  shop: "Online shop",
  storefront: "In store only, no online ordering",
  social: "Social media only, no website",
  branch: "Branch, same catalogue as the shop above",
  noproducts: "Online shop, product pages not individually verified"
};

function shopGroup(s) {
  if (s.city === "Egypt") return "Nationwide";
  if (s.city === "Cairo") return s.area;
  return s.city;
}

function shopGroups() {
  const order = ["Maadi", "Nasr City", "New Cairo", "El Shorouk", "Alexandria", "Giza", "Hurghada", "Nationwide"];
  const present = [...new Set(STORES.map(shopGroup))];
  return order.filter((g) => present.includes(g));
}

function shopProducts() {
  const out = [];
  STORES.forEach((s) => s.products.forEach((p) => out.push({ store: s, product: p })));
  return out;
}

function priceSearch(query) {
  const q = query.toLowerCase().trim();
  if (!q || typeof PRICE_COMPARE === "undefined") return [];
  const words = q.split(/\s+/).filter(Boolean);
  const scored = PRICE_COMPARE.products.map((p) => {
    const hay = (p.product + " " + (p.audience || "") + " " + p.offers.map((o) => o.listing_title + " " + (o.size || "")).join(" ")).toLowerCase();
    const hits = words.filter((w) => hay.includes(w)).length;
    return { p, hits };
  }).filter((x) => x.hits === words.length);
  scored.sort((a, b) => b.p.shops_carrying - a.p.shops_carrying);
  return scored.slice(0, 3).map((x) => x.p);
}

function compareCard(p) {
  const offers = p.offers.slice().sort((a, b) => {
    if (a.in_stock !== b.in_stock) return a.in_stock ? -1 : 1;
    return a.price_egp - b.price_egp;
  });
  const rows = offers.map((o) => {
    const cls = o.in_stock ? "compare-row" : "compare-row is-out";
    const stock = o.in_stock ? "" : '<span class="compare-out">Out of stock</span>';
    const src = o.verified_from === "data" ? '<span class="compare-src">price from shop data</span>' : "";
    return `<li class="${cls}">
      <span class="compare-shop">${esc(o.shop)}<span class="compare-area">${esc(o.shop_area || "")}</span></span>
      <span class="compare-price">${Number(o.price_egp).toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} EGP ${stock}</span>
      <span class="compare-delivery">${esc((o.delivery || "").replace(/^Delivery:\s*/i, ""))}</span>
      <span class="compare-buy">${o.in_stock ? `<a class="btn btn-primary btn-small" href="${esc(o.url)}" target="_blank" rel="noopener">Buy</a>` : ""}</span>
      ${src}
    </li>`;
  }).join("");
  return `<article class="compare-card">
    <h3>${esc(p.product)}</h3>
    <p class="muted">${esc(p.audience || "")} · carried by ${p.shops_carrying} shops · cheapest in stock first</p>
    <ul class="compare-list">${rows}</ul>
  </article>`;
}

function renderShop() {
  if (typeof STORES === "undefined") return;
  const all = shopProducts();
  const groups = shopGroups().filter((g) => all.some((x) => shopGroup(x.store) === g));
  $("#shop-chips").innerHTML = [{ id: "All", label: "All shops" }]
    .concat(groups.map((g) => ({ id: g, label: g })))
    .map((g) => {
      const n = g.id === "All" ? all.length : all.filter((x) => shopGroup(x.store) === g.id).length;
      return `<button class="chip ${shopState.group === g.id ? "is-active" : ""}" data-group="${esc(g.id)}" type="button">${esc(g.label)}<span class="chip-n">${n}</span></button>`;
    }).join("");

  const q = ($("#shop-search") || {}).value || "";
  const matches = priceSearch(q);
  const compareBox = $("#compare-results");
  if (compareBox) {
    compareBox.innerHTML = matches.length
      ? matches.map(compareCard).join("") + '<p class="fineprint">Prices read from each shop on ' + esc(PRICE_CHECKED) + '. A few were taken from the shop\'s product data rather than the rendered page and are marked. Delivery is the shop\'s own published terms.</p>'
      : "";
    compareBox.hidden = matches.length === 0;
  }
  const list = all.filter((x) => shopState.group === "All" || shopGroup(x.store) === shopState.group);
  $("#product-grid").innerHTML = list.map(({ store, product }) => `
    <article class="product">
      <div class="product-art" aria-hidden="true">${icon("i-bag")}</div>
      <span class="brandline">${store.site ? `<a href="${esc(store.site)}" target="_blank" rel="noopener">${esc(store.name)}</a>` : esc(store.name)}</span>
      <h3>${esc(product.name)}</h3>
      <span class="price">${esc(product.price)} EGP</span>
      <a class="btn btn-primary btn-small" href="${esc(product.url)}" target="_blank" rel="noopener">Buy at ${esc(store.name)}</a>
    </article>`).join("");

  const stores = STORES.filter((s) => shopState.group === "All" || shopGroup(s) === shopState.group);
  const storeGrid = $("#store-grid");
  if (!storeGrid) return;
  storeGrid.innerHTML = stores.map((s) => `
    <article class="vet-card">
      <div class="vet-top">
        <div>
          <div class="vet-area">${esc(shopGroup(s))}</div>
          <h3>${s.site ? `<a href="${esc(s.site)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name)}</h3>
        </div>
      </div>
      <p class="vet-addr">${esc(s.address)}</p>
      <p class="vet-addr"><strong>${esc(s.order)}</strong></p>
      <p class="vet-addr">${esc(s.delivery || "Delivery not stated")}</p>
      <span class="vet-src">${esc(SHOP_KIND_LABEL[s.kind] || "")}</span>
    </article>`).join("");
}

function initShop() {
  renderShop();
  const chips = $("#shop-chips");
  if (!chips) return;
  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-group]");
    if (!btn) return;
    shopState.group = btn.dataset.group;
    renderShop();
  });
  const search = $("#shop-search");
  if (search) search.addEventListener("input", () => renderShop());
}

/* ============================================================
   SAFETY
   ============================================================ */
function initSafety() {
  $("#first-aid").innerHTML = FIRST_AID.map((item, i) => `
    <details class="acc-item" ${i === 0 ? "open" : ""}>
      <summary>${esc(item.title)}</summary>
      <div class="acc-body">${item.body}</div>
    </details>`).join("");

  const saved = store.get("waitlist", null);
  if (saved) $("#waitlist-note").textContent = "You are on the list as " + saved + ". Nothing was ordered.";
  $("#waitlist-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#waitlist-email").value.trim();
    if (!email) return;
    store.set("waitlist", email);
    $("#waitlist-note").textContent = "You are on the list as " + email + ". Nothing was ordered.";
    $("#waitlist-email").value = "";
  });
}

/* ============================================================
   COMMUNITY
   ============================================================ */
const adoptState = { species: "All", city: "All" };

function petSort(a, b) {
  const ap = a.photo ? 0 : 1, bp = b.photo ? 0 : 1;
  if (ap !== bp) return ap - bp;
  const an = /^[\p{L}]/u.test(a.name) ? 0 : 1, bn = /^[\p{L}]/u.test(b.name) ? 0 : 1;
  if (an !== bn) return an - bn;
  return a.name.localeCompare(b.name);
}

function renderAdopt() {
  const grid = $("#adopt-grid");
  if (!grid || typeof PETS === "undefined") return;
  const chips = $("#adopt-chips");
  const species = ["All", "Dogs", "Cats"];
  const cities = ["All"].concat([...new Set(PETS.map((p) => p.city))].sort());
  if (chips) {
    chips.innerHTML =
      species.map((s) => `<button class="chip ${adoptState.species === s ? "is-active" : ""}" data-species="${s}" type="button">${s}</button>`).join("") +
      cities.map((c) => `<button class="chip ${adoptState.city === c ? "is-active" : ""}" data-city="${c}" type="button">${c === "All" ? "Every city" : c}</button>`).join("");
  }
  const list = PETS.filter((p) => {
    if (adoptState.species === "Dogs" && p.species !== "dog") return false;
    if (adoptState.species === "Cats" && p.species !== "cat") return false;
    if (adoptState.city !== "All" && p.city !== adoptState.city) return false;
    return true;
  }).sort(petSort);

  grid.innerHTML = list.map((p) => {
    const facts = [p.species === "dog" ? "Dog" : "Cat", p.breed, p.sex, p.age, p.size].filter(Boolean).join(" · ");
    const photo = p.photo
      ? `<img class="pet-photo" src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">`
      : `<div class="pet-photo pet-photo-missing">Photo not loading from the shelter's page</div>`;
    return `
    <article class="adopt-card">
      ${photo}
      <h3>${esc(p.name)}</h3>
      <p class="muted">${esc(facts)}</p>
      <p class="muted">${esc(p.description)}</p>
      <p class="vet-addr"><strong>${esc(p.shelter)}</strong> · ${esc(p.area)}</p>
      <div class="adopt-foot">
        <a class="btn btn-ghost btn-small" href="${esc(p.listing)}" target="_blank" rel="noopener">See ${esc(p.name)} on the shelter's site</a>
      </div>
      <span class="vet-src">Listed by the shelter · checked ${esc(PETS_CHECKED)}</span>
    </article>`;
  }).join("");
}

function initAdopt() {
  renderAdopt();
  const chips = $("#adopt-chips");
  if (!chips) return;
  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.species) adoptState.species = btn.dataset.species;
    if (btn.dataset.city) adoptState.city = btn.dataset.city;
    renderAdopt();
  });
}

function initCommunity() {
  $("#lost-board").innerHTML = LOST.map((p) => `
    <li>
      <strong>${esc(p.title)}</strong>
      <span class="meta">${esc(p.area)} · ${esc(p.when)}</span>
      <p>${esc(p.body)}</p>
    </li>`).join("");

  $("#feed-list").innerHTML = FEED.map((p) => `
    <li>
      <strong>${esc(p.who)} <span class="meta">${esc(p.when)}</span></strong>
      <p>${esc(p.body)}</p>
    </li>`).join("");
}

/* ============================================================
   Segmented panels (Health, Community)
   ============================================================ */
function initSegmented() {
  $$(".segmented").forEach((group) => {
    const container = group.parentElement;
    group.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg");
      if (!btn) return;
      $$(".seg", group).forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      $$(":scope > .panel", container).forEach((p) => {
        p.classList.toggle("is-active", p.dataset.panel === btn.dataset.panel);
      });
    });
  });
}

/* ============================================================
   Boot
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderRoute();
  renderPet();
  renderReminders();
  renderTip();
  initChat();
  initAI();
  initBooking();
  initRecords();
  initVets();
  initShop();
  initSafety();
  initCommunity();
  initAdopt();
  initSegmented();
});
