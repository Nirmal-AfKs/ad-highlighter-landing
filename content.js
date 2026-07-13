function run() {
  // 1. Labeling System (Remains exactly as you had it)
  document.querySelectorAll("h3").forEach((title) => {
    const result = title.closest("div");
    if (!result || result.dataset.labeled) return;
    const link = result.querySelector("a");
    if (!link) return;
    const url = link.href.toLowerCase();
    const text = title.innerText.toLowerCase();
    let label = "📘 Article";
    let bg = "#3c4043"; 
    if (url.includes("youtube.com")) { label = "🎥 Video"; bg = "#1e3a8a"; }
    else if (url.includes("reddit.com") || url.includes("quora.com")) { label = "💬 Forum"; bg = "#7c2d12"; }
    else if (url.includes("amazon") || text.includes("buy")) { label = "🛍️ Shop"; bg = "#065f46"; }
    const tag = document.createElement("span");
    tag.textContent = label;
    tag.style.cssText = `font-size:10px; padding:2px 8px; margin-right:8px; border-radius:4px; background:${bg}; color:white; font-weight:bold; display:inline-block;`;
    title.prepend(tag);
    result.dataset.labeled = "true";
  });

  // 2. THE SURGICAL AD FINDER + GROWTH COUNTER
  const potentialLabels = document.querySelectorAll('span, div');
  
  potentialLabels.forEach(el => {
    const txt = el.innerText ? el.innerText.trim() : "";
    
    if ((txt === "Sponsored result" || txt === "Sponsored results" || txt === "Sponsored") && !el.closest('[data-ad-handled="true"]')) {
      
      const adSection = el.parentElement;

      if (adSection && adSection.tagName !== "BODY") {
        adSection.setAttribute('data-ad-handled', 'true');
        
        adSection.style.borderLeft = "6px solid #f97316"; 
        adSection.style.backgroundColor = "rgba(249, 115, 22, 0.1)"; 
        adSection.style.padding = "10px 20px";
        adSection.style.margin = "10px 0";
        adSection.style.borderRadius = "0 10px 10px 0";
        
        const warning = document.createElement("div");
        warning.innerHTML = "⚠️ <span style='letter-spacing:1px;'>PAID ADVERTISEMENT</span>";
        warning.style.cssText = "color:#f97316; font-weight:bold; font-size:11px; margin-bottom:5px;";
        el.prepend(warning);

        // --- NEW GROWTH FEATURE: TRACKING ADS ---
        // This saves the number of ads found to the user's browser memory
        chrome.storage.local.get(['count'], (result) => {
          let currentCount = result.count || 0;
          chrome.storage.local.set({count: currentCount + 1});
        });
      }
    }
  });
}

run();
const observer = new MutationObserver(run);
observer.observe(document.body, { childList: true, subtree: true });
