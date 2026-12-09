/* "หัวข้อนี้บอกอะไร" box at the top of every Explore topic.
   <script src="intro-1.js" data-ch="sNN"></script>  ·  data in window.IXD[sNN][topicId] = [goal, picture, link] */
(function(){
  var me=document.currentScript,CH=me&&me.getAttribute('data-ch');if(!CH)return;
  var ACC={s07:'#2F62AE',s08:'#B36A12',s09:'#0F766E',s10:'#2B5BD7',s11:'#7A3FA0',s12:'#4A3591',s13:'#16735F'};
  /* where each topic lives in that chapter's page */
  var FIND={
    s07:function(id){return document.querySelector('#panel-lab section#'+id)||document.getElementById(id)},
    s08:function(id){return document.getElementById(id)},
    s09:function(id){return document.getElementById(id)},
    s10:function(id){return document.getElementById('v-'+id)},
    s11:function(id){return document.querySelector('.view[data-view="'+id+'"]')},
    s12:function(id){return document.querySelector('#labView .view[data-lab="'+id+'"]')},
    s13:function(id){return document.querySelector('#labView .view[data-lab="'+id+'"]')}
  };
  var CSS=`
.ix{--ixa:var(--ix,#7a5);display:grid;gap:0;margin:12px 0 18px;border:1px solid color-mix(in srgb,var(--ixa) 28%,transparent);border-left:4px solid var(--ixa);border-radius:14px;background:color-mix(in srgb,var(--ixa) 5%,transparent);overflow:hidden;text-align:left;line-height:1.6}
.ix *{box-sizing:border-box}
.ix-r{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;align-items:baseline;padding:10px 16px;border-top:1px solid color-mix(in srgb,var(--ixa) 14%,transparent)}
.ix-r:first-child{border-top:0}
.ix-k{font-size:13px;font-weight:700;letter-spacing:.01em;color:color-mix(in srgb,var(--ixa) 85%,#000)}
.ix-t{margin:0;font-size:15.5px;overflow-wrap:anywhere}
.ix-r.goal .ix-t{font-weight:600}
@media (max-width:560px){.ix-r{grid-template-columns:1fr;gap:2px;padding:9px 13px}.ix-t{font-size:15px}}
`;
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function box(d){var el=document.createElement('div');el.className='ix';el.setAttribute('role','note');el.style.setProperty('--ix',ACC[CH]||'#7a5');
    el.innerHTML='<div class="ix-r goal"><span class="ix-k">หัวข้อนี้บอกอะไร</span><p class="ix-t">'+esc(d[0])+'</p></div>'+
      '<div class="ix-r"><span class="ix-k">นึกภาพแบบนี้</span><p class="ix-t">'+esc(d[1])+'</p></div>'+
      (d[2]?'<div class="ix-r"><span class="ix-k">เชื่อมกับ</span><p class="ix-t">'+esc(d[2])+'</p></div>':'');return el}
  /* put the box right after the topic's own heading block */
  function place(sec,el){
    var root=sec.querySelector(':scope > .wrap')||sec;
    var h=root.querySelector(':scope > .sec-head, :scope > header.sec-h, :scope > .head, :scope > .vh');
    if(!h){var p=root.querySelector(':scope > p.intro')||root.querySelector(':scope > h2');h=p}
    if(h){var nx=h.nextElementSibling;if(CH==='s08'&&nx&&nx.classList&&nx.classList.contains('intro'))h=nx;h.insertAdjacentElement('afterend',el)}
    else root.insertBefore(el,root.firstChild);
  }
  function apply(){var D=window.IXD&&window.IXD[CH];if(!D)return;
    Object.keys(D).forEach(function(id){var s=FIND[CH](id);if(!s||s.querySelector(':scope .ix[data-ix]'))return;var b=box(D[id]);b.setAttribute('data-ix',id);place(s,b)})}
  function init(){
    var st=document.createElement('style');st.id='ix-css';st.textContent=CSS;document.head.appendChild(st);
    apply();
    var lv=document.getElementById('labView');
    if(lv&&window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(apply,0)}).observe(lv,{childList:true})}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
