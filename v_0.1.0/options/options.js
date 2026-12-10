const DEFAULTS = { chatInterface: "main", messageMemoryEnabled: false, activityLog: [] };
const $ = (s) => document.querySelector(s);
async function load() {
  const data = await chrome.storage.local.get(DEFAULTS);
  document.querySelectorAll("[data-interface]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.interface === data.chatInterface));
  });
  $("#messageMemory").checked = Boolean(data.messageMemoryEnabled);
  const recent = (data.activityLog || []).slice(-8).reverse();
  $("#diagnosticStatus").textContent = recent.length
    ? recent.map((e) => "[" + e.time + "] " + e.code + " — " + e.message).join("\n")
    : "No recorded events. The content adapter reports its live status on a Character.AI chat page.";
}
async function log(code, message) {
  const data = await chrome.storage.local.get({activityLog:[]});
  const entries = [...data.activityLog, {time:new Date().toLocaleString(),code,message}].slice(-100);
  await chrome.storage.local.set({activityLog:entries});
}
document.querySelectorAll("[data-interface]").forEach((button) => button.addEventListener("click", async () => {
  const chatInterface = button.dataset.interface;
  await chrome.storage.local.set({chatInterface});
  await log("SETTINGS_INTERFACE_CHANGED", "Interface set to " + (chatInterface === "custom" ? "Custom Interface" : "Main Character AI Interface"));
  await load();
}));
$("#messageMemory").addEventListener("change", async (event) => {
  await chrome.storage.local.set({messageMemoryEnabled:event.target.checked});
  await log("SETTINGS_MESSAGE_MEMORY_CHANGED", "Message Memory communication " + (event.target.checked ? "enabled" : "disabled"));
  await load();
});
$("#clearLog").addEventListener("click", async () => { await chrome.storage.local.set({activityLog:[]}); await load(); });
load().catch((error) => { $("#diagnosticStatus").textContent = "MH-OPT-001 — Settings could not be loaded: " + error.message; });
