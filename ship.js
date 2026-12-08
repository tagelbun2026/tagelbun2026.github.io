/* delivery place selector for the homepage */
(function(){
var st=document.createElement('style');st.textContent="\n/* ---- اختيار مكان التوصيل ---- */\n.ship-pick{margin:0 0 12px}\n.ship-pick .ship-lbl{display:block;font-size:.95rem;font-weight:700;color:var(--brown);margin:0 0 10px;text-align:center}\n.ship-sel{width:100%;padding:14px 12px;border:1px solid var(--line);border-radius:12px;background:#fff;font:inherit;font-size:1rem;color:var(--brown);box-shadow:0 2px 8px rgba(58,34,3,.05)}\n.ship-sel:focus{outline:2px solid var(--gold);outline-offset:1px}\n.ship-out{margin:10px 0 0;font-size:.95rem;line-height:1.85;font-weight:700;color:var(--brown);text-align:center}\n.ship-out.is-idle{font-weight:400;color:var(--muted)}\n.ship-cov{margin:6px 0 0;font-size:.85rem;line-height:1.75;color:var(--muted);text-align:center}\n.ship-cov:empty{display:none}\n";document.head.appendChild(st);
(function(){
  var G=[
    {v:'shohadaa',n:'الشهداء',p:null,c:''},
    {v:'menoufia',n:'المنوفية',p:65,c:'شبين الكوم وكل مدن ومراكز المنوفية ما عدا الشهداء.'},
    {v:'delta',n:'القاهرة والدلتا',p:75,c:'القاهرة، الجيزة، القليوبية، الإسكندرية، البحيرة، الغربية، كفر الشيخ، الشرقية، دمياط، الدقهلية.'},
    {v:'canal',n:'القناة',p:90,c:'الإسماعيلية، السويس، بورسعيد.'},
    {v:'north',n:'شمال الصعيد',p:105,c:'الفيوم، بني سويف، المنيا، أسيوط.'},
    {v:'south',n:'جنوب الصعيد',p:120,c:'سوهاج، قنا، أسوان، الأقصر، البحر الأحمر.'},
    {v:'west',n:'مطروح وسيناء',p:130,c:'مطروح، الوادي الجديد، شمال سيناء، جنوب سيناء.'}
  ];
  var cur='';
  function byV(v){for(var i=0;i<G.length;i++){if(G[i].v===v)return G[i];}return null;}
  function opt(g){return g.p?(g.n+' — '+g.p+' جنيه'):(g.n+' — توصيل عادي');}
  function line(g){
    if(!g) return 'اختار مكان التوصيل الأول عشان يظهر الشحن.';
    if(!g.p) return 'توصيل عادي في الشهداء.';
    return 'الشحن '+g.p+' جنيه — عن طريق البريد المصري (وصلها)، لأول كيلو. وكل كيلو زيادة +7 جنيه.';
  }
  function apply(a){
    var h=a.getAttribute('href')||'';
    var i=h.indexOf('text='); if(i<0) return;
    var base=decodeURIComponent(h.slice(i+5));
    var k=base.indexOf(' — التوصيل: ');
    if(k>-1) base=base.slice(0,k);
    var g=byV(cur);
    if(g) base+=' — التوصيل: '+g.n+(g.p?' (الشحن '+g.p+' جنيه)':'');
    a.setAttribute('href','https://wa.me/201503345193?text='+encodeURIComponent(base));
  }
  function refresh(){
    var g=byV(cur);
    document.querySelectorAll('.ship-pick').forEach(function(w){
      w.querySelector('.ship-sel').value=cur||'';
      var o=w.querySelector('.ship-out');
      o.textContent=line(g);
      o.className='ship-out'+(g?'':' is-idle');
      w.querySelector('.ship-cov').textContent=(g&&g.c)?('بتشمل: '+g.c):'';
    });
    document.querySelectorAll('a.opt-btn').forEach(apply);
  }
  document.querySelectorAll('.ship-box').forEach(function(box,n){
    if(box.querySelector('.ship-pick')) return;
    var wrap=document.createElement('div'); wrap.className='ship-pick';
    var lab=document.createElement('label'); lab.className='ship-lbl'; lab.setAttribute('for','ship-'+n); lab.textContent='محتاج التوصيل فين؟';
    var sel=document.createElement('select'); sel.className='ship-sel'; sel.id='ship-'+n;
    var ph=document.createElement('option'); ph.value=''; ph.textContent='اختار المكان'; sel.appendChild(ph);
    G.forEach(function(g){ var o=document.createElement('option'); o.value=g.v; o.textContent=opt(g); sel.appendChild(o); });
    var out=document.createElement('p'); out.className='ship-out is-idle';
    var cov=document.createElement('p'); cov.className='ship-cov';
    wrap.appendChild(lab); wrap.appendChild(sel); wrap.appendChild(out); wrap.appendChild(cov);
    box.insertBefore(wrap, box.firstChild);
  });
  document.addEventListener('change',function(e){ if(e.target&&e.target.className==='ship-sel'){ cur=e.target.value; refresh(); } });
  refresh();
})();
})();
