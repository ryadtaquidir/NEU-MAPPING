const form = document.querySelector('#lookup');
const field = form.elements.room;
const results = document.querySelector('#results');
const entries = [['Eğitim Sarayı', 'Faculty of Education', '4 floors'], ...rooms];
const normalize = s => s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[^a-z0-9]/g,'');
function suggest(){
  const q = normalize(field.value);
  results.replaceChildren();
  results.hidden = !field.value.trim();
  if(results.hidden) return;
  const matches = q ? entries.filter(([code,name])=>normalize(code).includes(q)||normalize(name).includes(q)) : [];
  matches.sort((a,b)=>Number(normalize(b[0])===q)-Number(normalize(a[0])===q));
  for (const entry of matches) {
    const [code,name,floor] = entry;
    const link = document.createElement('a');
    link.href = 'egitim-sarayi.html' + (entry===entries[0]?'':'?room='+encodeURIComponent(code));
    const label = document.createElement('strong');
    label.textContent = code;
    link.append(label, name+' · '+floor);
    results.append(link);
  }
  if(!matches.length) results.textContent = 'No match found. Try Eğitim Sarayı or ES-1-D03.';
}
field.oninput = field.onfocus = suggest;
form.onsubmit = e => {
  e.preventDefault();
  suggest();
  results.querySelector('a')?.click();
};
form.onkeydown = e => {
  if(e.key==='Escape'){field.focus();results.hidden=true}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    if(results.hidden) suggest();
    const next = e.key==='ArrowDown' ? (e.target===field ? results.firstElementChild : e.target.nextElementSibling) : e.target.previousElementSibling;
    if(next?.matches('a'))next.focus();else field.focus();
  }
};
document.addEventListener('pointerdown', e=>{if(!form.contains(e.target)) results.hidden=true});
form.onfocusout = e=>{if(!form.contains(e.relatedTarget)) results.hidden=true};
