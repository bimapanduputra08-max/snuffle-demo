import{l as f,h as S,s as v,r as x}from"./tokens-0L2b6AcW.js";const b=document.getElementById("admin-root");let t=f(),u="business",$=S()?"Editing content saved in this browser.":"Editing default content. Changes are saved to this browser only.";function p(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function g(e,a){return a.split(".").reduce((s,n)=>s==null?s:s[n],e)}function q(e,a,s){const n=a.split(".");let r=e;for(let o=0;o<n.length-1;o++)r=r[n[o]];r[n[n.length-1]]=s}function i(e,a,s,n={}){const r=n.required?' <em class="adm-req">*</em>':"";return`<label class="adm-field"><span class="adm-label">${e}${r}</span>
    <input class="adm-input" data-field="${a}" type="${n.type||"text"}" value="${p(s)}" /></label>`}function _(e,a,s,n={}){const r=n.required?' <em class="adm-req">*</em>':"";return`<label class="adm-field"><span class="adm-label">${e}${r}</span>
    <textarea class="adm-input" data-field="${a}" rows="${n.rows||3}">${p(s)}</textarea></label>`}function l(e,a,s,n){const r=(s||[]).map((o,d)=>`
    <div class="adm-card-row">
      <div class="adm-card-row__fields">
        ${n.map(h=>`<label class="adm-mini-field"><span>${h.label}</span>
              <input class="adm-input" data-list="${a}" data-index="${d}" data-prop="${h.prop}" value="${p(o[h.prop]??"")}" /></label>`).join("")}
      </div>
      <button class="adm-remove" type="button" data-remove="${a}" data-index="${d}" aria-label="Remove row" title="Remove row">&times;</button>
    </div>`).join("");return`
    <div class="adm-list">
      <h3 class="adm-group__title">${e}</h3>
      ${r||'<p class="adm-empty">No rows yet — add one below.</p>'}
      <button class="adm-btn adm-btn--add" type="button" data-add="${a}">+ Add row</button>
    </div>`}function C(e){switch(e){case"grooming.full":case"grooming.extras":return{name:"",desc:"",price:""};case"shopProducts":return{name:"",category:"",price:"",desc:""};case"cafeMenu":return{name:"",price:"",desc:""};default:return{day:"",time:""}}}function H(){return`
    <h2 class="adm-panel__title">Business details</h2>
    <p class="adm-panel__hint">These appear in the header and footer of every page.</p>
    <div class="adm-form">
      ${i("Business name","name",t.name,{required:!0})}
      ${i("Tagline","tagline",t.tagline)}
      ${_("Short description","description",t.description)}
      ${i("Address line 1","contact.addressLine1",t.contact.addressLine1,{required:!0})}
      ${i("Address line 2","contact.addressLine2",t.contact.addressLine2)}
      ${i("Phone","contact.phone",t.contact.phone,{required:!0})}
      ${i("Email","contact.email",t.contact.email,{required:!0,type:"email"})}
    </div>`}function E(){const e=t.openingHours;return`
    <h2 class="adm-panel__title">Opening hours</h2>
    <p class="adm-panel__hint">Shown in the footer. Leave a time blank or write “Closed”.</p>
    <div class="adm-form">
      <div class="adm-group">
        <h3 class="adm-group__title">Christmas &amp; New Year</h3>
        ${i("Group label","openingHours.xmas.label",e.xmas.label)}
        ${i("Closing note","openingHours.xmas.note",e.xmas.note)}
        ${l("Days","openingHours.xmas.rows",e.xmas.rows,[{prop:"day",label:"Day"},{prop:"time",label:"Time"}])}
      </div>
      <div class="adm-group">
        <h3 class="adm-group__title">Café, bar &amp; shop</h3>
        ${i("Group label","openingHours.cafe.label",e.cafe.label)}
        ${l("Days","openingHours.cafe.rows",e.cafe.rows,[{prop:"day",label:"Day"},{prop:"time",label:"Time"}])}
      </div>
      <div class="adm-group">
        <h3 class="adm-group__title">Grooming salon</h3>
        ${i("Group label","openingHours.grooming.label",e.grooming.label)}
        ${i("Note (e.g. “by appointment”)","openingHours.grooming.note",e.grooming.note)}
        ${l("Days","openingHours.grooming.rows",e.grooming.rows,[{prop:"day",label:"Day"},{prop:"time",label:"Time"}])}
      </div>
    </div>`}function P(){return`
    <h2 class="adm-panel__title">Grooming prices</h2>
    <p class="adm-panel__hint">Shown on the dog grooming page.</p>
    <div class="adm-form">
      ${l("Full grooms","grooming.full",t.grooming.full,[{prop:"name",label:"Name"},{prop:"desc",label:"Description"},{prop:"price",label:"Price"}])}
      ${l("Extras &amp; quick visits","grooming.extras",t.grooming.extras,[{prop:"name",label:"Name"},{prop:"desc",label:"Description"},{prop:"price",label:"Price"}])}
    </div>`}function L(){return`
    <h2 class="adm-panel__title">Shop products</h2>
    <p class="adm-panel__hint">Shown on the pet shop page.</p>
    <div class="adm-form">
      ${l("Products","shopProducts",t.shopProducts,[{prop:"name",label:"Name"},{prop:"category",label:"Category"},{prop:"price",label:"Price"},{prop:"desc",label:"Description"}])}
    </div>`}function T(){return`
    <h2 class="adm-panel__title">Café menu</h2>
    <p class="adm-panel__hint">Shown on the café &amp; garden page.</p>
    <div class="adm-form">
      ${l("Menu items","cafeMenu",t.cafeMenu,[{prop:"name",label:"Name"},{prop:"price",label:"Price"},{prop:"desc",label:"Description"}])}
    </div>`}function k(){return`
    <h2 class="adm-panel__title">Homepage</h2>
    <p class="adm-panel__hint">The opening headline and intro text on the homepage.</p>
    <div class="adm-form">
      ${i("Hero heading","home.heroTitle",t.home.heroTitle,{required:!0})}
      ${_("Hero subtext","home.heroLead",t.home.heroLead,{rows:4})}
    </div>`}function B(e){switch(e){case"business":return H();case"hours":return E();case"grooming":return P();case"shop":return L();case"cafe":return T();case"homepage":return k();default:return""}}const D=[{id:"business",label:"Business"},{id:"hours",label:"Opening hours"},{id:"grooming",label:"Grooming prices"},{id:"shop",label:"Shop products"},{id:"cafe",label:"Café menu"},{id:"homepage",label:"Homepage"}];function m(){const e=D.map(a=>`<button class="adm-tab${a.id===u?" is-active":""}" type="button" data-tab="${a.id}" role="tab" aria-selected="${a.id===u}">${a.label}</button>`).join("");b.innerHTML=`
    <header class="adm-top">
      <div class="adm-top__inner">
        <div class="adm-brand">
          <p class="adm-brand__title">Snuffle <span class="adm-brand__dot">·</span> Demo CMS</p>
          <p class="adm-brand__note">Demo CMS — data is only stored in this browser, not a database.</p>
        </div>
        <div class="adm-top__actions">
          <a class="adm-btn adm-btn--ghost" href="/snuffle-demo/" target="_blank" rel="noopener">View site</a>
          <button class="adm-btn adm-btn--ghost" type="button" data-action="preview">Preview</button>
          <button class="adm-btn adm-btn--ghost" type="button" data-action="reset">Reset to default</button>
          <button class="adm-btn adm-btn--primary" type="button" data-action="save">Save changes</button>
        </div>
      </div>
    </header>

    <div class="adm-body">
      <nav class="adm-tabs" role="tablist" aria-label="CMS sections">${e}</nav>
      <main class="adm-panel">
        <div class="adm-errors" id="adm-errors" hidden></div>
        <p class="adm-status" id="adm-status">${p($)}</p>
        ${B(u)}
      </main>
    </div>`}function w(e){const a=document.getElementById("adm-errors");a.innerHTML=e.map(s=>`<p>${p(s)}</p>`).join(""),a.hidden=!1}function c(e){$=e;const a=document.getElementById("adm-status");a&&(a.textContent=e)}const M=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function y(){const e=[];String(t.name).trim()||e.push("Business name is required."),String(t.contact.addressLine1).trim()||e.push("Address line 1 is required."),String(t.contact.phone).trim()||e.push("Phone number is required."),String(t.contact.email).trim()?M.test(String(t.contact.email).trim())||e.push("Email address is not valid."):e.push("Email address is required."),t.home&&!String(t.home.heroTitle).trim()&&e.push("Homepage hero heading is required.");const a=(s,n)=>{(s||[]).forEach((r,o)=>{String(r.name??"").trim()||e.push(`${n}: row ${o+1} needs a name.`);const d=String(r.price??"").trim();d&&!/\d/.test(d)&&!/call|free|ask|request/i.test(d)&&e.push(`${n}: “${d}” isn’t a price (row ${o+1}).`)})};return a(t.grooming.full,"Grooming — full grooms"),a(t.grooming.extras,"Grooming — extras"),a(t.shopProducts,"Shop products"),a(t.cafeMenu,"Café menu"),e}function A(){const e=y();if(e.length){w(e);return}document.getElementById("adm-errors").hidden=!0,v(t),c("✓ Saved to this browser.")}function G(){x(),t=f(),c("✓ Reset to default content."),m()}function N(){const e=y();if(e.length){w(e);return}v(t),c("✓ Saved to this browser."),window.open("/","_blank","noopener")}b.addEventListener("input",e=>{const a=e.target.closest("[data-field], [data-list]");if(a){if(a.dataset.field)q(t,a.dataset.field,a.value);else if(a.dataset.list&&a.dataset.index!=null&&a.dataset.prop){const s=g(t,a.dataset.list);s&&s[a.dataset.index]&&(s[a.dataset.index][a.dataset.prop]=a.value)}document.getElementById("adm-errors").hidden=!0,c("Unsaved changes — click “Save changes” to store them in this browser.")}});b.addEventListener("click",e=>{const a=e.target.closest("[data-tab]");if(a){u=a.dataset.tab,m();return}const s=e.target.closest("[data-add]");if(s){const o=g(t,s.dataset.add);Array.isArray(o)&&(o.push(C(s.dataset.add)),c("Unsaved changes — click “Save changes” to store them in this browser."),m());return}const n=e.target.closest("[data-remove]");if(n){const o=g(t,n.dataset.remove);o&&(o.splice(Number(n.dataset.index),1),c("Unsaved changes — click “Save changes” to store them in this browser."),m());return}const r=e.target.closest("[data-action]");r&&(r.dataset.action==="save"?A():r.dataset.action==="reset"?G():r.dataset.action==="preview"&&N())});m();
