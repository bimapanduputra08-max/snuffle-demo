import{g as x,h as w}from"./tokens-D8Iywhca.js";const a=x(),M={instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"></circle></svg>',tiktok:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.1 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-3.9-1v6.3c0 3.6-2.6 5.8-5.7 5.8-3.2 0-5.4-2.4-5.4-5.4 0-3.4 2.9-5.8 6.4-5.3v3.2c-1.6-.4-3.2.6-3.2 2.2 0 1.3 1 2.3 2.3 2.3 1.4 0 2.4-.9 2.4-2.7V3h3.2z"></path></svg>',facebook:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"></path></svg>'},y='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>',E=window.location.pathname.replace(/\/$/,"")||"/";function C(t){return t.replace(/\/$/,"")||"/"}function I(){return a.nav.map(t=>{const e=C(t.href)===E;return`<a class="nav-link${e?" is-active":""}" href="${t.href}"${e?' aria-current="page"':""}>${t.label}</a>`}).join("")}const B="/snuffle-demo/",$=`<img class="brand-logo" src="${B}img/logo.svg" alt="${a.name} logo" width="64" height="64" />`;function H(){return`
<header class="header" role="banner">
  <div class="container header__inner">
    <a class="brand" href="/snuffle-demo/" aria-label="${a.name} home">${$}</a>
    <nav class="header__nav" aria-label="Main menu">${I()}</nav>
    <div class="header__actions">
      <a class="btn btn--primary btn--small header__book" href="${a.bookHref}">Book a groom</a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false">${y}</button>
    </div>
  </div>
</header>`}function O(t){const e=o=>o.map(r=>`<dt class="oh__day">${r.day}</dt><dd class="oh__time">${r.time}</dd>`).join("");return`
    <div class="oh__wrap">
      <div class="oh__xmas">
        <p class="oh__label">${t.xmas.label}</p>
        <dl class="oh">${e(t.xmas.rows)}</dl>
        <p class="oh__xmas-note">${t.xmas.note}</p>
      </div>
      <p class="oh__label">${t.cafe.label}</p>
      <dl class="oh">${e(t.cafe.rows)}</dl>
      <p class="oh__label oh__label--gap">${t.grooming.label} <span class="oh__note">${t.grooming.note}</span></p>
      <dl class="oh">${e(t.grooming.rows)}</dl>
    </div>`}function S(){const t=a.social.map(s=>`<a class="social-link" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${M[s.icon]||""}</a>`).join(""),e=a.footer.visitLinks.map(s=>`<a class="footer__link" href="${s.href}">${s.label}</a>`).join(""),o=a.footer.aboutLinks.map(s=>`<a class="footer__link" href="${s.href}">${s.label}</a>`).join(""),r=a.footer.legal.map(s=>{const c=s.href.startsWith("http");return`<a class="footer__small-link" href="${s.href}"${c?' target="_blank" rel="noopener"':""}>${s.label}</a>`}).join("");return`
<footer class="footer" role="contentinfo">
  <div class="footer__inner">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="brand" href="/snuffle-demo/" aria-label="${a.name} home">${$}</a>
        <p class="footer__name">${a.name}</p>
        <p class="footer__text">${a.footer.description}</p>
        <address class="footer__address">${a.contact.addressLine1}<br>${a.contact.addressLine2}</address>
        <div class="footer__contact">
          <a class="footer__link" href="${a.contact.phoneHref}">${a.contact.phone}</a>
          <a class="footer__link" href="${a.contact.emailHref}">${a.contact.email}</a>
        </div>
        <div class="footer__social">${t}</div>
      </div>
      <nav class="footer__col" aria-label="Visit Snuffle">
        <p class="footer__heading">${a.footer.visitTitle}</p>
        ${e}
      </nav>
      <nav class="footer__col" aria-label="About Snuffle">
        <p class="footer__heading">${a.footer.aboutTitle}</p>
        ${o}
      </nav>
      <div class="footer__col">
        <p class="footer__heading">Opening hours</p>
        ${O(a.openingHours)}
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__small">© 2026 ${a.name}. ${a.footer.copyright}</p>
      <div class="footer__legal">${r}</div>
    </div>
  </div>
</footer>`}const u=document.getElementById("site-header"),f=document.getElementById("site-footer");u&&(u.outerHTML=H());f&&(f.outerHTML=S());document.addEventListener("click",t=>{const e=t.target.closest(".burger");if(!e)return;const r=e.closest(".header").classList.toggle("nav-open");e.setAttribute("aria-expanded",String(r)),e.setAttribute("aria-label",r?"Close menu":"Open menu")});const i=document.getElementById("santa-popup");if(i){const t=()=>i.classList.add("is-open"),e=()=>i.classList.remove("is-open");window.setTimeout(t,3e3),i.addEventListener("click",o=>{o.target.closest("[data-popup-close]")&&e()}),document.addEventListener("keydown",o=>{o.key==="Escape"&&i.classList.contains("is-open")&&e()})}document.addEventListener("click",t=>{const e=t.target.closest(".faq__q");if(!e)return;const r=e.closest(".faq__item").classList.toggle("is-open");e.setAttribute("aria-expanded",String(r))});const b=document.createElement("div");b.innerHTML=`
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
  <button class="lightbox__close" type="button" aria-label="Close" data-lightbox-close>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12L20 6.91Z"></path></svg>
  </button>
  <img class="lightbox__img" id="lightbox-img" alt="" />
</div>`;document.body.appendChild(b.firstElementChild);const p=document.getElementById("lightbox"),h=document.getElementById("lightbox-img");function L(){p&&p.classList.remove("is-open")}document.addEventListener("click",t=>{const e=t.target.closest(".gallery__item");if(e&&h){h.src=e.dataset.full||e.currentSrc||e.src,h.alt=e.alt||"",p.classList.add("is-open");return}t.target.closest("[data-lightbox-close]")&&L()});document.addEventListener("keydown",t=>{t.key==="Escape"&&L()});const g=document.getElementById("contact-form");if(g){const t=[{id:"contact-name",errorId:"contact-name-error",test:e=>e.trim().length>0},{id:"contact-email",errorId:"contact-email-error",test:e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())},{id:"contact-message",errorId:"contact-message-error",test:e=>e.trim().length>0}];g.addEventListener("submit",e=>{e.preventDefault();let o=!0;t.forEach(({id:r,errorId:s,test:c})=>{const m=document.getElementById(r),k=document.getElementById(s),d=c(m.value);m.classList.toggle("is-invalid",!d),k.hidden=d,d||(o=!1)}),document.getElementById("contact-success").hidden=!o})}const n=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),l='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',v={bowl:`${l}<path d="M4 9h16l-1 3H5L4 9zM5 12v8M19 12v8M8 20h8"></path></svg>`,bowl2:`${l}<path d="M3 5h18l-2 8H5L3 5zM5 13v6M19 13v6M8 19h8"></path></svg>`,star:`${l}<path d="M12 2l3 6 6.5.5-5 4.5 1.5 6.5L12 16l-6 3.5L7.5 13l-5-4.5L9 8l3-6z"></path></svg>`,paw:`${l}<path d="M12 21a9 9 0 119-9c0 1.5-1 2-2 2h-1a2 2 0 00-2 2v1a4 4 0 01-4 4z"></path></svg>`,coffee:`${l}<path d="M17 8h1a3 3 0 010 6h-1M3 8h14v9a3 3 0 01-3 3H6a3 3 0 01-3-3V8zM6 2v2M10 2v2M14 2v2"></path></svg>`,food:`${l}<path d="M4 3h16a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zM2 13h20v7a1 1 0 01-1 1H3a1 1 0 01-1-1v-7z"></path></svg>`,wine:`${l}<path d="M6 3h12l-1 6a3 3 0 01-3 3H8a3 3 0 01-3-3L6 3zM5 3H2M4 21h16M8 21v-9M16 21v-9"></path></svg>`};function _(t,e){return e.split(".").reduce((o,r)=>o==null?o:o[r],t)}function z(t){return(t||[]).map(e=>{const o=e.link?`<a class="price-row__amount price-row__amount--link" href="${n(e.link)}">${n(e.price)}</a>`:`<p class="price-row__amount">${n(e.price)}</p>`;return`<div class="price-row"><div><p class="price-row__name">${n(e.name)}</p><p class="price-row__desc">${n(e.desc)}</p></div>${o}</div>`}).join("")}function j(t){return(t||[]).map(e=>`
    <article class="menu-card">
      <span class="menu-card__icon">${v[e.icon]||v.paw}</span>
      <h3 class="menu-card__title">${n(e.name)}</h3>
      ${e.desc?`<p class="menu-card__text">${n(e.desc)}</p>`:""}
      ${e.price?`<p class="menu-card__price">${n(e.price)}</p>`:""}
    </article>`).join("")}function A(){document.querySelectorAll("[data-cms-text]").forEach(t=>{const e=_(a,t.dataset.cmsText);e!=null&&(t.textContent=e)}),document.querySelectorAll("[data-cms-list]").forEach(t=>{const e=_(a,t.dataset.cmsList);if(!e)return;const o=t.dataset.cmsList;t.innerHTML=o==="grooming.full"||o==="grooming.extras"?z(e):j(e)})}w()&&A();
