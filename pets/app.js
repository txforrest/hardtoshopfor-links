'use strict';
(() => {
 const el = id => document.getElementById(id);
 const cards = [...document.querySelectorAll('#results .card')];
 const chips = [...el('filters').querySelectorAll('button')];
 const key = 'hts-saved-pets-v1';
 let category = '', savedOnly = false, saved = new Set();
 try { const stored = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(stored)) saved = new Set(stored.filter(id => typeof id === 'string')); } catch {}
 function render() {
   const q = el('search').value.trim().toLowerCase();
   const budget = el('budget').value;
   let count = 0;
   cards.forEach(card => {
     const id = card.dataset.id;
     const match = (!category || card.dataset.category === category) && (!budget || card.dataset.budget === budget) &&
       (!q || q.split(/\s+/).every(word => card.dataset.search.includes(word))) && (!savedOnly || saved.has(id));
     card.hidden = !match; if (match) count++;
     const save = card.querySelector('.save');
     const isSaved = saved.has(id);
     save.textContent = isSaved ? '♥ Saved — remove' : '♡ Save this idea';
     save.setAttribute('aria-pressed', String(isSaved));
   });
   chips.forEach(chip => {
     const active = chip.dataset.category === category;
     chip.classList.toggle('active', active);
     chip.setAttribute('aria-pressed', String(active));
   });
   el('savedOnly').textContent = savedOnly ? 'View all ideas' : 'View saved ideas';
   el('savedOnly').setAttribute('aria-pressed', String(savedOnly));
   const categoryName = category ? chips.find(c => c.dataset.category === category)?.textContent : 'All categories';
   el('count').textContent = count + ' thoughtful idea' + (count === 1 ? '' : 's') + (savedOnly ? ' saved' : '') + ' · ' + categoryName;
   el('no-results').hidden = count !== 0;
 }
 chips.forEach(chip => chip.addEventListener('click', () => { category = chip.dataset.category; render(); }));
 document.querySelectorAll('[data-pick]').forEach(link => link.addEventListener('click', () => {
   category = link.dataset.pick; savedOnly = false; el('search').value = ''; el('budget').value = ''; render();
 }));
 cards.forEach(card => card.querySelector('.save').addEventListener('click', () => {
   const id = card.dataset.id; if (saved.has(id)) saved.delete(id); else saved.add(id);
   try { localStorage.setItem(key, JSON.stringify([...saved])); } catch {}
   render();
 }));
 el('search').addEventListener('input', render);
 el('budget').addEventListener('change', render);
 el('savedOnly').addEventListener('click', () => { savedOnly = !savedOnly; render(); });
 el('reset').addEventListener('click', () => { category = ''; savedOnly = false; el('search').value = ''; el('budget').value = ''; render(); el('search').focus(); });
 render();
})();
