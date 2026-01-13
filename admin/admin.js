// Admin page script moved out of inline to comply with CSP
function loadAdmin(){
  fetch('/api/content').then(r=>r.json()).then(data=>{
    document.getElementById('title').value = data.title||'';
    document.getElementById('tagline').value = data.tagline||'';
    document.getElementById('about').value = data.about||'';
    document.getElementById('contactEmail').value = data.contactEmail||'';
    document.getElementById('services').value = JSON.stringify(data.services||[], null, 2);
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  loadAdmin();
  document.getElementById('save').addEventListener('click', ()=>{
    const token = document.getElementById('token').value;
    let services = [];
    try { services = JSON.parse(document.getElementById('services').value||'[]') } catch(e){ document.getElementById('status').textContent='Invalid services JSON'; return }
    const payload = {
      title: document.getElementById('title').value,
      tagline: document.getElementById('tagline').value,
      about: document.getElementById('about').value,
      contactEmail: document.getElementById('contactEmail').value,
      services: services
    };
    fetch('/api/content', {method:'POST',headers:{'Content-Type':'application/json','x-admin-token':token},body:JSON.stringify(payload)})
      .then(r=>r.json()).then(j=>{ if (j.status==='ok'){ document.getElementById('status').textContent='Saved'; setTimeout(()=>document.getElementById('status').textContent='',2000);} else { document.getElementById('status').textContent='Error'; }})
      .catch(()=>{ document.getElementById('status').textContent='Error' })
  });
});
