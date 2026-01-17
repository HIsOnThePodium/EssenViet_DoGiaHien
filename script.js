// ===== EssenViet Demo: Weather-based cards (Hà Nội) =====

// Hanoi coordinates
const HANOI = { lat: 21.0278, lon: 105.8342, city: "Hà Nội" };

// Main
document.addEventListener("DOMContentLoaded", () => {
  initWeatherCards();
});

async function initWeatherCards() {
  const ps = document.querySelectorAll(".map_content_child p");
  if (ps.length < 3) {
    console.warn("Need at least 3 .map_content_child p elements.");
    return;
  }

  // Fallback (demo-safe)
  let tempC = 21;
  let code = 3; // cloudy-ish

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${HANOI.lat}&longitude=${HANOI.lon}` +
      `&current_weather=true&timezone=Asia%2FBangkok`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();

    const cw = data?.current_weather;
    if (cw?.temperature != null && cw?.weathercode != null) {
      tempC = Math.round(cw.temperature);
      code = cw.weathercode;
    }
  } catch (e) {
    // Keep fallback silently for demo reliability
  }

  const cards = buildCardTexts(HANOI.city, tempC, code);

  // Render (line breaks + word limit)
  ps[0].innerHTML = formatCard(cards[0], 50, 4);
  ps[1].innerHTML = formatCard(cards[1], 50, 4);
  ps[2].innerHTML = formatCard(cards[2], 50, 4);
}

// ===== Rules: condition first, then temperature =====

function codeToCondition(code) {
  // Open-Meteo weathercode groups (enough for demo)
  if (code === 0) return "clear";
  if ([1, 2, 3].includes(code)) return "cloud";
  if ([45, 48].includes(code)) return "fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if (code >= 95 && code <= 99) return "storm";
  return "cloud";
}

function conditionText(cond) {
  if (cond === "clear") return "trời nắng";
  if (cond === "rain") return "mưa/ẩm";
  if (cond === "fog") return "sương mù";
  if (cond === "storm") return "dông";
  return "nhiều mây";
}

function tempBand(tempC) {
  if (tempC >= 30) return "nóng";
  if (tempC < 20) return "lạnh";
  return "mát";
}

function decidePrimary(cond, tempC) {
  // Condition first
  let primary = "tea"; // tea | coffee
  if (cond === "clear") primary = "coffee";
  if (cond === "rain" || cond === "fog" || cond === "storm") primary = "tea";
  if (cond === "cloud") primary = "tea";

  // Then refine by temperature (only small override for demo)
  const band = tempBand(tempC);
  if (band === "nóng" && cond === "clear") primary = "coffee";
  return primary;
}

function buildCardTexts(city, tempC, code) {
  const cond = codeToCondition(code);
  const band = tempBand(tempC);
  const primary = decidePrimary(cond, tempC);

  // Card 1: Welcome + mood
  const c1 =
    `${city} hôm nay ${tempC}°C, ${conditionText(cond)}.` +
    ` Chào bạn! Đây là thời tiết lý tưởng để chọn hương vị hợp mood.` +
    ` Bắt đầu bằng trà và cà phê vùng miền.`;

  // Card 2: Tea (always show as a card for exploration + sales)
  // If primary is coffee, we still show tea as option #2.
  const c2 =
    `Best pick: Trà ${band === "lạnh" ? "nóng" : "ấm"}.` +
    ` Êm dịu, dễ thư giãn; hợp ngày ${band} ở ${city}.` +
    ` Gợi ý: Thái Nguyên, Hà Giang, Yên Bái, Sơn La, Lâm Đồng.`;

  // Card 3: Coffee (sales-oriented)
  const coffeeStyle = band === "nóng" ? "đá" : "nóng";
  const c3 =
    `Gợi ý thêm: Cà phê ${coffeeStyle}.` +
    ` Đậm hương, rõ vị; hợp buổi sáng cần tỉnh táo.` +
    ` Khám phá: Đắk Lắk, Gia Lai, Lâm Đồng, Kon Tum, Sơn La.`;

  // If primary is coffee, swap emphasis wording lightly (still within 50 words)
  if (primary === "coffee") {
    return [
      c1.replace(
        "Bắt đầu bằng trà và cà phê",
        "Hôm nay hợp cà phê hơn; vẫn có trà"
      ),
      c3.replace("Gợi ý thêm:", "Best pick:"),
      c2.replace("Best pick:", "Gợi ý thêm:"),
    ];
  }

  // Primary tea (default)
  return [c1, c2, c3];
}

// ===== Formatting helpers (<= 50 words, <= 4 lines) =====

function limitWords(text, maxWords) {
  const words = String(text).trim().split(/\s+/);
  if (words.length <= maxWords) return text.trim();
  return words.slice(0, maxWords).join(" ").trim() + "…";
}

function splitToLines(text, maxLines) {
  // Prefer sentence splits; keep natural breaks for demo
  const parts = String(text)
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  if (parts.length === 0) return [text];

  const lines = [];
  for (const p of parts) {
    if (lines.length >= maxLines) break;
    lines.push(p.trim());
  }
  return lines.length ? lines : [text];
}

function formatCard(text, maxWords, maxLines) {
  const limited = limitWords(text, maxWords);
  const lines = splitToLines(limited, maxLines);
  return lines.join("<br>");
}
