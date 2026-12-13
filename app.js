// Configuracao do usuario GitHub (atualizada automaticamente ao publicar!)
const GITHUB_USER = "VitorCordS";

const HW_INFO = {
  touch:  "320×240 · ST7789V / ILI9341 + Touch + SD",
  circle: "240×240 · GC9A01 IPS Redondo",
  mini:   "160×128 · ST7735 Clássico"
};

const PINOUTS = {
  touch: [
    ["SCK + T_CLK + SD_SCK",  "D5 (GPIO14)", "Clock SPI compartilhado (Display + Touch + SD)"],
    ["MOSI + T_DIN + SD_MOSI","D7 (GPIO13)", "Dados SPI MOSI compartilhado"],
    ["MISO + T_DO + SD_MISO", "D6 (GPIO12)", "Dados SPI MISO (leitura do Touch e SD)"],
    ["CS (Display)",          "D8 (GPIO15)", "Chip Select da tela ST7789V / ILI9341"],
    ["DC (Data/Command)",     "D2 (GPIO4)",  "Controle de dados/comandos"],
    ["RESET",                 "D1 (GPIO5)",  "Reset da tela"],
    ["T_CS (Touch)",          "D0 (GPIO16)", "Chip Select do XPT2046 (sem conflito de boot)"],
    ["SD_CS (Cartão SD)",     "D4 (GPIO2)",  "Chip Select SD (opcional, pull-up nativo!)"],
    ["VCC / LED / GND",       "3V3 ou VU / 3V3 / GND", "Use 5V (VU/VIN) se jumper J1 aberto, ou 3V3"]
  ],
  mini: [
    ["VCC",         "3V3",         "Alimentação principal 3.3V"],
    ["GND",         "GND",         "Terra comum"],
    ["SCK / SCL",   "D5 (GPIO14)", "Clock SPI"],
    ["SDA / MOSI",  "D7 (GPIO13)", "Dados SPI"],
    ["A0 / DC",     "D2 (GPIO4)",  "Data/Command"],
    ["RESET / RST", "D1 (GPIO5)",  "Reset do controlador ST7735"],
    ["CS",          "D8 (GPIO15)", "Chip Select"],
    ["LED",         "3V3",         "Backlight direto em 3V3 (não ligar em GPIO)"]
  ],
  circle: [
    ["VCC", "3V3",         "Alimentação 3.3V (módulo GC9A01)"],
    ["GND", "GND",         "Terra comum"],
    ["SCL", "D5 (GPIO14)", "Clock SPI"],
    ["SDA", "D7 (GPIO13)", "Dados SPI MOSI"],
    ["DC",  "D2 (GPIO4)",  "Data/Command"],
    ["CS",  "D8 (GPIO15)", "Chip Select"],
    ["RST", "D1 (GPIO5)",  "Reset do display redondo"]
  ]
};

const hwShell = document.getElementById("hwShell");
const stageRes = document.getElementById("stageRes");
const pinTableWrap = document.getElementById("pinTableWrap");
const simHm = document.getElementById("simHm");
const simSec = document.getElementById("simSec");
const simDay = document.getElementById("simDay");

document.querySelectorAll(".hw-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".hw-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const hw = btn.dataset.hw;
    hwShell.dataset.hw = hw;
    stageRes.textContent = HW_INFO[hw] || "";
    if (hw !== "touch" && hwShell.dataset.screen === "wifi") {
      activateScreen("music", "green");
    }
  });
});

function activateScreen(screen, accent) {
  hwShell.dataset.screen = screen;
  document.body.dataset.accent = accent || "cyan";
  document.querySelectorAll(".scr-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.screen === screen);
  });
  if (screen === "wifi" && hwShell.dataset.hw !== "touch") {
    document.querySelector('.hw-tab[data-hw="touch"]')?.click();
  }
}

document.querySelectorAll(".scr-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    activateScreen(pill.dataset.screen, pill.dataset.accent);
  });
});

function renderPinout(key) {
  const rows = PINOUTS[key] || [];
  let html = `<table class="pin-table"><thead><tr><th>Pino na Tela</th><th>NodeMCU V3</th><th>Função</th></tr></thead><tbody>`;
  for (const [pin, mcu, desc] of rows) {
    html += `<tr><td>${pin}</td><td>${mcu}</td><td>${desc}</td></tr>`;
  }
  html += `</tbody></table>`;
  pinTableWrap.innerHTML = html;
}

document.querySelectorAll(".pin-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".pin-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderPinout(tab.dataset.pin);
  });
});

function updateLiveClock() {
  const now = new Date();
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  if (simHm) simHm.textContent = `${hh}:${mm}`;
  if (simSec) simSec.textContent = `:${ss}`;
  if (simDay) simDay.textContent = `${days[now.getDay()]} ${dd}`;
}

if (GITHUB_USER && GITHUB_USER !== "YOUR_GITHUB_USER") {
  document.querySelectorAll(".repo-link").forEach((a) => {
    const repo = a.dataset.repo;
    if (repo) a.href = `https://github.com/${GITHUB_USER}/${repo}`;
  });
}

renderPinout("touch");
updateLiveClock();
setInterval(updateLiveClock, 1000);
