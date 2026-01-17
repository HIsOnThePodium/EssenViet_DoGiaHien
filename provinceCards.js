// provinceCards.js (SCRIPT THƯỜNG)

function pickUnique(arr, k) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, k);
}

function setCard(cardEl, imgSrc, text, alt) {
  const img = cardEl.querySelector("img");
  const p = cardEl.querySelector("p");

  if (img) {
    img.src = imgSrc || "";
    img.alt = alt || "";
    img.style.display = imgSrc ? "block" : "none";
  }
  if (p) p.textContent = text || "";
}

// 👇 QUAN TRỌNG: gắn vào window để gọi được từ HTML
window.renderProvinceProductCards = function (provinceId, provinceName = "") {
  const cards = document.querySelectorAll(".map_content_child");
  if (cards.length < 3) return;

  const type = window.PROVINCE_PRIMARY?.[provinceId];
  const parts = type ? window.PRODUCT_PARTS?.[type]?.[provinceId] : null;

  const isMissing = !type || !parts || parts.length < 3;
  const finalType = isMissing ? "demo" : type;
  const finalParts = isMissing ? window.DEMO_PARTS : parts;

  const pool = window.PRODUCT_IMAGES?.[finalType] || [];
  const imgs = pool.length ? pickUnique(pool, 3) : ["", "", ""];

  const altBase = isMissing
    ? "EssenViet demo"
    : `${provinceName || provinceId} - ${finalType}`;

  setCard(cards[0], imgs[0], finalParts[0], altBase);
  setCard(cards[1], imgs[1], finalParts[1], altBase);
  setCard(cards[2], imgs[2], finalParts[2], altBase);
};
