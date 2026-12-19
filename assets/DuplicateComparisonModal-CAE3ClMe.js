import{r as b,e as O,j as e,d as X}from"./vendor-core-DwnPYE7l.js";import{a as W}from"./index-CSmzpLBC.js";import{c as J,g as Z,a as ee}from"./purchaseCalculations-DahgecAN.js";import{a as te}from"./printUtils-B-UhTxTh.js";import{aB as ie,al as L,cx as E,bD as T,bW as re,X as Y,b3 as w,aj as F,$ as ae,aE as se,b4 as oe,aD as G,aq as ne,bA as de,cE as le,av as U,au as V,cA as ce,bz as me}from"./vendor-Drrw8MT-.js";import{D as pe}from"./DrugDetailsView-DFPE9-Bp.js";const j=s=>s.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}),A=s=>new Date(s).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});function ye({paymentId:s,onClose:p,onReverseSuccess:N,serialNumber:B}){var c,a,I,k,y,_,q;const[n,x]=b.useState(!1),[l,z]=b.useState(!1),h=b.useRef(null),f=O({queryKey:["invoiceDetail",s],queryFn:async()=>{const i=await W(`/api/distributors/payments/${s}/detail`);if(!i.ok)throw new Error("Failed to load invoice detail");return i.json()}}),t=f.data??null,d=f.isLoading,m=f.isError?f.error instanceof Error?f.error.message:"Failed to load invoice":null,o=(t==null?void 0:t.serial_number)??B,P=()=>{const i=h.current;i&&te(`<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    @page {
      size: A4 portrait;
      margin: 8mm 8mm 10mm 8mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
      color: #1e293b;
      background: #fff;
      padding: 0;
      font-size: 11px;
      line-height: 1.3;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    /* Hide on-screen UI warnings in print */
    .idm-ui-alert {
      display: none !important;
    }
    /* Header typography */
    h1 {
      display: block !important;
      font-size: 18px;
      font-weight: 800;
      color: #4338ca;
      margin-bottom: 2px;
    }
    .subtitle {
      display: block !important;
      font-size: 11px;
      color: #64748b;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 2px solid #4338ca;
    }
    .dist-card {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 8px 10px;
      margin-bottom: 8px;
    }
    .dist-name {
      font-size: 13px;
      font-weight: 700;
      color: #4338ca;
      margin-bottom: 3px;
    }
    .dist-meta {
      font-size: 10px;
      color: #64748b;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    .fin-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 10px;
    }
    .fin-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 6px 8px;
    }
    .fin-label {
      font-size: 8.5px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
      font-weight: 600;
      margin-bottom: 2px;
    }
    .fin-val {
      font-size: 14px;
      font-weight: 800;
    }
    .owed { color: #dc2626; }
    .paid { color: #16a34a; }
    .notes {
      background: #fffbeb;
      border: 1px solid #fef3c7;
      border-radius: 6px;
      padding: 6px 8px;
      font-size: 10px;
      color: #92400e;
      margin-bottom: 10px;
    }
    /* Optimized Table for A4 portrait */
    table {
      width: 100% !important;
      border-collapse: collapse;
      font-size: 8.5px;
      table-layout: fixed;
      page-break-inside: auto;
    }
    thead {
      display: table-header-group;
    }
    tr {
      page-break-inside: avoid;
      page-break-after: auto;
    }
    thead th {
      background: #f1f5f9;
      padding: 4px 2px;
      text-align: left;
      font-weight: 700;
      color: #334155;
      font-size: 7.5px;
      text-transform: uppercase;
      letter-spacing: 0.02em;
      border-top: 1px solid #cbd5e1;
      border-bottom: 2px solid #cbd5e1;
      word-break: break-word;
      line-height: 1.15;
    }
    tbody td {
      padding: 3.5px 2px;
      border-bottom: 1px solid #e2e8f0;
      vertical-align: middle;
      word-break: break-word;
      font-size: 8.5px;
      line-height: 1.2;
    }
    tbody tr:nth-child(even) td {
      background: #f8fafc;
    }
    tfoot {
      display: table-footer-group;
    }
    tfoot td {
      padding: 5px 2px;
      font-weight: 800;
      font-size: 9.5px;
      color: #4338ca;
      border-top: 2px solid #cbd5e1;
      border-bottom: 1px solid #cbd5e1;
    }
    .idm-items-shell {
      border: none !important;
    }
    .idm-items-wrap {
      overflow: visible !important;
    }
    .idm-items-table {
      min-width: 0 !important;
      width: 100% !important;
      table-layout: fixed !important;
    }
    /* 12 Columns Proportion for A4 portrait */
    .idm-col-num { width: 4%; text-align: center; }
    .idm-col-name { width: 23%; font-weight: 600; color: #0f172a; }
    .idm-col-brand { width: 12%; color: #475569; }
    .idm-col-batch { width: 9%; font-family: monospace; font-size: 8px; }
    .idm-col-expiry { width: 8%; text-align: center; }
    .idm-col-pack { width: 6%; text-align: center; }
    .idm-col-qty { width: 6%; text-align: right; font-weight: 600; }
    .idm-col-rate { width: 7.5%; text-align: right; }
    .idm-col-mrp { width: 7.5%; text-align: right; }
    .idm-col-gst { width: 4.5%; text-align: right; }
    .idm-col-disc { width: 4%; text-align: right; }
    .idm-col-total { width: 8.5%; text-align: right; font-weight: 700; color: #1e1b4b; }
    .footer {
      display: block !important;
      margin-top: 14px;
      padding-top: 8px;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 9px;
      color: #94a3b8;
    }
  </style>
${i.innerHTML}`,{title:`Purchase Invoice ${t!=null&&t.invoice_number?"#"+t.invoice_number:""}${o!=null?" - S.No "+o:""}`,marginMm:0})},g=t?J(t.items):0,r=t?Math.abs(g-t.order_value)>.02:!1,u=async()=>{z(!0);try{const i=await W(`/api/distributors/payments/${s}/reverse`,{method:"POST"});if(!i.ok){const v=await i.json().catch(()=>({}));throw new Error(v.message||"Failed to reverse invoice")}N&&N(),p()}catch(i){alert(i.message||"Failed to reverse invoice")}finally{z(!1),x(!1)}};return e.jsxs("div",{style:{position:"fixed",inset:0,zIndex:9999,background:"rgba(15, 23, 42, 0.65)",backdropFilter:"blur(4px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem",animation:"idmFadeIn 0.2s ease"},onClick:p,children:[e.jsxs("div",{style:{background:"var(--pp-bg-card, #fff)",borderRadius:"20px",width:"100%",maxWidth:"860px",maxHeight:"90vh",display:"flex",flexDirection:"column",boxShadow:"0 25px 50px -12px rgba(0,0,0,0.25)",border:"1px solid var(--pp-border, #e2e8f0)",overflow:"hidden"},onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"mh-header",children:[e.jsxs("div",{className:"mh-header-info",children:[e.jsxs("div",{className:"mh-title-row",children:[e.jsx("span",{className:"mh-icon",style:{background:"rgba(99,102,241,0.1)",borderColor:"rgba(99,102,241,0.3)",color:"#6366f1"},children:e.jsx(ie,{size:18})}),e.jsx("h2",{className:"mh-title",children:d?"Loading Invoice…":t!=null&&t.invoice_number?`Invoice #${t.invoice_number}`:"Purchase Details"}),e.jsx("span",{className:"mh-subtitle",children:"Purchase Invoice"}),o!=null&&e.jsxs("span",{className:"mh-chip mh-chip-accent",children:["S.No #",o]})]}),!d&&t&&e.jsxs("div",{className:"mh-meta",children:[e.jsxs("span",{className:"mh-chip",children:[e.jsx(L,{size:11})," ",A(t.payment_date)]}),((c=t.distributor)==null?void 0:c.name)&&e.jsxs("span",{className:"mh-chip",children:[e.jsx(E,{size:11})," ",t.distributor.name]})]})]}),e.jsxs("div",{className:"mh-actions",children:[!d&&!m&&t&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{onClick:()=>x(!0),className:"mh-btn mh-btn-danger",title:"Reverse duplicate/erroneous invoice and restore stock",children:[e.jsx(T,{size:15})," Reverse Invoice"]}),e.jsxs("button",{onClick:P,className:"mh-btn mh-btn-primary",children:[e.jsx(re,{size:15})," Print"]})]}),e.jsx("button",{type:"button",onClick:p,className:"mh-close","aria-label":"Close",title:"Close Modal",children:e.jsx(Y,{size:18})})]})]}),n&&t&&e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10001,background:"rgba(15,23,42,0.75)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},children:e.jsxs("div",{style:{background:"var(--pp-bg-card, #fff)",borderRadius:"16px",maxWidth:"460px",width:"100%",boxShadow:"0 20px 25px -5px rgba(0,0,0,0.3)",border:"1px solid var(--pp-border, #e2e8f0)",overflow:"hidden"},children:[e.jsxs("div",{style:{background:"rgba(239, 68, 68, 0.15)",padding:"1.2rem",display:"flex",alignItems:"center",gap:"0.75rem",borderBottom:"1px solid rgba(239, 68, 68, 0.3)"},children:[e.jsx(w,{size:24,style:{color:"#ef4444"}}),e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:"1.05rem",fontWeight:700,color:"#f87171"},children:"Reverse Invoice"}),e.jsx("span",{style:{fontSize:"0.8rem",color:"#fca5a5"},children:"This action cannot be undone."})]})]}),e.jsxs("div",{style:{padding:"1.25rem",display:"flex",flexDirection:"column",gap:"0.85rem"},children:[e.jsxs("p",{style:{fontSize:"0.88rem",color:"var(--pp-text-main, #334155)",margin:0},children:["Are you sure you want to reverse ",e.jsx("strong",{children:t.invoice_number?`Invoice #${t.invoice_number}`:"this invoice"})," from ",e.jsx("strong",{children:((a=t.distributor)==null?void 0:a.name)||"distributor"}),"?"]}),e.jsxs("div",{style:{background:"rgba(239, 68, 68, 0.12)",borderLeft:"4px solid #ef4444",padding:"0.75rem 0.9rem",borderRadius:"6px",fontSize:"0.82rem",color:"#fca5a5"},children:["⚠️ ",e.jsx("strong",{children:"Stock Reversal Notice:"})," All received item stock (",t.items.length," item types) will be deducted from your inventory, and this purchase record will be deleted."]})]}),e.jsxs("div",{style:{padding:"1rem 1.25rem",background:"var(--pp-bg-input, #f8fafc)",borderTop:"1px solid var(--pp-border, #e2e8f0)",display:"flex",justifyContent:"flex-end",gap:"0.75rem"},children:[e.jsx("button",{onClick:()=>x(!1),disabled:l,style:{padding:"0.55rem 1.1rem",borderRadius:"8px",border:"1px solid var(--pp-border, #cbd5e1)",background:"var(--pp-bg-card, #fff)",color:"var(--pp-text-main, #475569)",fontWeight:600,fontSize:"0.85rem",cursor:"pointer"},children:"Cancel"}),e.jsxs("button",{onClick:u,disabled:l,style:{display:"inline-flex",alignItems:"center",gap:"0.4rem",padding:"0.55rem 1.2rem",borderRadius:"8px",border:"none",background:"#dc2626",color:"#fff",fontWeight:700,fontSize:"0.85rem",cursor:"pointer"},children:[l?e.jsx(F,{size:16,style:{animation:"idmSpin 0.7s linear infinite"}}):e.jsx(T,{size:16}),l?"Reversing…":"Confirm Reversal"]})]})]})}),e.jsxs("div",{style:{overflowY:"auto",flex:1,padding:"1.25rem 1.4rem"},children:[d&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"1rem",padding:"3rem",color:"#64748b"},children:[e.jsx(F,{size:36,style:{animation:"idmSpin 0.7s linear infinite",color:"#6366f1"}}),e.jsx("p",{children:"Loading purchase details…"})]}),m&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem",padding:"1rem",background:"rgba(239,68,68,0.08)",borderRadius:"10px",color:"#ef4444",fontWeight:500,border:"1px solid rgba(239,68,68,0.2)"},children:[e.jsx(w,{size:20})," ",m]}),!d&&!m&&t&&e.jsxs("div",{ref:h,id:"idm-print-area",children:[e.jsxs("h1",{style:{display:"none"},children:["Purchase Invoice",o!=null?` — S.No #${o}`:""]}),e.jsxs("div",{className:"subtitle",style:{display:"none"},children:[o!=null&&e.jsxs("span",{children:["S.No #",o,"  ·  "]}),t.invoice_number?`Invoice #${t.invoice_number}`:"No Invoice Number","  ·  ",A(t.payment_date)]}),(t.items_source==="purchase_items_backfilled"||t.items_source==="purchase_items_reconciled"||t.items_source==="linked_pos_reconciled")&&e.jsxs("div",{className:"idm-ui-alert",style:{display:"flex",alignItems:"flex-start",gap:"0.5rem",padding:"0.75rem 1rem",marginBottom:"1rem",background:"rgba(234,179,8,0.08)",border:"1px solid rgba(234,179,8,0.3)",borderRadius:"10px",fontSize:"0.82rem",color:"#92400e"},children:[e.jsx(w,{size:15,style:{flexShrink:0,marginTop:2}}),e.jsx("span",{children:t.items_source==="purchase_items_reconciled"||t.items_source==="linked_pos_reconciled"?"Line items were corrected to match the stored order value. Multiple invoices on the same day may have been merged previously.":"Line items were recovered from purchase records and saved."})]}),r&&e.jsxs("div",{className:"idm-ui-alert",style:{display:"flex",alignItems:"flex-start",gap:"0.5rem",padding:"0.75rem 1rem",marginBottom:"1rem",background:"rgba(239,68,68,0.06)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:"10px",fontSize:"0.82rem",color:"#b91c1c"},children:[e.jsx(w,{size:15,style:{flexShrink:0,marginTop:2}}),e.jsxs("span",{children:["Items total (₹",j(g),") differs from order value (₹",j(t.order_value),").",t.items_source==="no_stored_items"&&" No stored line items were found for this invoice.",t.items_source==="purchase_items_mismatch"&&" Re-open this invoice to attempt automatic correction."]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:"1rem",marginBottom:"1.25rem",alignItems:"stretch"},children:[e.jsxs("div",{className:"dist-card",style:{background:"rgba(99,102,241,0.05)",border:"1px solid rgba(99,102,241,0.15)",borderRadius:"14px",padding:"1rem 1.25rem"},children:[e.jsxs("div",{className:"dist-name",style:{display:"flex",alignItems:"center",gap:"0.5rem",fontWeight:700,fontSize:"1rem",color:"#6366f1",marginBottom:"0.5rem"},children:[e.jsx(E,{size:16})," ",((I=t.distributor)==null?void 0:I.name)??"—"]}),e.jsxs("div",{className:"dist-meta",style:{display:"flex",flexWrap:"wrap",gap:"0.5rem 1.25rem",fontSize:"0.82rem",color:"var(--pp-text-muted, #64748b)"},children:[((k=t.distributor)==null?void 0:k.contact_person)&&e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx(ae,{size:12}),t.distributor.contact_person]}),((y=t.distributor)==null?void 0:y.phone)&&e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx(se,{size:12}),t.distributor.phone]}),((_=t.distributor)==null?void 0:_.address)&&e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx(oe,{size:12}),t.distributor.address]}),((q=t.distributor)==null?void 0:q.gst_number)&&e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsx(G,{size:12}),"GST: ",t.distributor.gst_number]})]})]}),e.jsxs("div",{style:{background:"var(--pp-bg-input, #f1f5f9)",border:"1px solid var(--pp-border, #e2e8f0)",borderRadius:"14px",padding:"1rem 1.25rem",minWidth:140,textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.35rem"},children:[e.jsx(L,{size:18,style:{color:"#6366f1"}}),e.jsx("div",{style:{fontSize:"0.68rem",textTransform:"uppercase",letterSpacing:"0.06em",color:"#64748b",fontWeight:600},children:"Date"}),e.jsx("div",{style:{fontWeight:700,fontSize:"0.95rem"},children:A(t.payment_date)}),t.payment_mode&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4,fontSize:"0.75rem",color:"#64748b",textTransform:"capitalize"},children:[e.jsx(ne,{size:11})," ",t.payment_mode]})]})]}),e.jsx("div",{className:"fin-grid",style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.75rem",marginBottom:"1.25rem"},children:[{label:"Order Value",val:t.order_value,accent:"#6366f1",bg:"rgba(99,102,241,0.05)",br:"rgba(99,102,241,0.15)"},{label:"Amount Paid",val:t.amount_paid,accent:"#10b981",bg:"rgba(16,185,129,0.05)",br:"rgba(16,185,129,0.2)"},{label:"Balance Remaining",val:t.balance_remaining,accent:t.balance_remaining>0?"#ef4444":"#10b981",bg:t.balance_remaining>0?"rgba(239,68,68,0.05)":"rgba(16,185,129,0.05)",br:t.balance_remaining>0?"rgba(239,68,68,0.2)":"rgba(16,185,129,0.2)"}].map(({label:i,val:v,accent:R,bg:$,br:C})=>e.jsxs("div",{className:"fin-box",style:{background:$,border:`1px solid ${C}`,borderRadius:"12px",padding:"0.9rem 1rem"},children:[e.jsxs("div",{className:"fin-label",style:{display:"flex",alignItems:"center",gap:4,fontSize:"0.68rem",textTransform:"uppercase",letterSpacing:"0.06em",color:"#64748b",fontWeight:600,marginBottom:6},children:[e.jsx(de,{size:10})," ",i]}),e.jsxs("div",{className:`fin-val ${i==="Balance Remaining"&&v>0?"owed":i==="Amount Paid"?"paid":""}`,style:{fontSize:"1.5rem",fontWeight:800,color:R,fontVariantNumeric:"tabular-nums"},children:["₹",j(v)]})]},i))}),t.notes&&e.jsxs("div",{className:"notes",style:{background:"rgba(234,179,8,0.08)",border:"1px solid rgba(234,179,8,0.3)",borderRadius:"10px",padding:"0.75rem 1rem",fontSize:"0.85rem",color:"#92400e",display:"flex",alignItems:"flex-start",gap:"0.5rem",marginBottom:"1.25rem"},children:[e.jsx(le,{size:15,style:{flexShrink:0,marginTop:2}}),e.jsx("span",{children:t.notes})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"0.75rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",fontWeight:700,fontSize:"0.95rem"},children:[e.jsx(U,{size:16,style:{color:"#6366f1"}}),"Purchase Items (",t.items.length,")"]}),t.items.length>0&&e.jsxs("span",{style:{fontSize:"0.78rem",color:"#64748b",display:"flex",alignItems:"center",gap:4},children:[e.jsx(V,{size:12})," Items total: ",e.jsxs("strong",{style:{color:"#6366f1"},children:["₹",j(g)]})]})]}),e.jsx("div",{className:"idm-items-shell",style:{borderRadius:"12px",border:"1px solid var(--pp-border, #e2e8f0)",overflow:"hidden"},children:e.jsx("div",{className:"idm-items-wrap",children:e.jsxs("table",{className:"idm-items-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"idm-col-num",children:"#"}),e.jsx("th",{className:"idm-col-name",children:"Drug"}),e.jsx("th",{className:"idm-col-brand",children:"Brand"}),e.jsx("th",{className:"idm-col-batch",children:"Batch"}),e.jsx("th",{className:"idm-col-expiry",children:"Expiry"}),e.jsx("th",{className:"idm-col-pack",children:"Pack"}),e.jsx("th",{className:"idm-col-qty",children:"Qty"}),e.jsx("th",{className:"idm-col-rate",children:"Rate"}),e.jsx("th",{className:"idm-col-mrp",children:"MRP"}),e.jsx("th",{className:"idm-col-gst",children:"GST"}),e.jsx("th",{className:"idm-col-disc",children:"Disc"}),e.jsx("th",{className:"idm-col-total",children:"Total"})]})}),e.jsx("tbody",{children:t.items.length===0?e.jsx("tr",{children:e.jsxs("td",{colSpan:12,className:"idm-empty-cell",children:[e.jsx(V,{size:32,style:{margin:"0 auto 10px",opacity:.4}}),e.jsx("div",{style:{fontWeight:600,marginBottom:4},children:"No items found"}),e.jsx("div",{style:{fontSize:"0.78rem"},children:"Line items are stored per invoice when submitted from the Purchase page."})]})}):t.items.map((i,v)=>{const R=Z(i),$=parseFloat(String(i.rate??0)),C=parseFloat(String(i.discount??0)),M=parseFloat(String(i.gst??0)),K=parseFloat(String(i.mrp??0)),Q=ee(i),D=parseFloat(String(i.free_qty??0));return e.jsxs("tr",{children:[e.jsx("td",{className:"idm-col-num idm-cell-muted","data-label":"S.No",children:v+1}),e.jsx("td",{className:"idm-col-name idm-cell-name","data-label":"Drug",title:i.name??"",children:i.name??"—"}),e.jsx("td",{className:"idm-col-brand idm-cell-muted","data-label":"Brand",children:i.brand_name??"—"}),e.jsx("td",{className:"idm-col-batch idm-cell-muted","data-label":"Batch",children:i.batch??"—"}),e.jsx("td",{className:"idm-col-expiry idm-cell-muted","data-label":"Expiry",children:i.expiry_date?new Date(i.expiry_date).toLocaleDateString("en-IN",{month:"short",year:"numeric"}):"—"}),e.jsx("td",{className:"idm-col-pack idm-cell-muted","data-label":"Pack",children:i.pack??"—"}),e.jsxs("td",{className:"idm-col-qty","data-label":"Qty",title:D>0?`Paid: ${R}, Free: ${D}`:void 0,children:[R,D>0?`+${D}`:""]}),e.jsx("td",{className:"idm-col-rate","data-label":"Rate",children:$.toFixed(2)}),e.jsx("td",{className:"idm-col-mrp idm-cell-mrp","data-label":"MRP",children:K.toFixed(2)}),e.jsx("td",{className:"idm-col-gst idm-cell-muted","data-label":"GST",children:M?`${M}%`:"—"}),e.jsx("td",{className:"idm-col-disc idm-cell-muted","data-label":"Disc",children:C?`${C}%`:"—"}),e.jsx("td",{className:"idm-col-total","data-label":"Total",children:Q>0?`₹${j(Q)}`:"—"})]},i.id)})}),t.items.length>0&&e.jsx("tfoot",{children:e.jsxs("tr",{children:[e.jsx("td",{colSpan:11,className:"idm-footer-label",children:"Total Items Value"}),e.jsxs("td",{className:"idm-col-total idm-footer-total",children:["₹",j(g)]})]})})]})})})]}),e.jsxs("div",{className:"footer",style:{display:"none",marginTop:24,paddingTop:12,borderTop:"1px solid #e2e8f0",textAlign:"center",fontSize:11,color:"#94a3b8"},children:["Printed on ",new Date().toLocaleString("en-IN")," · Purchase Invoice"]})]})]})]}),e.jsx("style",{children:`
                @keyframes idmSlideIn {
                    from { opacity: 0; transform: translateY(-20px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0)    scale(1);    }
                }
                @keyframes idmSpin { to { transform: rotate(360deg); } }

                .idm-items-wrap {
                    overflow: hidden;
                }

                .idm-items-table {
                    width: 100%;
                    border-collapse: collapse;
                    table-layout: fixed;
                    font-size: 0.72rem;
                }

                .idm-items-table thead tr {
                    background: var(--pp-bg-input, #f1f5f9);
                }

                .idm-items-table th {
                    padding: 0.4rem 0.35rem;
                    font-weight: 700;
                    font-size: 0.62rem;
                    text-transform: uppercase;
                    letter-spacing: 0.03em;
                    color: #475569;
                    border-bottom: 2px solid var(--pp-border, #e2e8f0);
                    white-space: normal;
                    word-break: break-word;
                    line-height: 1.2;
                    vertical-align: bottom;
                }

                .idm-items-table td {
                    padding: 0.38rem 0.35rem;
                    border-bottom: 1px solid var(--pp-border, #f1f5f9);
                    vertical-align: top;
                    white-space: normal;
                    word-break: break-word;
                    line-height: 1.25;
                }

                .idm-items-table tbody tr:nth-child(even) td {
                    background: var(--pp-bg-input, #f8fafc);
                }

                .idm-col-num { width: 3%; text-align: center; }
                .idm-col-name { width: 16%; }
                .idm-col-brand { width: 11%; }
                .idm-col-batch { width: 8%; font-family: monospace; font-size: 0.66rem; }
                .idm-col-expiry { width: 7%; }
                .idm-col-pack { width: 6%; }
                .idm-col-qty,
                .idm-col-rate,
                .idm-col-mrp,
                .idm-col-gst,
                .idm-col-disc,
                .idm-col-total {
                    text-align: right;
                    font-variant-numeric: tabular-nums;
                }
                .idm-col-qty { width: 5%; font-weight: 600; }
                .idm-col-rate { width: 7%; }
                .idm-col-mrp { width: 7%; }
                .idm-col-gst { width: 5%; }
                .idm-col-disc { width: 5%; }
                .idm-col-total { width: 10%; font-weight: 700; }

                .idm-cell-muted { color: #64748b; }
                .idm-cell-name { font-weight: 600; color: var(--pp-text-main, #1e293b); }
                .idm-cell-mrp { color: #6366f1; font-weight: 600; }
                .idm-empty-cell {
                    padding: 2.5rem !important;
                    text-align: center;
                    color: #94a3b8;
                }
                .idm-footer-label {
                    padding: 0.55rem 0.35rem !important;
                    font-weight: 700;
                    font-size: 0.78rem;
                    color: #6366f1;
                    text-align: right;
                    background: rgba(99,102,241,0.06);
                    border-top: 2px solid rgba(99,102,241,0.2);
                }
                .idm-footer-total {
                    padding: 0.55rem 0.35rem !important;
                    font-weight: 800;
                    font-size: 0.85rem;
                    color: #6366f1;
                    background: rgba(99,102,241,0.06);
                    border-top: 2px solid rgba(99,102,241,0.2);
                }

                @media screen and (max-width: 640px) {
                    .idm-items-wrap {
                        overflow: hidden;
                    }
                    .idm-items-table,
                    .idm-items-table thead,
                    .idm-items-table tbody,
                    .idm-items-table tfoot,
                    .idm-items-table tr,
                    .idm-items-table td {
                        display: block;
                    }
                    .idm-items-table {
                        min-width: 0;
                        table-layout: auto;
                    }
                    .idm-items-table thead {
                        display: none;
                    }
                    .idm-items-table tbody tr {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 4px 12px;
                        align-items: center;
                        border: 1px solid var(--pp-border, #e2e8f0);
                        border-radius: 10px;
                        margin-bottom: 8px;
                        padding: 8px 12px;
                        background: #fff;
                    }
                    .idm-items-table tbody tr:nth-child(even) td {
                        background: transparent;
                    }
                    .idm-items-table td {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        flex-wrap: wrap;
                        gap: 4px 8px;
                        padding: 3px 0;
                        border: none;
                        min-width: 0;
                    }
                    .idm-items-table td::before {
                        content: attr(data-label);
                        font-size: 0.58rem;
                        font-weight: 700;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                        color: #94a3b8;
                        flex-shrink: 0;
                    }
                    .idm-items-table td.idm-col-num {
                        display: none;
                    }
                    .idm-items-table td.idm-empty-cell {
                        display: block;
                        grid-column: 1 / -1;
                        text-align: center;
                    }
                    .idm-items-table td.idm-empty-cell::before {
                        content: none;
                    }
                    .idm-items-table td.idm-col-name {
                        grid-column: 1 / -1;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 2px;
                        padding-bottom: 6px;
                        margin-bottom: 2px;
                        border-bottom: 1px solid var(--pp-border, #f1f5f9);
                    }
                    .idm-items-table td.idm-col-name::before {
                        margin-bottom: 0;
                    }
                    .idm-items-table td[colspan] {
                        grid-column: 1 / -1;
                    }
                    .idm-items-table tfoot tr {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        gap: 10px;
                        padding: 8px 4px 0;
                    }
                    .idm-items-table tfoot td {
                        display: block;
                        padding: 0;
                        border: none;
                    }
                    .idm-items-table tfoot td::before {
                        content: none;
                    }
                    .fin-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .fin-val {
                        font-size: 1.15rem !important;
                    }
                }
            `})]})}const S=s=>s.toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}),H=s=>new Date(s).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});function ve({paymentId:s,onClose:p,onReverseSuccess:N}){var g;const B=X(),[n,x]=b.useState(null),[l,z]=b.useState(!1),[h,f]=b.useState(()=>typeof window<"u"&&window.innerWidth<768);b.useEffect(()=>{const r=()=>f(window.innerWidth<768);return window.addEventListener("resize",r),()=>window.removeEventListener("resize",r)},[]);const t=O({queryKey:["distributorPaymentDuplicates",s],queryFn:async()=>{const r=await W(`/api/distributors/payments/${s}/duplicates`);if(!r.ok)throw new Error("Failed to load duplicate invoice comparison");return await r.json()}}),d=t.data??[],m=t.isLoading,o=t.error?t.error instanceof Error?t.error.message:"Failed to load duplicate invoices":null,P=async()=>{if(n){z(!0);try{const r=await W(`/api/distributors/payments/${n.id}/reverse`,{method:"POST"});if(!r.ok){const c=await r.json().catch(()=>({}));throw new Error(c.message||"Failed to reverse invoice")}const u=d.filter(c=>c.id!==n.id);B.setQueryData(["distributorPaymentDuplicates",s],u),x(null),N(),u.length<=1&&p()}catch(r){alert(r.message||"Failed to reverse invoice")}finally{z(!1)}}};return e.jsxs("div",{style:{position:"fixed",inset:0,zIndex:1e4,background:"rgba(15, 23, 42, 0.75)",backdropFilter:"blur(5px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.25rem",animation:"dcmFadeIn 0.2s ease"},onClick:p,children:[e.jsxs("div",{style:{background:"var(--pp-bg-card, #ffffff)",borderRadius:"20px",width:"100%",maxWidth:"1200px",maxHeight:"92vh",display:"flex",flexDirection:"column",boxShadow:"0 25px 50px -12px rgba(0,0,0,0.3)",border:"1px solid var(--pp-border, #e2e8f0)",overflow:"hidden"},onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"mh-header",children:[e.jsxs("div",{className:"mh-header-info",children:[e.jsxs("div",{className:"mh-title-row",children:[e.jsx("span",{className:"mh-icon",style:{background:"rgba(239,68,68,0.1)",borderColor:"rgba(239,68,68,0.3)",color:"#dc2626"},children:e.jsx(ce,{size:18})}),e.jsx("h3",{className:"mh-title",children:"Duplicate Invoices Comparison"}),e.jsx("span",{className:"mh-subtitle",children:"Reverse duplicate entries"})]}),e.jsx("span",{style:{fontSize:"0.78rem",color:"var(--pp-text-muted, #64748b)"},children:"Compare line items side-by-side to identify and reverse duplicate entries"})]}),e.jsx("div",{className:"mh-actions",children:e.jsx("button",{type:"button",onClick:p,className:"mh-close","aria-label":"Close",title:"Close Modal",children:e.jsx(Y,{size:18})})})]}),e.jsxs("div",{style:{flex:1,overflowY:"auto",padding:"1.25rem",background:"var(--pp-bg-card, #ffffff)"},children:[m&&e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"1rem",padding:"4rem",color:"var(--pp-text-muted, #64748b)"},children:[e.jsx(F,{size:36,style:{animation:"dcmSpin 0.8s linear infinite",color:"var(--pp-primary, #6366f1)"}}),e.jsx("p",{style:{fontWeight:600,fontSize:"0.95rem"},children:"Loading duplicate invoices & item details…"})]}),o&&e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem",padding:"1.25rem",background:"rgba(239,68,68,0.1)",borderRadius:"12px",color:"#ef4444",border:"1px solid rgba(239,68,68,0.25)",fontWeight:600},children:[e.jsx(w,{size:22})," ",o]}),!m&&!o&&d.length===0&&e.jsxs("div",{style:{textAlign:"center",padding:"3rem",color:"var(--pp-text-muted, #64748b)"},children:[e.jsx(me,{size:40,style:{color:"#10b981",marginBottom:"0.5rem"}}),e.jsx("p",{style:{fontWeight:600},children:"No duplicate invoices found for this entry."})]}),!m&&!o&&d.length>0&&e.jsx("div",{style:{display:"grid",gridTemplateColumns:h?"1fr":`repeat(${Math.min(d.length,3)}, minmax(320px, 1fr))`,gap:"1.25rem",alignItems:"stretch"},children:d.map((r,u)=>{var c;return e.jsxs("div",{style:{border:"2px solid rgba(239, 68, 68, 0.4)",borderRadius:"16px",background:"var(--pp-bg-card, #ffffff)",display:"flex",flexDirection:"column",boxShadow:"0 4px 12px rgba(0,0,0,0.1)",overflow:"hidden"},children:[e.jsxs("div",{style:{background:"linear-gradient(180deg, rgba(239, 68, 68, 0.12) 0%, var(--pp-bg-card, #ffffff) 100%)",padding:"1.1rem 1.25rem",borderBottom:"1px solid var(--pp-border, #fee2e2)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.6rem",flexWrap:"wrap",gap:"0.5rem"},children:[e.jsxs("span",{style:{fontSize:"0.7rem",fontWeight:800,textTransform:"uppercase",letterSpacing:"0.08em",background:"rgba(239, 68, 68, 0.18)",color:"#ef4444",padding:"2px 8px",borderRadius:"6px"},children:["Entry #",u+1]}),e.jsxs("button",{onClick:()=>x(r),style:{display:"inline-flex",alignItems:"center",gap:"0.35rem",padding:"0.45rem 0.9rem",borderRadius:"8px",border:"1px solid #dc2626",background:"#dc2626",color:"#ffffff",fontSize:"0.8rem",fontWeight:700,cursor:"pointer",boxShadow:"0 2px 6px rgba(220,38,38,0.25)"},children:[e.jsx(T,{size:14})," Reverse This Invoice"]})]}),e.jsxs("div",{style:{fontSize:"1.15rem",fontWeight:800,color:"var(--pp-text-main, #0f172a)",marginBottom:"0.35rem",display:"flex",alignItems:"center",gap:"0.4rem"},children:[e.jsx(G,{size:16,style:{color:"#ef4444"}}),r.invoice_number||"No Invoice Number"]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem",fontSize:"0.83rem",color:"var(--pp-text-muted, #475569)"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"0.4rem",fontWeight:600},children:[e.jsx(E,{size:13,style:{color:"var(--pp-primary, #6366f1)"}}),((c=r.distributor)==null?void 0:c.name)||"—"]}),e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"0.4rem"},children:[e.jsx(L,{size:13,style:{color:"var(--pp-primary, #6366f1)"}}),"Invoice Date: ",e.jsx("strong",{children:H(r.payment_date)})]})]})]}),e.jsxs("div",{style:{padding:"0.85rem 1.25rem",background:"var(--pp-bg-input, #f8fafc)",borderBottom:"1px solid var(--pp-border, #e2e8f0)",display:"grid",gridTemplateColumns:h?"1fr":"repeat(3, 1fr)",gap:"0.5rem"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"0.65rem",textTransform:"uppercase",color:"var(--pp-text-muted, #64748b)",fontWeight:600},children:"Order Value"}),e.jsxs("div",{style:{fontSize:"0.95rem",fontWeight:800,color:"var(--pp-primary, #6366f1)"},children:["₹",S(r.order_value)]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"0.65rem",textTransform:"uppercase",color:"var(--pp-text-muted, #64748b)",fontWeight:600},children:"Paid"}),e.jsxs("div",{style:{fontSize:"0.95rem",fontWeight:800,color:"#10b981"},children:["₹",S(r.amount_paid)]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:"0.65rem",textTransform:"uppercase",color:"var(--pp-text-muted, #64748b)",fontWeight:600},children:"Balance"}),e.jsxs("div",{style:{fontSize:"0.95rem",fontWeight:800,color:r.balance_remaining>0?"#ef4444":"#10b981"},children:["₹",S(r.balance_remaining)]})]})]}),e.jsxs("div",{style:{flex:1,padding:"1rem 1.25rem",overflowY:"auto"},children:[e.jsxs("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"var(--pp-text-main, #334155)",marginBottom:"0.6rem",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"0.35rem"},children:[e.jsx(U,{size:14,style:{color:"var(--pp-primary, #6366f1)"}})," Line Items (",r.items.length,")"]}),r.computed_items_total!=null&&e.jsxs("span",{style:{fontSize:"0.78rem",color:"var(--pp-text-muted, #64748b)"},children:["Total: ₹",S(r.computed_items_total)]})]}),r.items.length===0?e.jsx("div",{style:{padding:"1.5rem",textAlign:"center",color:"var(--pp-text-muted, #94a3b8)",fontSize:"0.82rem",background:"var(--pp-bg-input, #f8fafc)",borderRadius:"8px"},children:"No stored line items"}):e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{width:"100%",minWidth:h?"420px":"100%",fontSize:"0.78rem",borderCollapse:"collapse"},children:[e.jsx("thead",{children:e.jsxs("tr",{style:{background:"var(--pp-bg-input, #f1f5f9)",color:"var(--pp-text-muted, #475569)",textAlign:"left"},children:[e.jsx("th",{style:{padding:"6px 8px",borderRadius:"4px 0 0 4px"},children:"Item / Brand"}),e.jsx("th",{style:{padding:"6px 8px"},children:"Batch"}),e.jsx("th",{style:{padding:"6px 8px",textAlign:"right"},children:"Qty"}),e.jsx("th",{style:{padding:"6px 8px",textAlign:"right",borderRadius:"0 4px 4px 0"},children:"Total"})]})}),e.jsx("tbody",{children:r.items.map((a,I)=>{const k=a.paid_qty||a.stock||0,y=a.free_qty||0,_=k+y;return e.jsxs("tr",{style:{borderBottom:"1px solid var(--pp-border, #f1f5f9)"},children:[e.jsx("td",{style:{padding:"6px 8px"},children:e.jsx(pe,{drug:a,primaryStyle:{color:"var(--pp-text-main, #0f172a)"},secondaryStyle:{fontSize:"0.7rem",color:"var(--pp-text-muted, #64748b)"}})}),e.jsxs("td",{style:{padding:"6px 8px",fontFamily:"monospace",fontSize:"0.72rem",color:"var(--pp-text-muted, #475569)"},children:[a.batch||"—",(a.box_number||a.expiry_date)&&e.jsx("div",{style:{fontFamily:"inherit",fontSize:"0.65rem",color:"var(--pp-text-muted, #94a3b8)",marginTop:"1px"},children:[a.box_number&&`Box: ${a.box_number}`,a.expiry_date&&`Exp: ${a.expiry_date}`].filter(Boolean).join(" • ")})]}),e.jsxs("td",{style:{padding:"6px 8px",textAlign:"right",fontWeight:700,color:"var(--pp-text-main, #0f172a)"},children:[_," ",y>0?e.jsxs("span",{style:{fontSize:"0.68rem",color:"#10b981"},children:["(",k,"+",y,")"]}):null]}),e.jsxs("td",{style:{padding:"6px 8px",textAlign:"right",fontWeight:700,color:"var(--pp-primary, #6366f1)"},children:["₹",S(a.line_total||0)]})]},a.id||I)})})]})})]})]},r.id)})})]}),n&&e.jsx("div",{style:{position:"fixed",inset:0,zIndex:10005,background:"rgba(15,23,42,0.75)",backdropFilter:"blur(3px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},children:e.jsxs("div",{style:{background:"var(--pp-bg-card, #ffffff)",borderRadius:"16px",maxWidth:"440px",width:"100%",boxShadow:"0 20px 25px -5px rgba(0,0,0,0.3)",border:"1px solid var(--pp-border, #e2e8f0)",overflow:"hidden"},children:[e.jsxs("div",{style:{background:"rgba(239, 68, 68, 0.15)",padding:"1.2rem",display:"flex",alignItems:"center",gap:"0.75rem",borderBottom:"1px solid rgba(239, 68, 68, 0.3)"},children:[e.jsx(w,{size:24,style:{color:"#ef4444"}}),e.jsxs("div",{children:[e.jsx("h4",{style:{margin:0,fontSize:"1.05rem",fontWeight:700,color:"#f87171"},children:"Confirm Invoice Reversal"}),e.jsx("span",{style:{fontSize:"0.78rem",color:"#fca5a5"},children:"This will adjust inventory stock immediately."})]})]}),e.jsxs("div",{style:{padding:"1.25rem",display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsxs("p",{style:{fontSize:"0.88rem",color:"var(--pp-text-main, #334155)",margin:0},children:["Are you sure you want to reverse ",e.jsx("strong",{children:n.invoice_number?`Invoice #${n.invoice_number}`:"this purchase invoice"})," from ",e.jsx("strong",{children:((g=n.distributor)==null?void 0:g.name)||"distributor"})," dated ",e.jsx("strong",{children:H(n.payment_date)}),"?"]}),e.jsxs("div",{style:{background:"rgba(239, 68, 68, 0.12)",borderLeft:"4px solid #ef4444",padding:"0.75rem",borderRadius:"6px",fontSize:"0.8rem",color:"#fca5a5"},children:["⚠️ ",e.jsx("strong",{children:"Stock Reversal:"})," Received quantities (",n.items.length," item types) will be deducted from your pharmacy inventory stock."]})]}),e.jsxs("div",{style:{padding:"1rem 1.25rem",background:"var(--pp-bg-input, #f8fafc)",borderTop:"1px solid var(--pp-border, #e2e8f0)",display:"flex",justifyContent:"flex-end",gap:"0.75rem"},children:[e.jsx("button",{onClick:()=>x(null),disabled:l,style:{padding:"0.5rem 1rem",borderRadius:"8px",border:"1px solid var(--pp-border, #cbd5e1)",background:"var(--pp-bg-card, #fff)",color:"var(--pp-text-main, #475569)",fontWeight:600,fontSize:"0.85rem",cursor:"pointer"},children:"Cancel"}),e.jsxs("button",{onClick:P,disabled:l,style:{display:"inline-flex",alignItems:"center",gap:"0.4rem",padding:"0.5rem 1.25rem",borderRadius:"8px",border:"none",background:"#dc2626",color:"#fff",fontWeight:700,fontSize:"0.85rem",cursor:"pointer"},children:[l?e.jsx(F,{size:16,style:{animation:"dcmSpin 0.8s linear infinite"}}):e.jsx(T,{size:16}),l?"Reversing…":"Confirm & Reverse"]})]})]})})]}),e.jsx("style",{children:`
                @keyframes dcmFadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes dcmSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            `})]})}export{ve as D,ye as I};
