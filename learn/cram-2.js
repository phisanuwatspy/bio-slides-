/* ★ สรุปกันตาย — short must-know list per chapter (Explore topic)
   CRAM.render(el, D, {accent, key})   D = {g:[[groupTitle, [[key, answer], …], warn?], …]}
   auto-renders every <div data-crs="sNN" data-cr-accent="#…"> */
(function(){
  var CSS=`
.cr{--cra:var(--cr,#6a4fb3);--crt:color-mix(in srgb,var(--cra) 78%,currentColor);--crs:color-mix(in srgb,var(--cra) 9%,transparent);--crl:color-mix(in srgb,currentColor 14%,transparent);display:grid;gap:14px;max-width:820px;margin:0 auto;padding:4px 0 8px;line-height:1.6;text-align:left}
.cr *{box-sizing:border-box}
.cr-h{display:flex;gap:14px;align-items:center}
.cr-n{flex:0 0 auto;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:22px;color:var(--crt);background:var(--crs);border:1.5px solid var(--cra)}
.cr-e{display:block;font-size:13px;font-weight:600;letter-spacing:.03em;color:var(--crt)}
.cr-h h2{margin:2px 0 0;font-size:clamp(20px,3.4vw,26px);line-height:1.35;font-weight:700}
.cr-sub{margin:0;font-size:14px;opacity:.78}
.cr-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.cr-btn{font:inherit;font-size:14px;font-weight:600;cursor:pointer;border-radius:999px;padding:8px 16px;min-height:40px;border:1.5px solid var(--crl);background:transparent;color:var(--crt)}
.cr-btn[aria-pressed=true]{background:color-mix(in srgb,var(--cra) 88%,#000);border-color:var(--cra);color:#fff}
.cr-sc{margin-left:auto;font-size:14px;font-weight:600;color:var(--crt)}
.cr-g{border:1px solid var(--crl);border-radius:16px;overflow:hidden}
.cr-g.warn{border-color:color-mix(in srgb,#C2410C 45%,transparent)}
.cr-gt{margin:0;padding:10px 14px;font-size:15px;font-weight:700;color:var(--crt);background:var(--crs)}
.cr-g.warn .cr-gt{color:color-mix(in srgb,#C2410C 80%,currentColor);background:color-mix(in srgb,#C2410C 8%,transparent)}
.cr-r{display:grid;grid-template-columns:minmax(0,1fr) 40px;align-items:center;gap:6px;border-top:1px solid var(--crl);padding:8px 8px 8px 14px}
.cr-r:first-of-type{border-top:0}
.cr-t{min-width:0;cursor:default;overflow-wrap:anywhere}
.cr-k{font-weight:700;margin-right:6px}
.cr-a{font-size:15px}
.cr.hide .cr-t{cursor:pointer}
.cr.hide .cr-r:not(.open) .cr-a{color:transparent;background:color-mix(in srgb,var(--cra) 16%,transparent);border-radius:6px;user-select:none}
.cr-ck{width:36px;height:36px;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--cra) 45%,transparent);background:transparent;color:color-mix(in srgb,var(--cra) 35%,transparent);font-size:18px;font-weight:700;cursor:pointer;display:grid;place-items:center;padding:0}
.cr-r.ok .cr-ck{background:var(--cra);border-color:var(--cra);color:#fff}
.cr-r.ok .cr-k{color:var(--crt)}
.cr-ck:focus-visible,.cr-btn:focus-visible,.cr-t:focus-visible{outline:2px solid var(--cra);outline-offset:2px}
.cr-foot{margin:0;font-size:12.5px;opacity:.72}
@media (max-width:480px){.cr-r{padding-left:12px}.cr-a{font-size:14.5px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var ls={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  function addCss(){if(document.getElementById('cr-css'))return;var s=document.createElement('style');s.id='cr-css';s.textContent=CSS;document.head.appendChild(s)}
  function render(el,D,o){
    o=o||{};addCss();var key='bio-cram2-'+(o.key||'x'),ok=ls.get(key)||{},hide=!!ls.get(key+'-hide'),n=0;
    var h='<div class="cr'+(hide?' hide':'')+'"'+(o.accent?' style="--cr:'+o.accent+'"':'')+'>'+
      '<header class="cr-h"><span class="cr-n" aria-hidden="true">★</span><div><span class="cr-e">ก่อนสอบ · อ่าน 15 นาที</span><h2>สรุปกันตาย</h2></div></header>'+
      '<p class="cr-sub">จุดที่ชีทเน้นและเป็นแกนของบท แตะ ✓ ข้อที่จำได้ · กด "ปิดคำตอบ" เพื่อทดสอบตัวเอง</p>'+
      '<div class="cr-bar"><button type="button" class="cr-btn" data-cr="hide" aria-pressed="'+hide+'">ปิดคำตอบ</button><button type="button" class="cr-btn" data-cr="todo" aria-pressed="false">เฉพาะที่ยังไม่ได้</button><button type="button" class="cr-btn" data-cr="reset">ล้าง ✓</button><span class="cr-sc" aria-live="polite"></span></div>'+
      D.g.map(function(g){return '<div class="cr-g'+(g[2]?' warn':'')+'" role="group"><div class="cr-gt" role="heading" aria-level="3">'+esc(g[0])+'</div>'+g[1].map(function(r){n++;var id=esc(g[0]+'|'+r[0]);
        return '<div class="cr-r'+(ok[id]?' ok':'')+'" data-id="'+id+'"><div class="cr-t" tabindex="0"><span class="cr-k">'+esc(r[0])+'</span><span class="cr-a">'+esc(r[1])+'</span></div><button type="button" class="cr-ck" aria-label="จำได้" aria-pressed="'+!!ok[id]+'">✓</button></div>'}).join('')+'</div>'}).join('')+
      '<p class="cr-foot">คัดจากเนื้อหาในชีทของบทนี้ เป็นจุดที่ออกบ่อย ไม่ใช่ข้อสอบจริง</p></div>';
    el.innerHTML=h;
    var root=el.querySelector('.cr'),rows=[].slice.call(root.querySelectorAll('.cr-r')),sc=root.querySelector('.cr-sc'),todo=false;
    function upd(){var c=rows.filter(function(r){return r.classList.contains('ok')}).length;sc.textContent='จำได้ '+c+' / '+rows.length;
      rows.forEach(function(r){r.hidden=todo&&r.classList.contains('ok')});
      [].forEach.call(root.querySelectorAll('.cr-g'),function(g){g.hidden=todo&&!g.querySelector('.cr-r:not([hidden])')})}
    root.addEventListener('click',function(e){
      var b=e.target.closest('[data-cr]');
      if(b){var a=b.getAttribute('data-cr');
        if(a==='hide'){hide=!hide;root.classList.toggle('hide',hide);b.setAttribute('aria-pressed',hide);rows.forEach(function(r){r.classList.remove('open')});ls.set(key+'-hide',hide)}
        else if(a==='todo'){todo=!todo;b.setAttribute('aria-pressed',todo)}
        else if(a==='reset'){ok={};ls.set(key,ok);rows.forEach(function(r){r.classList.remove('ok');r.querySelector('.cr-ck').setAttribute('aria-pressed','false')})}
        upd();return}
      var ck=e.target.closest('.cr-ck');
      if(ck){var r=ck.parentNode,id=r.getAttribute('data-id'),on=!r.classList.contains('ok');r.classList.toggle('ok',on);ck.setAttribute('aria-pressed',on);if(on)ok[id]=1;else delete ok[id];ls.set(key,ok);upd();return}
      var t=e.target.closest('.cr-t');if(t&&hide)t.parentNode.classList.toggle('open');
    });
    root.addEventListener('keydown',function(e){var t=e.target.closest('.cr-t');if(t&&hide&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.parentNode.classList.toggle('open')}});
    upd();
  }
  window.CRAM={render:render};
  function auto(){[].forEach.call(document.querySelectorAll('[data-crs]'),function(el){var k=el.getAttribute('data-crs'),D=window.CRD&&window.CRD[k];if(!D||el.firstChild)return;render(el,D,{accent:el.getAttribute('data-cr-accent'),key:k})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();
})();
