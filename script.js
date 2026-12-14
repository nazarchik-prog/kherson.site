const progress=document.getElementById("progress");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+"%";});
menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const modal=document.getElementById("modal"),modalText=document.getElementById("modalText");
document.querySelectorAll(".fact-card").forEach(card=>card.addEventListener("click",()=>{modalText.textContent=card.dataset.extra;modal.classList.add("open");modal.setAttribute("aria-hidden","false");}));
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
