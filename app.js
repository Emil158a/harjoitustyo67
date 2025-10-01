// Cooking-only site using TheMealDB
const $ = (s, r=document)=>r.querySelector(s);

const API = {
  base: 'https://www.themealdb.com/api/json/v1/1',
  async random(){ return fetchJSON(`${this.base}/random.php`); },
  async searchByKeyword(q){ return fetchJSON(`${this.base}/search.php?s=${encodeURIComponent(q)}`); },
  async filterByCategory(c){ return fetchJSON(`${this.base}/filter.php?c=${encodeURIComponent(c)}`); },
  async filterByArea(a){ return fetchJSON(`${this.base}/filter.php?a=${encodeURIComponent(a)}`); },
  async lookup(id){ return fetchJSON(`${this.base}/lookup.php?i=${encodeURIComponent(id)}`); }
};

async function fetchJSON(url){
  const res = await fetch(url, {headers:{'Accept':'application/json'}, cache:'no-store'});
  if(!res.ok) throw new TypeError('Network '+res.status);
  return res.json();
}

/* ---------- i18n ---------- */
const translations = {
  en: {
    brand: "Cook Something",
    language: "Language",
    theme: "Theme",
    nav: { home: "Home", pick: "Pick ideas", about: "About" },
    common: { save: "Save to favorites", copy: "Copy", share: "Share" },
    home: {
      title: "A single recipe idea",
      subtitle: "Click to get exactly one cooking idea. Powered by TheMealDB.",
      get: "Get a recipe",
      prompt: "Press “Get a recipe”.",
      latest: "Latest recipes",
      favorites: "Favorites",
      clearFav: "Clear favorites",
      exportFav: "Download favorites (TXT)",
      stats: "Stats",
      ideasToday: "Ideas generated today: 0",
      favCount: "Favorites saved: 0",
      reset: "Reset stats",
      upsell: "Want more than one idea? Unlock bulk ideas for <strong>€15</strong> — demo only."
    },
    pick: {
      title: "Find one recipe",
      how: "How to use: choose a <em>category</em> or type a <em>keyword</em> — then press Find. You’ll always get exactly one recipe.",
      help: "You only need one field — category or keyword.",
      category: "Category",
      keyword: "Keyword",
      any: "(any)",
      find: "Find",
      clear: "Clear",
      none: "No recipe found. Try another keyword or category."
    },
    prem: {
      legend: "Premium: cuisines (locked)",
      note: "Pay <strong>€15</strong> to access international recipes by country (demo only).",
      country: "Country (cuisine)",
      paywall: "<strong>Premium cuisines</strong>: pay €15 to unlock recipes by country. (demo only)",
      upsell: "<strong>Bulk ideas</strong>: pay €15 to generate long recipe lists. (demo only)"
    },
    about: {
      title: "About",
      uni: "University project for the “Front End” course, created by a 3rd year Digital Business student: Emil Tokranov.",
      desc: "This website suggests cooking ideas using TheMealDB. It’s built with three HTML pages and shared CSS/JS. If the API is slow, you still get a local idea!",
      cta: "Open the page, click on “Get a recipe” — and try something new today. 😌",
      features: "Features",
      f1: "One idea per click (always)",
      f2: "Category or keyword search (Pick ideas)",
      f3: "Favorites saved locally + TXT export",
      f4: "EN/FI/RU interface + theme toggle",
      f5: "TheMealDB integration only (no random non-cooking ideas)"
    }
  },
  fi: {
    brand: "Kokkaamaan",
    language: "Kieli",
    theme: "Teema",
    nav: { home: "Etusivu", pick: "Hae ideoita", about: "Tietoa" },
    common: { save: "Tallenna suosikkeihin", copy: "Kopioi", share: "Jaa" },
    home: {
      title: "Yksi resepti-idea",
      subtitle: "Saat aina täsmälleen yhden kokkausidean. Lähteenä TheMealDB.",
      get: "Hae resepti",
      prompt: "Paina “Hae resepti”.",
      latest: "Viimeisimmät reseptit",
      favorites: "Suosikit",
      clearFav: "Tyhjennä suosikit",
      exportFav: "Lataa suosikit (TXT)",
      stats: "Tilastot",
      ideasToday: "Ideoita tänään: 0",
      favCount: "Suosikkeja tallennettu: 0",
      reset: "Nollaa tilastot",
      upsell: "Haluatko useita ideoita? Avaa laajat listat <strong>15 €</strong> — vain demo."
    },
    pick: {
      title: "Löydä yksi resepti",
      how: "Näin käytät: valitse <em>kategoria</em> tai kirjoita <em>avainsana</em> — ja paina Hae. Saat aina vain yhden reseptin.",
      help: "Riittää yksi kenttä — kategoria tai avainsana.",
      category: "Kategoria",
      keyword: "Avainsana",
      any: "(mikä tahansa)",
      find: "Hae",
      clear: "Tyhjennä",
      none: "Ei löytynyt. Kokeile toista avainsanaa tai kategoriaa."
    },
    prem: {
      legend: "Premium: keittiöt (lukittu)",
      note: "Maksa <strong>15 €</strong> saadaksesi käyttöön reseptejä maittain (vain demo).",
      country: "Maa (keittiö)",
      paywall: "<strong>Premium-keittiöt</strong>: maksa 15 € avataksesi reseptit maittain. (demo)",
      upsell: "<strong>Laajat ideat</strong>: 15 € pitkien listojen luontiin. (demo)"
    },
    about: {
      title: "Tietoa",
      uni: "Yliopistoprojekti kurssille “Front End”, toteuttanut 3. vuoden Digital Business -opiskelija: Emil Tokranov.",
      desc: "Sivusto ehdottaa kokkausideoita TheMealDB:n avulla. Kolme HTML-sivua ja yhteiset CSS/JS-tiedostot. Jos API on hidas, saat silti paikallisen idean!",
      cta: "Avaa sivu, paina “Hae resepti” — ja kokeile jotain uutta tänään. 😌",
      features: "Ominaisuudet",
      f1: "Yksi idea per painallus",
      f2: "Kategoria- tai avainsanahaku",
      f3: "Suosikit paikallisesti + TXT-vienti",
      f4: "EN/FI/RU-käyttöliittymä + teeman vaihto",
      f5: "Vain TheMealDB (ei satunnaisia ei-kokkausideoita)"
    }
  },
  ru: {
    brand: "Приготовь что‑нибудь",
    language: "Язык",
    theme: "Тема",
    nav: { home: "Главная", pick: "Подбор рецепта", about: "О проекте" },
    common: { save: "В избранное", copy: "Копировать", share: "Поделиться" },
    home: {
      title: "Одна идея рецепта",
      subtitle: "Каждый клик — ровно одна кулинарная идея. Источник: TheMealDB.",
      get: "Получить рецепт",
      prompt: "Нажми «Получить рецепт».",
      latest: "Последние рецепты",
      favorites: "Избранное",
      clearFav: "Очистить избранное",
      exportFav: "Скачать избранное (TXT)",
      stats: "Статистика",
      ideasToday: "Идей сегодня: 0",
      favCount: "В избранном: 0",
      reset: "Сбросить статистику",
      upsell: "Нужно больше идей? Разблокируй списки за <strong>15 €</strong> — демо."
    },
    pick: {
      title: "Найти один рецепт",
      how: "Как пользоваться: выбери <em>категорию</em> или введи <em>ключевое слово</em> — и нажми Найти. Всегда выдаётся ровно один рецепт.",
      help: "Достаточно одного поля — категория или ключевое слово.",
      category: "Категория",
      keyword: "Ключевое слово",
      any: "(любая)",
      find: "Найти",
      clear: "Сбросить",
      none: "Не найдено. Попробуй другое слово или категорию."
    },
    prem: {
      legend: "Премиум: кухни мира (закрыто)",
      note: "Заплати <strong>15 €</strong>, чтобы открыть рецепты по странам (демо).",
      country: "Страна (кухня)",
      paywall: "<strong>Премиум-кухни</strong>: оплата 15 € — доступ к рецептам по странам. (демо)",
      upsell: "<strong>Много идей</strong>: за 15 € — длинные списки рецептов. (демо)"
    },
    about: {
      title: "О проекте",
      uni: "Университетский проект по курсу «Front End», выполненный студентом 3 курса Digital Business: Эмиль Токранов.",
      desc: "Сайт предлагает кулинарные идеи с помощью TheMealDB. Три HTML-страницы и общие CSS/JS. Если API тормозит, покажем локальную идею!",
      cta: "Открой страницу, нажми «Получить рецепт» — попробуй новое уже сегодня. 😌",
      features: "Возможности",
      f1: "Одна идея на клик (всегда)",
      f2: "Поиск по категории или слову",
      f3: "Избранное локально + экспорт TXT",
      f4: "Интерфейс EN/FI/RU + тёмная тема",
      f5: "Только TheMealDB (никаких некулинарных идей)"
    }
  }
};

function detectLang(){
  const nav = (navigator.language||'en').toLowerCase();
  if(nav.startsWith('fi')) return 'fi';
  if(nav.startsWith('ru')) return 'ru';
  return 'en';
}
function applyTranslations(lang){
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const path = el.getAttribute('data-i18n').split('.');
    let ref = dict;
    for(const p of path){ if(ref && typeof ref==='object'){ ref = ref[p]; } }
    if(typeof ref === 'string'){ el.innerHTML = ref; }
  });
  // counters
  const ideasToday = $('#ideasToday'); if(ideasToday){ const s=readStats(); const base=(dict.home.ideasToday.split(':')[0]); ideasToday.textContent = `${base}: ${s.count}`; }
  const favCount = $('#favCount'); if(favCount){ const list=JSON.parse(localStorage.getItem('fav_recipes')||'[]'); const base=(dict.home.favCount.split(':')[0]); favCount.textContent = `${base}: ${list.length}`; }
}

function setNav(){
  const t=$('.nav-toggle'), m=$('#nav-menu');
  if(t&&m){ t.addEventListener('click', ()=>{ const o=m.classList.toggle('open'); t.setAttribute('aria-expanded', String(o)); }); }
  const themeBtn = $('#themeToggle');
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');
      localStorage.setItem('theme_dark', String(isDark));
    });
    if(localStorage.getItem('theme_dark')==='true'){
      document.documentElement.classList.add('dark');
    }
  }
  const langBtn = $('#langToggle');
  if(langBtn){
    langBtn.addEventListener('click', ()=>{
      const order = ['en','fi','ru'];
      const current = localStorage.getItem('lang') || detectLang();
      const idx = order.indexOf(current);
      const next = order[(idx+1)%order.length];
      localStorage.setItem('lang', next);
      applyTranslations(next);
    });
  }
}

/* ---------- Helpers ---------- */
function readStats(){
  const k='recipes_stats_v1'; const s=JSON.parse(localStorage.getItem(k)||'{}');
  const d=new Date(); const key=`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
  if(s.date!==key) return {date:key, count:0};
  return s;
}
function writeStats(s){
  localStorage.setItem('recipes_stats_v1', JSON.stringify(s));
  const lang = localStorage.getItem('lang') || detectLang();
  const base = (translations[lang]||translations.en).home.ideasToday.split(':')[0];
  const el=$('#ideasToday'); if(el){ el.textContent = `${base}: ${s.count}`; }
}
function increaseIdeasToday(){ const s=readStats(); s.count+=1; writeStats(s); }

function saveHistoryText(txt){
  const key='recipes_history_v1';
  const list=JSON.parse(localStorage.getItem(key)||'[]');
  list.unshift({when:new Date().toISOString(), text:txt});
  localStorage.setItem(key, JSON.stringify(list.slice(0,5)));
  const ul=$('#historyList'); if(ul){ ul.innerHTML=list.map(x=>`<li>${x.text}</li>`).join(''); }
}
function saveFavorite(txt){
  const key='fav_recipes';
  const list=JSON.parse(localStorage.getItem(key)||'[]');
  if(!list.includes(txt)) list.unshift(txt);
  localStorage.setItem(key, JSON.stringify(list.slice(0,200)));
  renderFavorites();
}
function renderFavorites(){
  const ul=$('#favList'); if(!ul) return;
  const key='fav_recipes'; const list=JSON.parse(localStorage.getItem(key)||'[]');
  ul.innerHTML=list.map(x=>`<li>${x}</li>`).join('');
  const lang = localStorage.getItem('lang') || detectLang();
  const base = (translations[lang]||translations.en).home.favCount.split(':')[0];
  const favCount=$('#favCount'); if(favCount){ favCount.textContent = `${base}: ${list.length}`; }
}
function exportFavorites(){
  const list=JSON.parse(localStorage.getItem('fav_recipes')||'[]');
  const blob=new Blob([list.join('\\n')],{type:'text/plain'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='favorites.txt';
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}

/* ---------- Rendering recipe ---------- */
function mealToCard(meal){
  const name = meal.strMeal;
  const category = meal.strCategory || '';
  const area = meal.strArea || '';
  const img = meal.strMealThumb || '';
  const id = meal.idMeal;
  const ingredients = [];
  for(let i=1;i<=20;i++){
     const ing = meal[`strIngredient${i}`];
     const mea = meal[`strMeasure${i}`];
     if(ing && ing.trim()) ingredients.push(mea? `${ing} (${mea.trim()})` : ing);
  }
  const top = ingredients.slice(0,4).join(', ');
  const link = meal.strSource || meal.strYoutube || `https://www.themealdb.com/meal/${id}`;
  return `<div class="card activity" data-text="${name}">
    <h2>${name}</h2>
    ${img? `<img src="${img}" alt="${name}" style="width:100%;max-height:280px;object-fit:cover;border-radius:12px">` : ''}
    <div class="muted">${category ? `<span class="badge">${category}</span>`:''} ${area? `<span class="badge">${area}</span>`:''}</div>
    ${top? `<p><strong>Ingredients:</strong> ${top}</p>`:''}
    <div class="actions-row">
      <a class="btn" href="${link}" target="_blank" rel="noopener">See full recipe</a>
      <button class="btn tiny act-save" data-i18n="common.save">Save</button>
      <button class="btn tiny act-copy" data-i18n="common.copy">Copy</button>
      <button class="btn tiny act-share" data-i18n="common.share">Share</button>
    </div>
  </div>`;
}
function attachCardActions(root){
  root.querySelectorAll('.act-save').forEach(btn=>btn.addEventListener('click', e=>{
    const card = e.currentTarget.closest('.activity');
    if(card?.dataset.text) saveFavorite(card.dataset.text);
  }));
  root.querySelectorAll('.act-copy').forEach(btn=>btn.addEventListener('click', async e=>{
    const card = e.currentTarget.closest('.activity');
    if(card?.dataset.text){ try{ await navigator.clipboard.writeText(card.dataset.text); }catch{} }
  }));
  root.querySelectorAll('.act-share').forEach(btn=>btn.addEventListener('click', async e=>{
    const card = e.currentTarget.closest('.activity');
    const text = card?.dataset.text;
    if(!text) return;
    if(navigator.share){ try{ await navigator.share({title:'Recipe', text}); }catch{} }
    else { try{ await navigator.clipboard.writeText(text); }catch{} }
  }));
}

/* ---------- Home ---------- */
async function getRandomRecipe(){
  try{
    const j = await API.random();
    const meal = (j.meals||[])[0];
    return meal;
  }catch(_){
    // local fallback
    return { strMeal:'Tomato Omelette', strCategory:'Breakfast', strArea:'—', strMealThumb:'', idMeal:'local1',
      strIngredient1:'Eggs', strMeasure1:'2', strIngredient2:'Tomato', strIngredient3:'Salt', strIngredient4:'Oil' };
  }
}
function onHome(){
  const saved = localStorage.getItem('lang') || detectLang();
  applyTranslations(saved);

  const cardWrap=$('#activityCard');
  $('#randomBtn')?.addEventListener('click', async ()=>{
    cardWrap.setAttribute('aria-busy','true');
    const lang = localStorage.getItem('lang') || detectLang();
    const loading = `<p class="muted"><span class="spinner"></span>${(translations[lang]||translations.en).home.get}</p>`;
    cardWrap.innerHTML = loading;
    const meal = await getRandomRecipe();
    cardWrap.innerHTML = mealToCard(meal);
    attachCardActions(cardWrap);
    saveHistoryText(meal.strMeal);
    increaseIdeasToday();
    cardWrap.setAttribute('aria-busy','false');
  });

  $('#saveFav')?.addEventListener('click', ()=>{
    const txt = cardWrap.querySelector('.activity')?.dataset.text; if(txt) saveFavorite(txt);
  });
  $('#copyIdea')?.addEventListener('click', async ()=>{
    const txt = cardWrap.querySelector('.activity')?.dataset.text; if(txt){ try{ await navigator.clipboard.writeText(txt); }catch{} }
  });
  $('#shareIdea')?.addEventListener('click', async ()=>{
    const txt = cardWrap.querySelector('.activity')?.dataset.text;
    if(!txt) return; if(navigator.share){ try{ await navigator.share({title:'Recipe', text:txt}); }catch{} } else { try{ await navigator.clipboard.writeText(txt); }catch{} }
  });

  renderFavorites();
  const clearFav=$('#clearFav'); if(clearFav){ clearFav.addEventListener('click', ()=>{ localStorage.setItem('fav_recipes','[]'); renderFavorites(); }); }
  $('#exportFav')?.addEventListener('click', exportFavorites);
  writeStats(readStats());
  $('#resetStats')?.addEventListener('click', ()=>{ localStorage.setItem('recipes_stats_v1', JSON.stringify({date: new Date().toISOString().slice(0,10), count:0})); writeStats(readStats()); });
  // history render initial
  const hist=JSON.parse(localStorage.getItem('recipes_history_v1')||'[]');
  const ul=$('#historyList'); if(ul){ ul.innerHTML=hist.map(x=>`<li>${x.text}</li>`).join(''); }
}

/* ---------- Pick (single idea always) ---------- */
async function pickOneByCategory(cat){
  const q = await API.filterByCategory(cat); // returns list with id/name/thumb
  const list = q.meals || [];
  if(!list.length) return null;
  const one = list[Math.floor(Math.random()*list.length)];
  const detail = await API.lookup(one.idMeal);
  return (detail.meals||[])[0] || null;
}
async function pickOneByKeyword(kw){
  const q = await API.searchByKeyword(kw); // returns details list directly
  const list = q.meals || [];
  if(!list.length) return null;
  const one = list[Math.floor(Math.random()*list.length)];
  return one;
}
function onPick(){
  const saved = localStorage.getItem('lang') || detectLang();
  applyTranslations(saved);

  const form=$('#filters'), results=$('#results');
  if(!form||!results) return;
  $('#clearBtn').addEventListener('click', ()=>{ form.reset(); results.innerHTML=''; });

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    results.innerHTML = `<div class="card"><p class="muted"><span class="spinner"></span>Loading…</p></div>`;

    // premium cuisine paywall
    const cuisine = $('#cuisine')?.value || '';
    if(cuisine){
      const lang = localStorage.getItem('lang') || detectLang();
      results.innerHTML = `<div class="card"><p>${(translations[lang]||translations.en).prem.paywall}</p></div>
      <div class="card"><p>${(translations[lang]||translations.en).prem.upsell}</p></div>`;
      return;
    }

    const cat = $('#category').value;
    const kw = ($('#keyword')?.value || '').trim();
    let meal = null;

    try{
      if(kw){
        meal = await pickOneByKeyword(kw);
      }else if(cat){
        meal = await pickOneByCategory(cat);
      }else{
        meal = await getRandomRecipe();
      }
    }catch(_){ meal = null; }

    results.innerHTML='';
    const lang = localStorage.getItem('lang') || detectLang();
    if(!meal){
      results.innerHTML = `<div class="card"><p>${(translations[lang]||translations.en).pick.none}</p></div>`;
      results.insertAdjacentHTML('beforeend', `<div class="card"><p>${(translations[lang]||translations.en).prem.upsell}</p></div>`);
      return;
    }
    const html = mealToCard(meal);
    const holder = document.createElement('div'); holder.innerHTML = html;
    results.append(...holder.children);
    attachCardActions(results);
    saveHistoryText(meal.strMeal);
    increaseIdeasToday();
    results.insertAdjacentHTML('beforeend', `<div class="card"><p>${(translations[lang]||translations.en).prem.upsell}</p></div>`);
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', ()=>{
  setNav();
  const saved = localStorage.getItem('lang') || detectLang();
  applyTranslations(saved);
  if(location.pathname.endsWith('index.html') || location.pathname.endsWith('/') || location.pathname.split('/').pop()===''){
    onHome();
  }else if(location.pathname.endsWith('activities.html')){
    onPick();
  }
});
