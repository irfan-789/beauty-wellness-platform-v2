// Generates DEMONSTRATION data (seeded, synthetic). Not real market data.
const fs = require("fs"), path = require("path");
let s = 42; const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
const pick = a => a[Math.floor(rnd() * a.length)];
const cats = { Skincare: 28, Haircare: 16, Makeup: 22, Fragrance: 40, Wellness: 30 };
const tiers = ["Mass", "Premium", "Luxury"], skins = ["Oily", "Dry", "Combination", "Sensitive", "Normal"];
const ages = ["18-24", "25-34", "35-44", "45+"], chans = ["Online", "Retail", "Salon/Spa"];
const rows = [];
for (let i = 1; i <= 400; i++) {
  const cat = pick(Object.keys(cats)), tier = pick(tiers), tm = { Mass: 1, Premium: 1.8, Luxury: 3 }[tier];
  const price = +(cats[cat] * tm * (0.7 + rnd() * 0.6)).toFixed(2);
  const rating = +Math.min(5, Math.max(2.5, 3.6 + rnd() * 1.2 + (tier === "Mass" ? 0 : 0.1))).toFixed(1);
  const reviews = Math.round(20 + rnd() * 900 / (1 + price / 60));
  const units = Math.round(reviews * (2 + rnd() * 3));
  const month = 1 + Math.floor(rnd() * 12);
  rows.push({ id: i, month: `2025-${String(month).padStart(2, "0")}`, category: cat, tier, price, rating: rnd() < 0.04 ? "" : rating,
    review_count: reviews, units_sold: rnd() < 0.02 ? "" : units, skin_type: cat === "Skincare" || cat === "Makeup" ? pick(skins) : "N/A", age_group: pick(ages), channel: pick(chans) });
}
for (let i = 0; i < 8; i++) rows.push({ ...rows[i * 7] }); // deliberate duplicates to demonstrate cleaning
const cols = Object.keys(rows[0]);
fs.writeFileSync(path.join(__dirname, "data", "demo_dataset.csv"), [cols.join(","), ...rows.map(r => cols.map(c => r[c]).join(","))].join("\n"));
console.log("Wrote", rows.length, "demo rows");
