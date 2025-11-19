
/* js/main.js — Combined interactive features for Part 3 */

/* helper ready */
const ready = (fn) => { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); };

ready(()=>{

  /* MOBILE MENU */
  const toggle = document.querySelector('.mobile-toggle');
  if(toggle){
    toggle.addEventListener('click', ()=>{
      const nav = document.querySelector('.nav');
      if(!nav) return;
      nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
    });
  }

  /* SMOOTH SCROLL for anchor links (hash) handled by CSS scroll-behavior */

  /* SCROLL TO TOP */
  const toTop = document.getElementById('toTop');
  if(toTop){
    window.addEventListener('scroll', ()=> { toTop.style.display = (window.scrollY>300)?'flex':'none'; });
    toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  }

  /* AOS simple reveal */
  document.querySelectorAll('.aos').forEach(el => {
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){ el.classList.add('in'); obs.unobserve(el); }
      });
    }, {threshold:0.15});
    obs.observe(el);
  });

  /* TABS (data-target on button) */
  document.querySelectorAll('.tab-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const wrap = btn.closest('.tab-wrap');
      if(!wrap) return;
      wrap.querySelectorAll('.tab-btn').forEach(b=> b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      if(!target) return;
      wrap.querySelectorAll('.tab-content').forEach(tc => tc.style.display = 'none');
      const show = document.getElementById(target);
      if(show) show.style.display = 'block';
    });
  });

  /* ACCORDION */
  document.querySelectorAll('.acc-head').forEach(head=>{
    head.addEventListener('click', ()=>{
      const body = head.nextElementSibling;
      if(!body) return;
      const open = body.style.display === 'block';
      // close others in same acc container
      const container = head.closest('.acc-advanced') || document;
      container.querySelectorAll('.acc-body').forEach(b => b.style.display = 'none');
      if(!open) body.style.display = 'block';
    });
  });

  /* MODAL openers via data-modal attribute */
  document.querySelectorAll('[data-modal]').forEach(btn=>{
    btn.addEventListener('click', ()=> {
      const id = btn.getAttribute('data-modal');
      const modal = document.getElementById(id);
      if(!modal) return;
      modal.style.display = 'flex';
      modal.querySelectorAll('.modal-close').forEach(c=> c.addEventListener('click', ()=> modal.style.display='none'));
      modal.addEventListener('click', (e)=> { if(e.target === modal) modal.style.display='none'; });
    });
  });

  /* LIGHTBOX for .gallery images */
  document.addEventListener('click', e=>{
    if(e.target.matches('.gallery img') || e.target.closest('.gallery img')){
      const img = e.target.closest('img');
      const overlay = document.createElement('div');
      overlay.style = "position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:99999;";
      const big = img.cloneNode();
      big.style = "max-width:92%;max-height:92%;border-radius:10px;box-shadow:0 20px 60px rgba(0,0,0,0.6);";
      overlay.appendChild(big);
      overlay.addEventListener('click', ()=> overlay.remove());
      document.body.appendChild(overlay);
    }
  });

  /* DYNAMIC PRODUCTS + SEARCH (products.html) */
  const advProducts = [
    {id:1,name:'Damask Rose Perfume',price:250,img:'images/perfume-medium.jpg',desc:'Sweet & elegant floral scent.'},
    {id:2,name:'Vanilla Body Butter',price:180,img:'images/bodybutter.jpg',desc:'Rich and moisturizing.'},
    {id:3,name:'Citrus Pineapple Perfume',price:220,img:'images/perfume-small.jpg',desc:'Fresh & earthy.'},
  ];
  function renderProducts(list){
    const root = document.getElementById('products-advanced') || document.getElementById('products-grid');
    if(!root) return;
    root.innerHTML = list.map(p=>`
      <div class="product-card card aos">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="small-muted">${p.desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
          <div class="price">R${p.price}</div>
          <div style="display:flex;gap:8px">
            <button class="btn" onclick="openPersonalize(${p.id})">Personalize</button>
            <button class="btn secondary" onclick="alert('Added ${p.name} to cart (demo)')">Add</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  window.openPersonalize = (id) => {
    const p = advProducts.find(x=>x.id===id);
    if(!p) return;
    const pm = document.getElementById('personalizeModal');
    if(pm){ pm.querySelector('.modal-inner').scrollTop = 0; pm.style.display = 'flex'; pm.querySelector('.modal-title')?.innerText && (pm.querySelector('.modal-title').innerText = `Personalize ${p.name}`); }
    else alert(`Personalize ${p.name} — modal not found.`);
  }
  renderProducts(advProducts);
  const search = document.getElementById('search-advanced') || document.getElementById('search');
  if(search){
    search.addEventListener('input', e=>{
      const q = e.target.value.toLowerCase();
      renderProducts(advProducts.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)));
    });
  }

  /* ENQUIRY FORM VALIDATION (enquiry.html) */
  const enquiry = document.getElementById('enquiryForm');
  if(enquiry){
    enquiry.addEventListener('submit', e=>{
      e.preventDefault();
      const name = (document.getElementById('name')||{}).value||'';
      const email = (document.getElementById('email')||{}).value||'';
      if(name.trim().length < 2){ alert('Please enter a valid name'); return; }
      if(!email.includes('@')){ alert('Please enter a valid email'); return; }
      const result = document.getElementById('enquiryResult');
      if(result){ result.innerText = `Thanks ${name}! We received your enquiry.`; result.style.display='block'; }
      enquiry.reset();
    });
  }

  /* CONTACT FORM (mailto) */
  const contact = document.getElementById('contactForm');
  if(contact){
    contact.addEventListener('submit', e=>{
      e.preventDefault();
      const name = encodeURIComponent(document.getElementById('cname').value||'');
      const email = encodeURIComponent(document.getElementById('cemail').value||'');
      const type = encodeURIComponent(document.getElementById('ctype').value||'General');
      const message = encodeURIComponent(document.getElementById('cmessage').value||'');
      const to = 'hello@uniquescents.co.za';
      const subject = `Contact: ${type} - ${name}`;
      const body = `From: ${name} (${email})%0D%0A%0D%0A${message}`;
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  /* LEAFLET MAP - lazy load when #map is visible */
  const mapEl = document.getElementById('map');
  if(mapEl){
    let loaded = false;
    const load = () => {
      if(loaded) return;
      loaded = true;
      if(!window.L){
        const link = document.createElement('link'); link.rel='stylesheet'; link.href='https://unpkg.com/leaflet/dist/leaflet.css';
        document.head.appendChild(link);
        const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet/dist/leaflet.js';
        s.onload = initMap; document.body.appendChild(s);
      } else initMap();
    };
    const initMap = () => {
      const map = L.map('map').setView([-26.145,28.058], 12);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
      L.marker([-26.145,28.058]).addTo(map).bindPopup('Unique Scents — Melrose Studio');
    };
    const obs = new IntersectionObserver(entries=>{ entries.forEach(en=>{ if(en.isIntersecting) load(); }); }, {threshold:0.2});
    obs.observe(mapEl);
  }

}); // ready



/* FINAL GAP FIX — Shop Now to Gallery */
#shop,
#gallery,
.shop-section,
.gallery-section {
    margin-top: 0 !important;
    padding-top: 0 !important;
    margin-bottom: 0 !important;
    padding-bottom: 0 !important;
}

#shop + #gallery,
.shop-section + .gallery-section {
    margin-top: -20px !important;
}
