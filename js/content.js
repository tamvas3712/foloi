const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function getJSON(p){const r=await fetch(p,{cache:'no-cache'});if(!r.ok)throw new Error(r.status);return r.json()}
async function loadProducts(){
  const el=document.getElementById('products');
  try{
    const d=await getJSON('data/products.json');
    const items=d.items||[];
    el.innerHTML=items.length
      ?'<ul class="docs">'+items.map(i=>`<li><strong>${esc(i.name)}</strong>${i.price?' – '+esc(i.price):''}${i.description?`<small>${esc(i.description)}</small>`:''}</li>`).join('')+'</ul>'
      :`<p>${esc(d.message||'')}</p>`;
  }catch(e){el.innerHTML='<p>Could not load products. Please try again later.</p>'}
}
async function loadDocs(){
  const el=document.getElementById('docs');
  try{
    const d=await getJSON('data/documents.json');
    const items=(d.items||[]).slice().sort((a,b)=>String(b.year).localeCompare(String(a.year)));
    el.innerHTML=items.length?items.map(i=>`<li><a href="${esc(i.file)}">${esc(i.title)}</a>${i.year?`<small>${esc(i.year)}</small>`:''}</li>`).join(''):'<li>No documents published yet.</li>';
  }catch(e){el.innerHTML='<li>Could not load documents. Please try again later.</li>'}
}
function initForm(){
  const f=document.getElementById('f'),s=document.getElementById('status');
  f.addEventListener('submit',async e=>{
    e.preventDefault();s.textContent='Sending…';
    try{
      const r=await fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});
      const j=await r.json();
      if(j.success){s.textContent='Thank you, your message was sent.';f.reset()}else throw new Error(j.message)
    }catch(err){s.textContent='The message could not be sent. Please email info@foloi.gr instead.'}
  });
}
