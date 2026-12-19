let s=!1;function d(){s||typeof window>"u"||(s=!0,window.addEventListener("beforeprint",()=>document.body.classList.add("printing")),window.addEventListener("afterprint",()=>document.body.classList.remove("printing")))}d();function p(t={}){d();const r=document.title;t.title&&(document.title=t.title),document.body.classList.add("printing");let n=null,e=null;if(t.isolateSelector){const o=document.querySelector(t.isolateSelector);o instanceof HTMLElement?(n=o,n.classList.add("pi-print-target"),e=document.createElement("style"),e.textContent=`@media print {
        body.printing *:not(.pi-print-target):not(.pi-print-target *):not(:has(.pi-print-target)) {
          display: none !important;
        }
      }`,document.head.appendChild(e)):console.warn(`printPage: isolateSelector "${t.isolateSelector}" matched no element — printing the full page.`)}let i=!1;const a=()=>{i||(i=!0,document.body.classList.remove("printing"),n&&n.classList.remove("pi-print-target"),e&&e.remove(),t.title&&(document.title=r),t.onAfterPrint&&t.onAfterPrint())};window.addEventListener("afterprint",a,{once:!0}),setTimeout(a,12e4),window.print()}function c(t,r={}){d();const n=r.marginMm??10,e=document.createElement("div");e.id="temp-print-root",e.innerHTML=t;const i=document.createElement("style"),a=r.marginMm===0?"":`
    @page {
      size: A4 portrait;
      margin: 0 !important;
    }`;i.textContent=`${a}
    @media print {
      body.printing > *:not(#temp-print-root):not(style):not(script) { display: none !important; }
      #temp-print-root {
        display: block !important;
        padding: ${n}mm !important;
        background: #ffffff !important;
      }
    }`,document.body.appendChild(i),document.body.appendChild(e);let o=!1;const l=()=>{o||(o=!0,e.remove(),i.remove())};window.addEventListener("afterprint",l,{once:!0}),setTimeout(l,12e4),p(r)}export{c as a,p};
