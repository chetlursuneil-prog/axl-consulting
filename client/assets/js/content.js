// Common content loader for client pages
fetch('/api/content').then(r=>r.json()).then(data=>{
  const titleEl = document.getElementById('site-title');
  if (titleEl) titleEl.textContent = data.title;
  const taglineEl = document.getElementById('site-tagline');
  if (taglineEl) taglineEl.textContent = data.tagline;
  const aboutEl = document.getElementById('about-text');
  if (aboutEl) aboutEl.textContent = data.about;
  const emailEl = document.getElementById('email');
  if (emailEl) { emailEl.textContent = data.contactEmail; emailEl.href = 'mailto:'+data.contactEmail }
  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid) {
    servicesGrid.innerHTML = '';
    (data.services||[]).forEach(s=>{
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<h3>${s.title}</h3><p>${s.desc}</p>`;
      servicesGrid.appendChild(card);
    });
  }
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const copyright = document.getElementById('copyright');
  if (copyright) copyright.innerHTML = `&copy; ${new Date().getFullYear()} ${data.title}`;
}).catch(()=>{
  const taglineEl = document.getElementById('site-tagline');
  if (taglineEl) taglineEl.textContent='Unable to load content.';
});
