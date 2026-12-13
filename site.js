const byId = id => document.getElementById(id);
const languageButton = byId("lang");
const translations = [...document.querySelectorAll("[data-en]")].map(node => ({
  node, ja: node.innerHTML, en: node.dataset.en.replaceAll("|", "<br>")
}));
let english = new URLSearchParams(location.search).get("lang") === "en";
function render() {
  document.documentElement.lang = english ? "en" : "ja";
  for (const item of translations) item.node.innerHTML = english ? item.en : item.ja;
  languageButton.textContent = english ? "日本語" : "EN";
  languageButton.hidden = false;
  document.querySelectorAll(".policy").forEach(a => a.href = "app-timer/privacy/index.html" + (english ? "#en" : ""));
}
languageButton.onclick = () => { english = !english; render(); };
render();
