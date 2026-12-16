const theme = document.querySelector('#theme');
function applyTheme(light) { document.body.classList.toggle('light', light); theme.textContent = light ? '☾' : '☀'; theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode'); }
try { applyTheme(localStorage.getItem('portfolio-theme') === 'light'); } catch {}
theme.addEventListener('click', () => { const light = !document.body.classList.contains('light'); applyTheme(light); try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch {} });
const menu = document.querySelector('#menu'); const links = document.querySelector('#links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(links.classList.toggle('open')));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button=>{button.setAttribute('aria-pressed',String(button.classList.contains('active')));button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;});});});
const words=['Engineering student','Technology enthusiast','Curious problem solver','Learning by building'];
const typing=document.querySelector('#typing');let word=0,letter=0,erasing=false;
function type(){typing.textContent=words[word].slice(0,letter);if(!erasing&&letter===words[word].length){erasing=true;setTimeout(type,1600);return;}if(erasing&&letter===0){erasing=false;word=(word+1)%words.length;}letter+=erasing?-1:1;setTimeout(type,erasing?40:85);}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)type();
document.querySelector('#year').textContent=new Date().getFullYear();
