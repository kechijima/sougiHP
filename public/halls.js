// 斎場検索：条件はURLにも反映（例: halls.html?area=osaka&type=both）
const form=document.getElementById('search'),items=[...document.querySelectorAll('.hall')];
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/ヶ/g,'ケ').replace(/\s+/g,' ').trim();
const text=new Map(items.map(i=>[i,norm(i.querySelector('.tags span:last-child').textContent+' '+i.querySelector('h3').textContent+' '+i.querySelector('dl').textContent)]));
const reset=document.getElementById('reset');
function apply(){
  const area=form.elements.area.value,type=form.elements.type.value,words=norm(form.elements.q.value).split(' ').filter(Boolean);
  let n=0;
  for(const i of items){
    const ok=(!area||i.dataset.area===area)&&(!type||i.dataset.type===type)&&words.every(w=>text.get(i).includes(w));
    i.hidden=!ok;n+=ok;
  }
  document.getElementById('n').textContent=n;
  document.getElementById('none').hidden=n>0;
  reset.hidden=!(area||type||words.length);
  const p=new URLSearchParams();
  if(area)p.set('area',area);if(type)p.set('type',type);if(words.length)p.set('q',form.elements.q.value.trim());
  history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash);
}
function load(){
  const p=new URLSearchParams(location.search);
  for(const k of ['area','type']){
    const v=p.get(k)||'';
    const r=[...form.elements[k]].find(x=>x.value===v)||form.elements[k][0];
    r.checked=true;
  }
  form.elements.q.value=p.get('q')||'';
  apply();
}
form.addEventListener('input',apply);
form.addEventListener('submit',e=>{e.preventDefault();apply()});
reset.addEventListener('click',()=>{form.reset();apply();form.elements.area[0].focus()});
load();
