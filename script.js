// ============================================================
// EDIT ME: contact placeholders used by the copy-to-clipboard
// and link buttons in the Contact section.
// ============================================================
const CONTACT = {
  email: "b.paramaguru9788@gmail.com",
  phone: "+91-9788520825",
  github: "https://github.com/paramaguru9788/newrep",
  linkedin: "https://www.linkedin.com/in/paramaguru2006/",
};

document.addEventListener("DOMContentLoaded", () => {
  wireContactLinks();
  wireCopyButtons();
  bootTerminal();
});

function wireContactLinks() {
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-placeholder");
    if (CONTACT[key]) el.setAttribute("href", CONTACT[key]);
  });
}

function wireCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const original = btn.querySelector("span").textContent;
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        btn.querySelector("span").textContent = "copied!";
      } catch (e) {
        btn.querySelector("span").textContent = value;
      }
      setTimeout(() => (btn.querySelector("span").textContent = original), 1600);
    });
  });
}

// ============================================================
// TERMINAL
// ============================================================
const terminalBody = document.getElementById("terminalBody");
const terminalInput = document.getElementById("terminalInput");

const BOOT_LINES = [
  { text: "Booting paramaguru-os 5.10.0-linux-admin ...", cls: "dim" },
  { text: "Loading modules: bash, python, ssh, cron, systemd ... [ OK ]", cls: "dim" },
  { text: "", cls: "" },
  { text: "Paramaguru B", cls: "amber" },
  { text: "B.Com (Computer Applications) · Linux Administrator (fresher)", cls: "teal" },
  { text: "Focus: Linux Administration · Bash Automation · Python · Networking", cls: "dim" },
  { text: "", cls: "" },
  { text: "Type 'help' to see available commands.", cls: "dim" },
];

const COMMANDS = {
  help() {
    return [
      "available commands:",
      "  whoami      short introduction",
      "  about       full background",
      "  skills      technical skill list",
      "  projects    featured projects",
      "  contact     how to reach me",
      "  banner      reprint the boot banner",
      "  clear       clear the terminal",
    ].join("\n");
  },
  whoami() {
    return "Paramaguru B — Linux Administrator (fresher), B.Com (Computer Applications) graduate.";
  },
  about() {
    scrollToId("about");
    return "Jumping to ~/about.md ...";
  },
  skills() {
    scrollToId("skills");
    return "Jumping to ~/skills ...";
  },
  projects() {
    scrollToId("projects");
    return "Jumping to ~/projects ...";
  },
  contact() {
    scrollToId("contact");
    return "Jumping to ~/contact.sh ...";
  },
  banner() {
    printBootLines();
    return null;
  },
  clear() {
    terminalBody.innerHTML = "";
    return null;
  },
  sudo() {
    return "Permission denied: nice try. This terminal doesn't have root. :)";
  },
  ls() {
    return "about.md  skills/  projects/  contact.sh";
  },
  date() {
    return new Date().toString();
  },
};

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 250);
}

function printLine(text, cls) {
  const p = document.createElement("p");
  p.className = "term-line" + (cls ? " " + cls : "");
  p.textContent = text;
  terminalBody.appendChild(p);
  terminalBody.scrollTop = terminalBody.scrollHeight;
  return p;
}

function printBootLines() {
  BOOT_LINES.forEach((line) => printLine(line.text, line.cls));
}

async function typeBootSequence() {
  for (const line of BOOT_LINES) {
    await sleep(90);
    printLine(line.text, line.cls);
  }
}

function sleep(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

async function bootTerminal() {
  await typeBootSequence();
  terminalInput.focus();
}

terminalInput.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const raw = terminalInput.value.trim();
  terminalInput.value = "";
  if (!raw) return;

  printLine(raw, "prompt-echo");

  const cmd = raw.toLowerCase().split(" ")[0];
  if (COMMANDS[cmd]) {
    const output = COMMANDS[cmd]();
    if (output) output.split("\n").forEach((l) => printLine(l, "dim"));
  } else {
    printLine(`command not found: ${cmd} (try 'help')`, "red");
  }
});

// Keep focus on the terminal input when the hero is clicked, for convenience.
document.getElementById("terminal").addEventListener("click", () => {
  terminalInput.focus();
});
