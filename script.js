const scriptURL =
  "https://script.google.com/macros/s/AKfycbyneYc5JU7V3_R6-DxZ_ursRy8kcxQmTJqUzrTJrE07PEDdjZ_eB2VrYYee_lkF1JrI/exec";

const PROMO = { code: "FREE30", percent: 0.3 };

/* ផលិតផល៖ កែឈ្មោះ និងតម្លៃនៅទីនេះ
   key   = ឈ្មោះដែលផ្ញើទៅ Google Sheet (កុំប្តូរ បើមិនបានប្តូរក្នុង Sheet ដែរ)
   price = តម្លៃដែលគិតក្នុងកន្ត្រក, range = តម្លៃដែលបង្ហាញ */
const PRODUCTS = [
  { key: "Canvas Pro", name: "Canva Pro", img: "Canvas", price: 5, range: "$2.50 - $5.00",
    text: "ប្រើប្រាស់គ្រប់ Tools, Templates និងរូបភាព Premium ងាយស្រួលសម្រាប់អ្នករចនា (Graphic Design)។",
    points: ["Full Access គ្រប់ Tool", "គ្មាន Watermark"] },
  { key: "CHAT GPT PLUS", name: "ChatGPT Plus", img: "ChatGPT", price: 7, range: "$7.00 - $11.00",
    text: "ជំនួយការ AI ជួយដោះស្រាយលំហាត់ សរសេរកូដ បកប្រែភាសា និងវិភាគទិន្នន័យស្មុគស្មាញបានយ៉ាងរហ័ស។",
    points: ["ឆ្លាតវៃបំផុត", "ជំនួយការការងារ"] },
  { key: "Gemini Pro", name: "Gemini Pro", img: "Gemini", price: 35, range: "$9.00 - $35.00",
    text: "AI របស់ Google ដែលអាចភ្ជាប់ជាមួយ Drive, Docs និង Gmail ដើម្បីបង្កើនប្រសិទ្ធភាពការងារការិយាល័យ។",
    points: ["ប្រើ AI របស់ Google", "លឿនរហ័ស"] },
  { key: "Youtube Premium", name: "YouTube Premium Family", img: "youtube", price: 5, range: "$2.50 - $5.00",
    text: "មើលវីដេអូគ្មានការផ្សាយពាណិជ្ជកម្ម ស្ដាប់តន្ត្រីពេលបិទអេក្រង់ និងទាញយកទុកមើលពេលអត់ Internet។",
    points: ["Family Account អាចបន្ថែមសមាជិក 5 នាក់"] },
  { key: "Netflex 4K", name: "Netflix 4K Family", img: "Netflex", price: 9, range: "$9.00",
    text: "មើលភាពយន្ត និងស៊េរីល្បីៗជុំវិញពិភពលោក ដោយមិនមានការរំខានពីការផ្សាយពាណិជ្ជកម្ម។",
    points: ["Family Account អាចបន្ថែម 5 Slot", "Ultra HD 4K"] },
  { key: "Capcut Pro", name: "CapCut Pro", img: "Capcut", price: 5, range: "$2.50 - $5.00",
    text: "កាត់តវីដេអូជាមួយ Effects, Filters និង Cloud Space កម្រិត Pro ឱ្យវីដេអូមើលទៅអាជីព។",
    points: ["No Ads, Share និង Private", "កម្រិតខ្ពស់ 4K"] },
  { key: "Boost Page", name: "Boost Page", img: "A4", price: 45, range: "$45.00", boost: true,
    text: "បញ្ចុះតម្លៃ 20% សម្រាប់អតិថិជន 10 នាក់ដំបូងដែលចុះឈ្មោះថ្ងៃនេះ។ ប្រឹក្សាយោបល់ឥតគិតថ្លៃតាម Telegram។",
    points: ["FREE BOOST 7 DAY"] },
  { key: "All In One for Boost", name: "All in One for Boost", img: "A2", price: 60, range: "$60.00", boost: true,
    text: "ទទួលបាន Canva, ChatGPT, Gemini, YouTube, Netflix និង CapCut ក្នុងកញ្ចប់តែមួយ។",
    more: ["រចនារូបភាពជាមួយ Canva សរសេរ Caption ជាមួយ AI និងកាត់តវីដេអូជាមួយ CapCut",
      "សន្សំសំចៃជាងការទិញដាច់ដោយឡែកពីគ្នា",
      "មាន AI ជួយគិតយុទ្ធសាស្ត្រលក់ និងដោះស្រាយបញ្ហាផេក 24/7",
      "មាន YouTube និង Netflix 4K សម្រាប់ការកម្សាន្ត"] },
  { key: "Boost Page Ads / Live", name: "Boost Page Ads / Live", img: "A3", price: 50, range: "$35.00 - $50.00", boost: true,
    text: "ជួយឱ្យអាជីវកម្ម និងការ Live លក់ដូររបស់អ្នក បង្ហាញទៅកាន់អតិថិជនគោលដៅ។",
    more: ["ទាក់ទាញអ្នកមើល និងការសាកសួរច្រើនជាងមុន",
      "បង្កើន Like, Follow និង Engagement ឱ្យផេកគួរឱ្យជឿជាក់",
      "កំណត់អតិថិជនតាមវ័យ ភេទ ទីតាំង និងចំណង់ចំណូលចិត្ត",
      "រៀបចំ Ads និងគណនីឱ្យមានសុវត្ថិភាព ជៀសវាងការជាប់ Lock ឬខូចផេក"] },
];

const $ = (id) => document.getElementById(id);
const money = (n) => "$" + n.toFixed(2);
const find = (key) => PRODUCTS.find((p) => p.key === key);

/* localStorage អាចត្រូវបានបិទក្នុង Browser ខ្លះ */
function load(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* មិនអាចរក្សាទុកបាន */ }
}

/* ========== បង្ហាញផលិតផល ========== */
const list = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const pic = (p) =>
  `<div class="pic${p.boost ? " full" : ""}" style="background-image:url('img/${p.img}.jpg')"></div>`;

const card = (p) => `
  <article class="card" id="${p.img}">
    ${pic(p)}
    <h3>${p.name}</h3>
    <p>${p.text}</p>
    ${p.points ? list(p.points) : ""}
    ${p.more ? `<details><summary>ព័ត៌មានលម្អិត</summary>${list(p.more)}</details>` : ""}
    <div class="price"><b>${p.range}</b>${
      p.range.includes(" - ") ? `<small>តម្លៃក្នុងកន្ត្រក៖ ${money(p.price)}</small>` : ""
    }</div>
    <button type="button" class="btn wide" data-add="${p.key}">បញ្ចូលទៅកន្ត្រក</button>
  </article>`;

const apps = PRODUCTS.filter((p) => !p.boost);
if ($("apps")) {
  $("apps").innerHTML = apps.map(card).join("");
  $("boost").innerHTML = PRODUCTS.filter((p) => p.boost).map(card).join("");
  // កាតត្រូវបានបង្កើតដោយ JS ដូច្នេះត្រូវរំកិលទៅកាន់ #link ដោយខ្លួនឯង
  if (location.hash) $(location.hash.slice(1))?.scrollIntoView();
}
if ($("tiles")) {
  $("tiles").innerHTML = apps
    .map((p) => `<a href="MyProduct.html#${p.img}">${pic(p)}${p.name}<small>${p.range}</small></a>`)
    .join("");
}

/* ========== កន្ត្រក ========== */
let cart = [];
try { cart = JSON.parse(load("cart") || "[]").filter(find); } catch { /* ទិន្នន័យខូច */ }
let promo = "";
let step = "details"; // details -> pay
let busy = false;

function totals() {
  const subtotal = cart.reduce((sum, key) => sum + find(key).price, 0);
  const off = promo ? subtotal * PROMO.percent : 0;
  return { off, total: subtotal - off };
}

function renderCart() {
  save("cart", JSON.stringify(cart));
  $("cart-count").textContent = cart.length;
  $("cart-items").innerHTML = cart.length
    ? cart.map((key, i) => `<li><span>${find(key).name}</span><b>${money(find(key).price)}</b>
        <button type="button" data-remove="${i}" aria-label="លុប ${find(key).name}">លុប</button></li>`).join("")
    : "<li>មិនទាន់មានទំនិញទេ</li>";
  const { off, total } = totals();
  $("cart-total").textContent = money(total);
  $("discount").textContent = off ? `បញ្ចុះ ${money(off)}` : "";
  $("order").hidden = !cart.length;
}

function setStep(next) {
  step = next;
  $("pay").hidden = step !== "pay";
  $("btn-main").textContent = step === "pay" ? "ផ្ញើវិក្កយបត្រ" : "បន្តទៅការបង់ប្រាក់";
}

function setBusy(on) {
  busy = on;
  document.querySelectorAll("#order input, #order button, #cart-items button").forEach((el) => (el.disabled = on));
}

const say = (text) => { $("msg").textContent = text; };

let toastTimer;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("on"), 2500);
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  const remove = e.target.closest("[data-remove]");
  if (busy) return;
  if (add) {
    cart.push(add.dataset.add);
    setStep("details");
    renderCart();
    toast(`បានបញ្ចូល ${find(add.dataset.add).name}`);
  } else if (remove) {
    cart.splice(Number(remove.dataset.remove), 1);
    renderCart();
  }
});

$("cart-open").onclick = () => { if (!busy) say(""); $("cart").showModal(); };
$("cart-close").onclick = () => $("cart").close();
$("cart").onclick = (e) => { if (e.target === $("cart") && e.offsetX < 0) $("cart").close(); };

$("promo-apply").onclick = () => {
  const ok = $("promo-code").value.trim().toUpperCase() === PROMO.code;
  if (ok) promo = PROMO.code;
  say(ok ? "បានប្រើកូដចុះថ្លៃ 30%" : "កូដមិនត្រឹមត្រូវទេ");
  renderCart();
};
$("promo-code").onkeydown = (e) => {
  if (e.key === "Enter") { e.preventDefault(); $("promo-apply").click(); }
};

/* ========== បញ្ជាទិញ ========== */
const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

$("order").onsubmit = async (e) => {
  e.preventDefault();
  if (busy || !cart.length) return;
  const name = $("user-name").value.trim();
  const phone = $("user-phone").value.trim();
  if (!name || !phone) return say("សូមបំពេញឈ្មោះ និងលេខ Telegram របស់អ្នក។");

  if (step === "details") {
    say("");
    setStep("pay");
    $("pay").scrollIntoView({ block: "start" });
    return;
  }

  const file = $("screenshot-input").files[0];
  if (!file) return say("សូមជ្រើសរើសរូបវិក្កយបត្ររបស់អ្នកសិន។");

  setBusy(true);
  say("កំពុងផ្ញើ... សូមកុំបិទទំព័រនេះ។");
  const items = cart.map((key) => find(key).name);
  const price = money(totals().total);
  try {
    // Apps Script ទទួលបានតែផលិតផលមួយក្នុងមួយ Order ដូច្នេះផ្ញើមុខទី ១
    // ហើយបញ្ជីពេញលេញត្រូវបានផ្ញើទៅ Telegram របស់ Admin
    const response = await fetch(scriptURL, {
      method: "POST",
      body: JSON.stringify({
        productName: cart[0], userName: name, userPhone: phone, price,
        promoCode: promo, image: await toBase64(file), imageName: file.name,
      }),
    });
    const result = await response.json();

    if (result.status === "Success") {
      fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, items, price, imageUrl: result.imageUrl }),
        keepalive: true,
      }).then((r) => { if (!r.ok) console.error("notify", r.status); }, console.error);

      say(`ជោគជ័យ! Account សម្រាប់ ${items[0]}៖\n${result.account}` +
        (items.length > 1 ? `\n\nសូមទាក់ទង Admin ដើម្បីទទួល៖ ${items.slice(1).join(", ")}` : ""));
      cart = [];
      promo = "";
      $("order").reset();
      setStep("details");
      renderCart();
    } else if (result.status === "Out of Stock") {
      say(`សុំទោស! ${items[0]} អស់ស្តុកហើយ។ បើអ្នកបានបង់ប្រាក់រួច សូមទាក់ទង Admin។`);
    } else {
      say("មានបញ្ហាក្នុងការផ្ញើ។ សូមទាក់ទង Admin។");
    }
  } catch (err) {
    console.error(err);
    say("មានបញ្ហាបច្ចេកទេស។ បើអ្នកបានបង់ប្រាក់រួច សូមទាក់ទង Admin។");
  } finally {
    setBusy(false);
    $("msg").scrollIntoView({ block: "nearest" });
  }
};

renderCart();

/* ========== រាប់អ្នកចូលមើល ========== */
let visitorId = load("visitor");
if (!visitorId) {
  visitorId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  save("visitor", visitorId);
}

async function countVisit(ping) {
  try {
    const response = await fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: visitorId, ping }),
    });
    if (!response.ok) return false;
    const stats = await response.json();
    document.querySelectorAll("[data-visit]").forEach((el) => {
      el.textContent = Number(stats[el.dataset.visit]).toLocaleString("en-US");
    });
    $("visits").hidden = false;
    return true;
  } catch {
    return false;
  }
}

countVisit(false).then((ok) => {
  if (ok) setInterval(() => { if (!document.hidden) countVisit(true); }, 60000);
});
