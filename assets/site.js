(function(){var b=document.getElementById("navbtn"),h=document.getElementById("top");if(!b||!h)return;
function set(o){h.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close menu":"Open menu")}
b.addEventListener("click",function(){set(!h.classList.contains("open"))});
document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
window.addEventListener("resize",function(){if(window.innerWidth>900)set(false)});
})();
