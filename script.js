const COMMANDS = [
  {
    name: "Movie / Silent Mode",
    category: "modes",
    desc: "Sets Power Saver/Quiet plan, Silent fan curve, 60Hz display refresh rate, and dims keyboard backlight.",
    phrases: [
      { lang: "EN", text: "movie mode" },
      { lang: "EN", text: "silent mode" },
      { lang: "BN", text: "movie mode on kor" },
      { lang: "BN", text: "fan ta komiye de" },
      { lang: "BN", text: "মুভি মোড অন কর" },
      { lang: "HI", text: "movie mode chalu kar" },
      { lang: "HI", text: "फैन कम कर" },
    ],
  },
  {
    name: "Game / Performance Mode",
    category: "modes",
    desc: "Sets High/Ultimate Performance plan, Turbo fan curve, maximum display Hz, and trims idle RAM.",
    phrases: [
      { lang: "EN", text: "game mode" },
      { lang: "EN", text: "performance mode" },
      { lang: "HI", text: "game mode chalu kar" },
      { lang: "HI", text: "fan tej kar" },
      { lang: "HI", text: "गेम मोड चालू कर" },
      { lang: "BN", text: "game mode on kor" },
      { lang: "BN", text: "fan bariye de" },
    ],
  },
  {
    name: "Balanced Mode",
    category: "modes",
    desc: "Restores Windows Balanced power scheme and auto fan profile.",
    phrases: [
      { lang: "EN", text: "balanced mode" },
      { lang: "EN", text: "normal mode" },
      { lang: "BN", text: "balanced mode on kor" },
      { lang: "BN", text: "normal mode kor" },
      { lang: "HI", text: "balanced mode chalu kar" },
    ],
  },
  {
    name: "Refresh Rate",
    category: "modes",
    desc: "Switches primary display refresh rate via Win32 ChangeDisplaySettings.",
    phrases: [
      { lang: "EN", text: "set refresh rate to 144hz" },
      { lang: "EN", text: "60hz" },
      { lang: "EN", text: "max refresh rate" },
    ],
  },
  {
    name: "Master Volume & Mute",
    category: "media",
    desc: "Controls Windows Core Audio endpoint volume and mute state via pycaw.",
    phrases: [
      { lang: "EN", text: "set volume to 40" },
      { lang: "EN", text: "volume up" },
      { lang: "EN", text: "volume down" },
      { lang: "EN", text: "mute / unmute" },
      { lang: "BN", text: "volume barao" },
      { lang: "HI", text: "awaz kam kar" },
      { lang: "HI", text: "आवाज़ कम कर" },
    ],
  },
  {
    name: "Screen Brightness",
    category: "media",
    desc: "Adjusts internal panel or DDC-CI monitor brightness percentage.",
    phrases: [
      { lang: "EN", text: "set brightness to 70" },
      { lang: "EN", text: "brightness up" },
      { lang: "EN", text: "dim screen" },
      { lang: "BN", text: "brightness komao" },
      { lang: "HI", text: "brightness kam kar" },
    ],
  },
  {
    name: "Media Playback",
    category: "media",
    desc: "Dispatches hardware media keys (Play/Pause, Next, Previous).",
    phrases: [
      { lang: "EN", text: "play / pause" },
      { lang: "EN", text: "next track" },
      { lang: "EN", text: "previous track" },
      { lang: "BN", text: "gaan chalao" },
      { lang: "HI", text: "agla gana" },
    ],
  },
  {
    name: "Audio Output Device",
    category: "media",
    desc: "Switches default Windows playback device between headphones and speakers.",
    phrases: [
      { lang: "EN", text: "switch to headphones" },
      { lang: "EN", text: "switch to speakers" },
      { lang: "BN", text: "headphone e de" },
      { lang: "HI", text: "speaker chala" },
    ],
  },
  {
    name: "Trim Idle RAM",
    category: "system",
    desc: "Calls Windows EmptyWorkingSet on non-critical user processes to free memory.",
    phrases: [
      { lang: "EN", text: "clear ram" },
      { lang: "EN", text: "free memory" },
      { lang: "BN", text: "ram clean kor" },
      { lang: "HI", text: "ram saaf kar" },
    ],
  },
  {
    name: "System Temperatures",
    category: "system",
    desc: "Reads CPU/RAM load, WMI thermal zones, and NVIDIA GPU temperature.",
    phrases: [
      { lang: "EN", text: "check temperature" },
      { lang: "EN", text: "system status" },
      { lang: "BN", text: "temp koto" },
      { lang: "HI", text: "temp bata" },
    ],
  },
  {
    name: "App Process Control",
    category: "system",
    desc: "Terminates heavy background processes or launches configured aliases.",
    phrases: [
      { lang: "EN", text: "kill background apps" },
      { lang: "EN", text: "close chrome" },
      { lang: "EN", text: "open notepad" },
      { lang: "BN", text: "background apps bondho kor" },
    ],
  },
  {
    name: "Workstation Power",
    category: "system",
    desc: "Locks workstation, enters sleep, or initiates a 5-second restart.",
    phrases: [
      { lang: "EN", text: "lock pc" },
      { lang: "EN", text: "sleep pc" },
      { lang: "EN", text: "restart pc" },
      { lang: "BN", text: "pc lock kor" },
    ],
  },
];

const tbody = document.getElementById("cmd-tbody");
const searchInput = document.getElementById("cmd-search");
const tabBtns = document.querySelectorAll(".tab-btn");
const toastEl = document.getElementById("toast");
let activeCategory = "all";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied: ${text}`);
  } catch {
    showToast(text);
  }
}

function renderTable() {
  const q = (searchInput.value || "").trim().toLowerCase();
  const rows = COMMANDS.filter((c) => {
    if (activeCategory !== "all" && c.category !== activeCategory) return false;
    if (!q) return true;
    const text = [c.name, c.desc, ...c.phrases.map((p) => `${p.lang} ${p.text}`)]
      .join(" ")
      .toLowerCase();
    return text.includes(q);
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" style="color:var(--text-muted);padding:18px 16px;">No commands matched "${escapeHtml(
      searchInput.value
    )}".</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(
      (cmd) => `
      <tr>
        <td>
          <div class="cmd-name">${escapeHtml(cmd.name)}</div>
          <span class="cmd-cat">${escapeHtml(cmd.category)}</span>
        </td>
        <td class="cmd-desc">${escapeHtml(cmd.desc)}</td>
        <td>
          <div class="phrase-group">
            ${cmd.phrases
              .map(
                (p) =>
                  `<button type="button" class="phrase-btn" data-copy="${escapeHtml(
                    p.text
                  )}"><span class="phrase-lang">${escapeHtml(p.lang)}</span>${escapeHtml(
                    p.text
                  )}</button>`
              )
              .join("")}
          </div>
        </td>
      </tr>
    `
    )
    .join("");

  tbody.querySelectorAll(".phrase-btn").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy || ""));
  });
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.cat || "all";
    tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
    renderTable();
  });
});

searchInput.addEventListener("input", renderTable);

document.querySelectorAll("[data-copy-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.copyTarget);
    if (el) copyText(el.textContent.trim());
  });
});

document.querySelectorAll("[data-copy-text]").forEach((btn) => {
  btn.addEventListener("click", () => {
    copyText(btn.dataset.copyText || "");
  });
});

document.querySelectorAll("[data-download-exe]").forEach((btn) => {
  btn.addEventListener("click", () => {
    showToast("Downloading PCVoiceAssistant.exe...");
  });
});

renderTable();
