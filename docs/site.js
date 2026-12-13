const byId = id => document.getElementById(id);
const languageButton = byId("lang");
const translations = [...document.querySelectorAll("[data-en]")].map(node => ({
  node, ja: node.innerHTML, en: node.dataset.en.replaceAll("|", "<br>")
}));
let english = new URLSearchParams(location.search).get("lang") === "en";
function calculate() {
  const minutes = Number(byId("mins").value);
  const free = byId("exclude").checked;
  const counted = 20 + (free ? 0 : minutes);
  const unit = english ? " min" : " 分";
  byId("time").value = minutes + unit;
  byId("total").textContent = (20 + minutes) + unit;
  byId("charged").textContent = counted + unit;
  byId("left").textContent = Math.max(0,30-counted) + unit;
  const note = free ? ["お昼休みの利用はカウントされません。","Lunch use is excluded."]
    : counted >= 30 ? ["上限に達したため、午後の残りは0分です。","Limit reached. No time remains this afternoon."]
    : ["お昼休みの利用もカウントされます。","Lunch use counts toward the limit."];
  byId("reason").textContent = note[Number(english)];
}
function render() {
  document.documentElement.lang = english ? "en" : "ja";
  for (const item of translations) item.node.innerHTML = english ? item.en : item.ja;
  languageButton.textContent = english ? "日本語" : "EN";
  languageButton.hidden = false;
  document.querySelectorAll(".policy").forEach(a => a.href = "app-timer/privacy/index.html" + (english ? "#en" : ""));
  calculate();
}
languageButton.onclick = () => { english = !english; render(); };
byId("mins").oninput = calculate;
byId("exclude").onchange = calculate;
render();
