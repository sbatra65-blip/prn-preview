/* LabelDesk website appearance switch. Same choice as the designer (localStorage "ld-theme": auto | light | dark). */
(function(){var d=document.documentElement,m=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)");
function get(){try{return localStorage.getItem("ld-theme")||"auto"}catch(e){return"auto"}}
function now(){var t=get();return t==="auto"?(m&&m.matches?"dark":"light"):t}
function apply(){d.setAttribute("data-theme",now());paint()}
var SUN='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var MOON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
var btn=null;
function paint(){if(!btn)return;var dk=d.getAttribute("data-theme")==="dark";btn.innerHTML=dk?SUN:MOON;var l=dk?"Switch to light mode":"Switch to dark mode";btn.setAttribute("aria-label",l);btn.title=l;btn.setAttribute("aria-pressed",dk?"true":"false")}
function set(t){try{localStorage.setItem("ld-theme",t)}catch(e){}apply()}
apply();if(m&&m.addEventListener)m.addEventListener("change",function(){if(get()==="auto")apply()});
function mount(){if(btn)return;btn=document.createElement("button");btn.type="button";btn.className="ld-themebtn";
 btn.onclick=function(){set(d.getAttribute("data-theme")==="dark"?"light":"dark")};
 var nav=document.querySelector("header nav")||document.querySelector("header .wrap")||document.querySelector("header");
 if(nav)nav.appendChild(btn);else{btn.className+=" float";document.body.appendChild(btn)}paint()}
function current(){var norm=function(p){return(p||"/").replace(/index\.html$/,"").replace(/\.html$/,"").replace(/\/$/,"")||"/"};var here=norm(location.pathname);
 document.querySelectorAll("header nav a[href], header a.navlink[href]").forEach(function(a){if(a.classList.contains("btn")||a.classList.contains("brand"))return;var u;try{u=new URL(a.getAttribute("href"),location.href)}catch(e){return}
  if(u.origin===location.origin&&!u.hash&&norm(u.pathname)===here&&here!=="/")a.setAttribute("aria-current","page");});}
function boot(){mount();current()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.ldTheme={get:get,set:set,now:now};})();

/* Beta tag on every page */
(function(){if(document.querySelector("script[src=\"/beta.js\"]"))return;var s=document.createElement("script");s.src="/beta.js";s.defer=true;document.head.appendChild(s);})();
