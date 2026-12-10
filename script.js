// ===== STAY DATA =====
const stays = [
  { id: 1, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80" },
  { id: 2, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80" },
  { id: 3, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&q=80" },
  { id: 4, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=400&q=80" },
  { id: 5, place: "Seoul, South Korea", area: "Gangnam District", dates: "Nov 5–10", price: 156, rating: 4.87, img: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400&q=80" },
  { id: 6, place: "Seoul, South Korea", area: "Hongdae Area", dates: "Nov 12–17", price: 134, rating: 4.93, img: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400&q=80" },
  { id: 7, place: "Busan, South Korea", area: "Haeundae Beach", dates: "Dec 1–6", price: 178, rating: 4.85, img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80" },
  { id: 8, place: "Jeju, South Korea", area: "Seogwipo", dates: "Dec 10–15", price: 210, rating: 4.96, img: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=400&q=80" },
  { id: 9, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=400&q=80" },
  { id: 10, place: "Seoul, South Korea", area: "Itaewon", dates: "Jan 3–8", price: 145, rating: 4.88, img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80" },
  { id: 11, place: "Jeonju, South Korea", area: "Hanok Village", dates: "Jan 15–20", price: 98, rating: 4.92, img: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&q=80" },
  { id: 12, place: "Groveland, California", area: "Yosemite National Park", dates: "Oct 23–28", price: 289, rating: 4.91, img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80" },
];

// ===== SPA NAVIGATION =====
function showView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
  const target = document.getElementById('view-' + viewName);
  if (target) {
    target.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Logo link
document.querySelectorAll('[data-view="home"]').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); showView('home'); });
});

// Stay cards & inspiration cards → listing
document.querySelectorAll('[data-view="listing"]').forEach(el => {
  el.addEventListener('click', e => { e.preventDefault(); showView('listing'); });
});

// ===== RENDER STAY CARDS =====
function renderStayCards(filter) {
  const container = document.getElementById('stay-cards');
  const noResults = document.getElementById('no-results');
  const query = filter.toLowerCase().trim();

  const filtered = query
    ? stays.filter(s => s.place.toLowerCase().includes(query) || s.area.toLowerCase().includes(query))
    : stays;

  if (filtered.length === 0) {
    container.innerHTML = '';
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');
  container.innerHTML = filtered.map(stay => `
    <div class="stay-card cursor-pointer group" data-view="listing">
      <div class="relative mb-3">
        <img src="${stay.img}" class="stay-card-img" alt="${stay.place}" />
        <button class="heart-btn" aria-label="Save" onclick="event.stopPropagation(); toggleHeart(this)">
          <svg class="heart-outline" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        </button>
      </div>
      <div class="flex justify-between items-start">
        <div class="font-medium text-sm">${stay.place}</div>
        <div class="flex items-center gap-1 text-sm flex-shrink-0">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${stay.rating}
        </div>
      </div>
      <div class="text-sm text-secondary">${stay.area}</div>
      <div class="text-sm text-secondary">${stay.dates}</div>
      <div class="mt-1"><span class="font-semibold">$${stay.price}</span> <span class="text-secondary">night</span></div>
    </div>
  `).join('');

  // Re-attach listing navigation
  container.querySelectorAll('[data-view="listing"]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); showView('listing'); });
  });
}

// Initial render
renderStayCards('');

// ===== SEARCH =====
document.getElementById('search-btn').addEventListener('click', () => {
  const query = document.getElementById('search-where').value;
  renderStayCards(query);
  // Scroll to stay cards
  document.getElementById('stay-cards').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('search-where').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    document.getElementById('search-btn').click();
  }
});

// ===== HEART TOGGLE =====
function toggleHeart(btn) {
  const svg = btn.querySelector('svg');
  const isFilled = svg.classList.contains('heart-fill');
  if (isFilled) {
    svg.classList.remove('heart-fill');
    svg.classList.add('heart-outline');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'white');
  } else {
    svg.classList.remove('heart-outline');
    svg.classList.add('heart-fill');
    svg.setAttribute('fill', '#FF385C');
    svg.setAttribute('stroke', '#FF385C');
  }
}

// ===== LISTING SAVE HEART =====
const listingSaveBtn = document.getElementById('listing-save-btn');
const listingHeartIcon = document.getElementById('listing-heart-icon');
let listingSaved = false;

listingSaveBtn.addEventListener('click', () => {
  listingSaved = !listingSaved;
  if (listingSaved) {
    listingHeartIcon.setAttribute('fill', '#FF385C');
    listingHeartIcon.setAttribute('stroke', '#FF385C');
  } else {
    listingHeartIcon.setAttribute('fill', 'none');
    listingHeartIcon.setAttribute('stroke', 'currentColor');
  }
});

// ===== SERVICE TABS =====
document.querySelectorAll('#service-tabs .service-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#service-tabs .service-tab').forEach(t => {
      t.classList.remove('active');
      t.classList.remove('border-white');
      t.classList.add('border-transparent', 'opacity-80');
    });
    tab.classList.add('active', 'border-white');
    tab.classList.remove('border-transparent', 'opacity-80');
  });
});

// ===== CHIPS =====
document.querySelectorAll('#seoul-chips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#seoul-chips .chip').forEach(c => {
      c.classList.remove('active', 'bg-dark', 'text-white', 'border-dark');
      c.classList.add('border-border', 'text-dark');
    });
    chip.classList.add('active', 'bg-dark', 'text-white', 'border-dark');
    chip.classList.remove('border-border', 'text-dark');
  });
});

// ===== INSPIRATION TABS =====
document.querySelectorAll('#inspiration-tabs .insp-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#inspiration-tabs .insp-tab').forEach(t => {
      t.classList.remove('active', 'border-dark', 'font-semibold');
      t.classList.add('border-transparent', 'text-secondary');
    });
    tab.classList.add('active', 'border-dark', 'font-semibold');
    tab.classList.remove('border-transparent', 'text-secondary');
  });
});

// ===== ABOUT "SHOW MORE" =====
const aboutMoreBtn = document.getElementById('about-more-btn');
const aboutExtra = document.getElementById('about-extra');
let aboutExpanded = false;

aboutMoreBtn.addEventListener('click', () => {
  aboutExpanded = !aboutExpanded;
  aboutExtra.classList.toggle('hidden');
  aboutMoreBtn.innerHTML = aboutExpanded
    ? 'Show less <svg class="w-3 h-3 rotate-180" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>'
    : 'Show more <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>';
});

// ===== RESERVE → BOOKING =====
document.getElementById('reserve-btn').addEventListener('click', () => showView('booking'));

// ===== BACK → LISTING =====
document.getElementById('back-btn').addEventListener('click', () => showView('listing'));

// ===== PAYMENT RADIO =====
document.querySelectorAll('#payment-options input[type="radio"]').forEach(radio => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    radio.closest('.payment-option').classList.add('selected');
  });
});

// ===== NEXT BUTTON (DEMO) =====
document.getElementById('next-btn').addEventListener('click', () => {
  const demoMsg = document.getElementById('demo-msg');
  demoMsg.classList.remove('hidden');
  setTimeout(() => demoMsg.classList.add('hidden'), 4000);
});
