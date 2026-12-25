// LINE公式アカウントの友だち追加URL（例: https://lin.ee/xxxxxxx）を入れると、全てのLINEボタンに反映されます
const LINE_URL='';
if(LINE_URL){
  document.querySelectorAll('.js-line').forEach(a=>{a.href=LINE_URL;a.target='_blank';a.rel='noopener'});
  document.querySelector('.js-line-note')?.remove();
}
const b=document.querySelector('.menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'閉じる':'メニュー'};
b.onclick=()=>set(!n.classList.contains('open'));
n.onclick=e=>{if(e.target.closest('a'))set(false)};
