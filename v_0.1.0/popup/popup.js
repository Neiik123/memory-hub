document.getElementById("openOptions").addEventListener("click",()=>chrome.runtime.openOptionsPage());
document.getElementById("openChat").addEventListener("click",()=>chrome.tabs.create({url:"https://character.ai/"}));
chrome.tabs.query({active:true,currentWindow:true},([tab])=>{
 const onCai=!!tab?.url&&/https:\/\/(.*\.)?character\.ai\//.test(tab.url);
 document.getElementById("statusTitle").textContent=onCai?"Character.AI tab detected":"Extension ready";
 document.getElementById("statusText").textContent=onCai?"The page observer should be active on this tab.":"Open a Character.AI chat to activate the page overlay.";
});