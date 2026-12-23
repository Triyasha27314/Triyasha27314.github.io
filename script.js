"use strict";
const projects={
 credential:{title:"Credential Leak Monitor", category:"Cybersecurity · Educational simulation",description:"A simulated Security Operations Center dashboard for institutional credential exposure, using a synthetic local breach dataset.",image:"assets/credential-dashboard.png",alt:"Credential Leak Monitor security dashboard",repo:"credential-leak-monitor",features:["Individual and bulk credential lookups against fictional records.","Explainable risk scoring, severity classification and local alert management.","Scan history, dashboard visualization and SQLite persistence."],scope:"Academic team project; uses fictional records and does not access real dark-web services or verify real compromises."},
 cache:{title:"CacheShield",category:"Computer architecture · Educational simulator",description:"A portfolio simulation inspired by coursework on adaptive randomized cache mapping motivated by research into cache timing side channels.",image:"assets/cacheshield.png",alt:"CacheShield simulation comparison dashboard",repo:"cacheshield",features:["Compares modulo, fixed randomized and adaptive randomized mapping on identical synthetic workloads.","Configurable set-associative cache with LRU replacement.","Reports modeled hit rates, remap overhead and cache behavior."],scope:"A software model with synthetic traces and modeled costs, not a hardware cache, measured attack, or proof of attack protection."},
 barber:{title:"Sleeping Barber FIFO",category:"Operating systems · Concurrency",description:"A C and POSIX Threads prototype of the classic Sleeping Barber synchronization problem, with admitted customers served in FIFO queue order.",image:"assets/barber-architecture.jpg",alt:"Sleeping Barber system architecture",repo:"sleeping-barber-fifo",features:["Configurable barber and customer threads with a bounded FIFO queue.","Mutex-protected shared state and semaphore-based signalling.","Event logs and fairness/accounting checks."],scope:"Implemented synchronization prototype from a broader academic operating systems project; dynamic thread scheduling and load balancing are not implemented in this repository."},
 currency:{title:"Currency Converter",category:"Software development · Exchange-rate API",description:"Two academic implementations of a currency converter, progressing from C programming fundamentals to a Python desktop GUI.",image:"assets/currency-gui.png",alt:"Python currency converter application",repo:"currency-converter",features:["C terminal menu with fixed educational exchange rates.","Python app with an exchange-rate API, conversion history and visualization.","Explicit offline demo mode and CSV export in the portfolio version."],scope:"Educational conversion tools; rates are indicative or published reference data, not transaction prices."}
};
const filters=document.querySelectorAll(".filter");
const cards=document.querySelectorAll(".project-card");
filters.forEach(btn=>btn.addEventListener("click",()=>{
 const selected=btn.dataset.filter;let count=0;
 filters.forEach(f=>{const active=f===btn;f.classList.toggle("active",active);f.setAttribute("aria-pressed",String(active));});
 cards.forEach(card=>{const shown=selected==="all"||card.dataset.category.split(" ").includes(selected);card.hidden=!shown;if(shown)count++;});
 document.getElementById("filter-status").textContent="Showing "+count+" project"+(count===1?"":"s");
}));
const dialog=document.getElementById("project-dialog");
let opener;
document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{
 const project=projects[btn.dataset.project];if(!project)return;opener=btn;
 document.getElementById("dialog-category").textContent=project.category;
 document.getElementById("dialog-title").textContent=project.title;
 document.getElementById("dialog-description").textContent=project.description;
 const img=document.getElementById("dialog-image");img.src=project.image;img.alt=project.alt;
 const list=document.getElementById("dialog-features");list.replaceChildren(...project.features.map(f=>{const li=document.createElement("li");li.textContent=f;return li;}));
 document.getElementById("dialog-scope").textContent=project.scope;
 document.getElementById("dialog-github").href="https://github.com/Triyasha27314/"+project.repo;
 dialog.showModal();dialog.querySelector(".dialog-close").focus();
}));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener("close",()=>{if(opener)opener.focus();});
const menu=document.getElementById("menu-toggle"), nav=document.getElementById("navigation");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
menu.addEventListener("click",()=>{const opened=menu.getAttribute("aria-expanded")==="true";nav.classList.toggle("open",!opened);menu.setAttribute("aria-expanded",String(!opened));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
const motion=document.getElementById("motion-toggle"),art=document.getElementById("studio-art");
let paused=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function showMotion(){art.src=paused?"assets/studio-still.png":"assets/studio.gif";motion.textContent=paused?"Play animation":"Pause animation";motion.setAttribute("aria-pressed",String(paused));}
motion.addEventListener("click",()=>{paused=!paused;showMotion();});
if(paused)showMotion();
