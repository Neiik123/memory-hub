(() => {
  if (window.__memoryHubLoaded) return;
  window.__memoryHubLoaded = true;

  const ROOT_ID = "memory-hub-root";
  const DEFAULTS = { chatInterface: "main", messageMemoryEnabled: false, activityLog: [] };
  const state = { observer: null, seen: new WeakSet(), adapter: "unknown", count: 0 };

  function record(code, message) {
    chrome.storage.local.get({activityLog:[]}).then(({activityLog}) => {
      const entries = [...activityLog, {time:new Date().toLocaleTimeString(),code,message}].slice(-100);
      return chrome.storage.local.set({activityLog:entries});
    }).catch(() => {});
    console.info("[Memory Hub]", code, message);
  }

  function buildOverlay() {
    if (document.getElementById(ROOT_ID)) return;
    const host = document.createElement("div");
    host.id = ROOT_ID;
    host.style.cssText = "all:initial;position:fixed;inset:auto 18px 18px auto;z-index:2147483647;";
    const shadow = host.attachShadow({mode:"open"});
    shadow.innerHTML = `
      <style>
        :host{all:initial}*{box-sizing:border-box;font-family:Inter,system-ui,sans-serif}
        .launcher{border:1px solid #6d5a91;background:#211c2c;color:#fff;border-radius:999px;padding:11px 16px;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 5px 24px #0008}
        .panel{display:none;width:310px;margin-bottom:10px;padding:16px;border:1px solid #4b4358;border-radius:15px;background:#17151d;color:#eee;box-shadow:0 12px 45px #000b}
        .panel.open{display:block}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
        h3{margin:0;font-size:15px}.muted{color:#aaa3b6;font-size:12px;line-height:1.5}
        .item{padding:9px 0;border-top:1px solid #302b38;font-size:12px}.good{color:#9fe0b0}.warn{color:#ffd18b}
        button.small{background:#30283b;color:#fff;border:1px solid #625477;border-radius:8px;padding:6px 9px;cursor:pointer}
      </style>
      <section class="panel" id="panel">
        <div class="top"><h3>Memory Hub</h3><button class="small" id="close">Close</button></div>
        <div class="muted">Foundation build · v0.1.0</div>
        <div class="item">Interface: <b id="mode">checking…</b></div>
        <div class="item">Message observer: <b id="observer">starting…</b></div>
        <div class="item">Detected message nodes: <b id="count">0</b></div>
        <div class="item warn" id="compat">CAI Tools Custom Chat adapter: not yet verified against its live interface.</div>
        <p class="muted">This release observes the page only. It does not modify messages, pins, or native memory.</p>
      </section>
      <button class="launcher" id="toggle">Memory Hub</button>`;
    document.documentElement.appendChild(host);
    const q = (s) => shadow.querySelector(s);
    q("#toggle").addEventListener("click", () => q("#panel").classList.toggle("open"));
    q("#close").addEventListener("click", () => q("#panel").classList.remove("open"));
    state.ui = {q};
    refreshStatus();
  }

  function messageCandidates() {
    const selectors = [
      '[data-message-author-role]',
      '[data-testid*="message" i]',
      '[class*="message-bubble" i]',
      '[class*="msg-row" i]',
      '[data-message-id]',
      'main [class*="message" i]'
    ];
    const found = new Set();
    for (const selector of selectors) {
      try { document.querySelectorAll(selector).forEach((el) => {
        if (el.closest("#" + ROOT_ID)) return;
        const text = (el.innerText || "").trim();
        if (text.length > 0 && text.length < 20000 && el.children.length < 8) found.add(el);
      }); } catch (_) {}
    }
    return [...found];
  }

  function detectAdapter() {
    const customHints = [
      '[class*="custom-chat" i]', '[class*="customized-chat" i]',
      '[data-cai-tools]', '[class*="cbm-message" i]',
      '[class*="chatbotmanager" i]'
    ];
    const custom = customHints.some((s) => document.querySelector(s));
    const standard = Boolean(document.querySelector('[data-message-author-role],main [class*="message" i]'));
    return custom ? "custom-candidate" : standard ? "main" : "unknown";
  }

  function refreshStatus() {
    const mode = state.settings?.chatInterface || "main";
    const adapter = detectAdapter();
    state.adapter = adapter;
    const ui = state.ui?.q;
    if (!ui) return;
    ui("#mode").textContent = mode === "custom" ? "Custom Interface selected" : "Main Character AI Interface selected";
    ui("#observer").textContent = state.observer ? "active" : "waiting";
    ui("#observer").className = state.observer ? "good" : "warn";
    ui("#count").textContent = String(state.count);
    ui("#compat").textContent = adapter === "custom-candidate"
      ? "CAI Tools-like custom chat markers detected. Exact message extraction is not yet validated."
      : mode === "custom"
        ? "Custom Interface selected, but no verified CAI Tools message surface was detected."
        : "Standard interface observer active. Custom Chat adapter is idle.";
  }

  function scan() {
    const nodes = messageCandidates();
    let added = 0;
    for (const node of nodes) {
      if (state.seen.has(node)) continue;
      state.seen.add(node);
      added++;
    }
    if (added) {
      state.count += added;
      refreshStatus();
    }
  }

  async function init() {
    state.settings = await chrome.storage.local.get(DEFAULTS);
    buildOverlay();
    scan();
    state.observer = new MutationObserver(() => scan());
    state.observer.observe(document.documentElement, {subtree:true,childList:true,attributes:true,attributeFilter:["class","data-message-id","data-testid"]});
    refreshStatus();
    record("CONTENT_READY", "Memory Hub overlay and page observer initialized.");
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes.chatInterface) {
        state.settings.chatInterface = changes.chatInterface.newValue;
        refreshStatus();
      }
    });
  }

  init().catch((error) => record("MH-CONTENT-001", "Initialization failed: " + error.message));
})();
