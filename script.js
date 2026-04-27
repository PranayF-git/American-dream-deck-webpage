// animated particles in the hero section
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 18; i++) {
  const dot = document.createElement('div');
  dot.className = 'particle';
  dot.style.left = Math.random() * 100 + 'vw';
  dot.style.setProperty('--drift', (Math.random() * 200 - 100).toString());
  dot.style.animationDuration = (8 + Math.random() * 12) + 's';
  dot.style.animationDelay = (Math.random() * 10) + 's';
  dot.style.width = dot.style.height = (1 + Math.random() * 2) + 'px';
  particlesContainer.appendChild(dot);
}

// handle scroll-based nav updates
const sections = ['why','attractions','retail','sponsorship','events','location'];
const navLinks = document.querySelectorAll('.nav-links a');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinksList = document.querySelector('.nav-links');
const mainNav = document.getElementById('mainNav');
if (mobileMenuBtn && navLinksList) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinksList.classList.toggle('open');
    mainNav.classList.toggle('nav-open');
  });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksList.classList.contains('open')) {
        navLinksList.classList.remove('open');
        mainNav.classList.remove('nav-open');
      }
    });
  });
}
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 80) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 150) current = id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold)' : '';
  });
});

// reveal sections as they scroll into view
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// animate the counters in the stats band
function animateCounter(el, target, suffix = '') {
  let current = 0; const duration = 1800;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const numEls = e.target.querySelectorAll('.number-val');
      numEls[0] && animateCounter(numEls[0], 3, 'M');
      numEls[1] && animateCounter(numEls[1], 125, '');
      numEls[2] && animateCounter(numEls[2], 100, 'M');
      numEls[3] && animateCounter(numEls[3], 65, 'M');
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
const numbersSection = document.getElementById('numbers');
if (numbersSection) counterObserver.observe(numbersSection);

// switch the active tab label in the retail section
function setTier(btn, tier) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

// modal content definitions
const modalData = {
  leasing: {
    title: 'Request Leasing Information',
    sub: 'Our commercial leasing team will be in touch within 24 hours to discuss available spaces, square footage, and tailored lease terms.',
    fields: [
      { label: 'Brand / Company', type: 'text', placeholder: 'Your brand name', span: true, required: true },
      { label: 'Contact Name', type: 'text', placeholder: 'Full name', required: true },
      { label: 'Email Address', type: 'email', placeholder: 'your@company.com', required: true },
      { label: 'Lease Category', type: 'select', options: ['Luxury Flagship', 'Retail Flagship', 'Mid-Tier Retail', 'Food & Beverage', 'Pop-Up (Short-Term)', 'Entertainment Concept'], required: true },
      { label: 'Target Square Footage', type: 'select', options: ['Under 1,000 sq ft', '1,000 – 3,000 sq ft', '3,000 – 10,000 sq ft', '10,000+ sq ft'] },
      { label: 'Message', type: 'textarea', placeholder: 'Tell us about your brand and what you\'re looking for...', span: true },
    ],
    cta: 'Submit Leasing Inquiry'
  },
  sponsorship: {
    title: 'Explore Brand Partnerships',
    sub: 'We work with global brands on customized sponsorship structures. Let\'s find the right platform for you at American Dream.',
    fields: [
      { label: 'Brand / Company', type: 'text', placeholder: 'Your brand name', span: true, required: true },
      { label: 'Contact Name', type: 'text', placeholder: 'Full name', required: true },
      { label: 'Email Address', type: 'email', placeholder: 'your@company.com', required: true },
      { label: 'Partnership Interest', type: 'select', options: ['Presenting Partner', 'Premier Partner', 'Brand Activation (Pop-Up)', 'Event Sponsorship', 'Digital / Media Placement'], required: true },
      { label: 'Estimated Budget Range', type: 'select', options: ['Under $50K', '$50K – $250K', '$250K – $1M', '$1M+', 'Let\'s Discuss'] },
      { label: 'Message', type: 'textarea', placeholder: 'Describe your activation goals...', span: true },
    ],
    cta: 'Submit Partnership Inquiry'
  },
  events: {
    title: 'Book an Event',
    sub: 'American Dream\'s events team manages everything from intimate activations to 10,000-person spectaculars. Tell us about your event.',
    fields: [
      { label: 'Event Name / Type', type: 'text', placeholder: 'e.g. Product Launch, Concert, Corporate Summit', span: true, required: true },
      { label: 'Company / Organizer', type: 'text', placeholder: 'Organization name', required: true },
      { label: 'Contact Email', type: 'email', placeholder: 'your@email.com', required: true },
      { label: 'Expected Attendance', type: 'select', options: ['Under 500', '500 – 2,000', '2,000 – 5,000', '5,000 – 10,000', '10,000+'], required: true },
      { label: 'Preferred Date Range', type: 'text', placeholder: 'e.g. Q3 2025, flexible' },
      { label: 'Additional Details', type: 'textarea', placeholder: 'Venue preferences, technical requirements, questions...', span: true },
    ],
    cta: 'Submit Event Inquiry'
  }
};

function openModal(type) {
  const modal = modalData[type];
  let html = `
    <div class="modal-title">${modal.title}</div>
    <p class="modal-sub">${modal.sub}</p>
    <form onsubmit="handleSubmit(event)">
  `;
  let i = 0;
  while (i < modal.fields.length) {
    const f = modal.fields[i];
    if (f.span) {
      html += `<div class="form-group" style="margin-bottom:16px;">
        <label>${f.label}</label>`;
      if (f.type === 'textarea') {
        html += `<textarea placeholder="${f.placeholder || ''}" ${f.required ? 'required' : ''}>${''}</textarea>`;
      } else {
        html += `<input type="${f.type}" placeholder="${f.placeholder || ''}" ${f.required ? 'required' : ''}/>`;
      }
      html += `</div>`;
      i++;
    } else if (i + 1 < modal.fields.length && !modal.fields[i+1].span) {
      const f2 = modal.fields[i+1];
      html += `<div class="form-row">
        <div class="form-group"><label>${f.label}</label>`;
      if (f.type === 'select') {
        html += `<select ${f.required ? 'required' : ''}>${f.options.map(o=>`<option>${o}</option>`).join('')}</select>`;
      } else {
        html += `<input type="${f.type}" placeholder="${f.placeholder||''}" ${f.required ? 'required' : ''}/>`;
      }
      html += `</div><div class="form-group"><label>${f2.label}</label>`;
      if (f2.type === 'select') {
        html += `<select ${f2.required ? 'required' : ''}>${f2.options.map(o=>`<option>${o}</option>`).join('')}</select>`;
      } else {
        html += `<input type="${f2.type}" placeholder="${f2.placeholder||''}" ${f2.required ? 'required' : ''}/>`;
      }
      html += `</div></div>`;
      i += 2;
    } else {
      html += `<div class="form-group" style="margin-bottom:16px;"><label>${f.label}</label>`;
      if (f.type === 'select') {
        html += `<select ${f.required ? 'required' : ''}>${f.options.map(o=>`<option>${o}</option>`).join('')}</select>`;
      } else {
        html += `<input type="${f.type}" placeholder="${f.placeholder||''}" ${f.required ? 'required' : ''}/>`;
      }
      html += `</div>`;
      i++;
    }
  }
  html += `<button type="submit" class="form-submit">${modal.cta}</button></form>`;
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('modalContent').innerHTML = `
    <div style="text-align:center;padding:20px 0;">
      <div style="font-size:48px;margin-bottom:24px;">✓</div>
      <div class="modal-title" style="font-size:28px;">Thank You</div>
      <p class="modal-sub">Our team will be in touch within 24 hours. We look forward to welcoming you to American Dream.</p>
      <button class="btn-primary" onclick="closeModal()" style="margin-top:12px;">Close</button>
    </div>
  `;
}

// close the modal with Escape
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// add smooth scrolling for nav links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// hide the preloader once the page is ready
function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) preloader.classList.add('hidden');
}

window.addEventListener('DOMContentLoaded', hidePreloader);
window.addEventListener('load', hidePreloader);
setTimeout(hidePreloader, 2500);
