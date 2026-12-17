/* Busca do site BKOS: um painel limpo, aberto pela lupa do topo (ou "/"), em todas as páginas.
   Duas respostas lado a lado: "No site" (necessidade, produtos, textos e páginas) e "Nesta página".
   Índice: /busca.json (gerado pelo Jekyll) + /catalogo/produtos.js e /catalogo/busca.js (carregados só ao abrir). */
(function(){
  var D=document,W=window,dados=null,carregando=null,aba='site',ref='tudo',ultimo='';
  function n(s){return (s||'').toString().normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
  function esc(s){return (s||'').toString().replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function ent(s){var t=D.createElement('textarea');t.innerHTML=s;return t.value}
  var STOP=' a o as os de da do das dos para pra pro com e em no na nos nas ao aos meu minha um uma que tenho tem ter quero estou esta muito pelo pela me sou ';

  /* ---------- painel ---------- */
  var bx=D.createElement('div');bx.className='bs';bx.hidden=true;bx.setAttribute('role','dialog');bx.setAttribute('aria-modal','true');bx.setAttribute('aria-label','Buscar no site');
  bx.innerHTML='<div class="bs-fundo" data-fecha></div><div class="bs-box">'+
    '<div class="bs-top"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>'+
    '<input type="search" id="bs-q" placeholder="O que você procura?" aria-label="Buscar no site" autocomplete="off" enterkeyhint="search"><button type="button" class="bs-x" data-fecha>Fechar</button></div>'+
    '<div class="bs-abas" role="tablist"><button type="button" role="tab" data-aba="site">No site <b></b></button><button type="button" role="tab" data-aba="pag">Nesta página <b></b></button></div>'+
    '<div class="bs-ref" role="group" aria-label="Refinar"><button type="button" data-ref="tudo">Tudo</button><button type="button" data-ref="prod">Produtos</button><button type="button" data-ref="txt">Textos e notícias</button><button type="button" data-ref="pag">Páginas</button></div>'+
    '<div class="bs-res" aria-live="polite"></div></div>';
  var q,res,abas,refs;
  function monta(){if(bx.parentNode)return;D.body.appendChild(bx);q=bx.querySelector('#bs-q');res=bx.querySelector('.bs-res');abas=bx.querySelectorAll('[data-aba]');refs=bx.querySelectorAll('[data-ref]');
    [].forEach.call(bx.querySelectorAll('[data-fecha]'),function(b){b.onclick=fecha});
    [].forEach.call(abas,function(b){b.onclick=function(){aba=b.getAttribute('data-aba');desenha()}});
    [].forEach.call(refs,function(b){b.onclick=function(){ref=b.getAttribute('data-ref');desenha()}});
    var t;q.addEventListener('input',function(){clearTimeout(t);t=setTimeout(desenha,120)});
    q.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=res.querySelector('a,[data-vai]');if(a){e.preventDefault();a.click()}}});
    res.addEventListener('click',function(e){var s=e.target.closest('[data-sug]');if(s){q.value=s.getAttribute('data-sug');desenha();q.focus();return}
      var v=e.target.closest('[data-vai]');if(v){fecha();marcaPagina(q.value,+v.getAttribute('data-vai'))}});
  }
  function abre(txt){monta();bx.hidden=false;D.documentElement.classList.add('bs-on');if(typeof txt==='string')q.value=txt;setTimeout(function(){q.focus();q.select()},30);carrega().then(desenha);desenha()}
  function fecha(){bx.hidden=true;D.documentElement.classList.remove('bs-on')}
  W.BKOSBUSCA={abre:abre};
  D.addEventListener('keydown',function(e){var tg=(e.target.tagName||'').toLowerCase();
    if(!bx.hidden&&e.key==='Escape'){fecha();return}
    if(bx.hidden&&((e.key==='/'&&tg!=='input'&&tg!=='textarea'&&tg!=='select')||(e.key==='k'&&(e.ctrlKey||e.metaKey)))){e.preventDefault();abre()}});
  D.addEventListener('click',function(e){var b=e.target.closest('[data-busca]');if(b){e.preventDefault();var i=b.tagName==='INPUT'?b:null;abre(i?i.value:undefined);if(i)i.blur()}});
  D.addEventListener('focusin',function(e){if(e.target.matches&&e.target.matches('input[data-busca]')){abre(e.target.value);e.target.blur()}});

  /* ---------- dados ---------- */
  function script(src){return new Promise(function(ok){var s=D.createElement('script');s.src=src;s.onload=s.onerror=ok;D.head.appendChild(s)})}
  function carrega(){if(dados)return Promise.resolve();if(carregando)return carregando;
    carregando=Promise.all([fetch('/busca.json').then(function(r){return r.json()}).catch(function(){return {docs:[]}}),W.CATALOGO?0:script('/catalogo/produtos.js'),W.BUSCA?0:script('/catalogo/busca.js'),W.FAMILIAS?0:script('/catalogo/familias.js')]).then(function(r){
      var docs=(r[0].docs||[]).filter(Boolean).map(function(d){var x=ent((d.x||'').replace(/\{[%{][\s\S]*?[%}]\}/g,' ')).replace(/\s+/g,' ').trim();return {t:ent(d.t||''),u:d.u,k:d.k,g:d.g,d:ent(d.d||''),i:d.i,x:x,_t:n(d.t),_d:n(d.d),_x:n(x)}});
      var C=W.CATALOGO||{produtos:[],cat:{}},B=W.BUSCA||{nec:[],ing:{},alias:{}},F=W.FAMILIAS||[];
      var ps=C.produtos.filter(function(p){return p.pub!==''}).map(function(p){var f=null;F.forEach(function(x){if(p.l===x.k||p.l.indexOf(x.k+' · ')===0)f=x});
        return {p:p,f:f,_t:n(p.n),_l:n(p.l),_r:n([p.r,p.tags,C.cat[p.cat]].join(' ')),ci:(B.ing&&B.ing[p.c])||p.ia||'',_i:n(((B.ing&&B.ing[p.c])||p.ia||'')+' '+((B.ext&&B.ext[p.c])||''))}});
      var LS=[];(B.nec||[]).forEach(function(x){x.s.forEach(function(s){LS.push({s:s,x:x})})});LS.sort(function(a,b){return b.s.length-a.s.length});
      dados={docs:docs,ps:ps,B:B,LS:LS,F:F};
    });return carregando}

  /* ---------- busca ---------- */
  function termos(v){var qn=' '+n(v).replace(/[^a-z0-9 \-]/g,' ').replace(/\s+/g,' ').trim()+' ',nec=null;
    if(dados)dados.LS.some(function(o){if(qn.indexOf(' '+o.s+' ')>=0||(o.s.indexOf(' ')<0&&qn.split(' ').some(function(w){return w.length>=5&&o.s.indexOf(w)===0}))){nec=o.x;return true}});
    var ws=qn.trim().split(' ').filter(function(w){return w.length>1&&STOP.indexOf(' '+w+' ')<0});
    return {ws:ws,nec:nec}}
  function variantes(w,T){var a=[w],al=dados&&dados.B.alias&&dados.B.alias[w];if(al)a=a.concat(al);
    if(T.nec&&T.nec.s.some(function(s){return s===w||(w.length>=5&&s.indexOf(w)===0)}))a=a.concat(T.nec.s);
    if(w.length>=6&&/s$/.test(w))a.push(w.slice(0,-1));return a}
  function acha(t,x){if(x.length>=4)return t.indexOf(x)>=0;return (' '+t+' ').replace(/[^a-z0-9]/g,' ').indexOf(' '+x+' ')>=0}
  function pontua(campos,T){var tot=0;for(var i=0;i<T.ws.length;i++){var vs=variantes(T.ws[i],T),m=0;
      campos.forEach(function(c){if(vs.some(function(x){return acha(c[0],x)}))m=Math.max(m,c[1])});if(!m)return 0;tot+=m}return tot}
  function trecho(txt,T,tam){var low=n(txt),pos=-1,len=0;T.ws.some(function(w){return variantes(w,T).some(function(x){var p=low.indexOf(x);if(p>=0){pos=p;len=x.length;return true}})});
    if(pos<0)return esc(txt.slice(0,tam))+(txt.length>tam?'…':'');var ini=Math.max(0,pos-Math.floor(tam/2.4)),fim=Math.min(txt.length,ini+tam);
    ini=ini?txt.lastIndexOf(' ',ini)+1||ini:0;var s=txt.slice(ini,fim);return (ini?'…':'')+destaca(s,T)+(fim<txt.length?'…':'')}
  function destaca(s,T){var low=n(s),mk=[];T.ws.forEach(function(w){variantes(w,T).forEach(function(x){if(x.length<3)return;var p=0;while((p=low.indexOf(x,p))>=0){mk.push([p,p+x.length]);p+=x.length}})});
    if(!mk.length)return esc(s);mk.sort(function(a,b){return a[0]-b[0]});var o='',at=0;mk.forEach(function(m){if(m[0]<at)return;o+=esc(s.slice(at,m[0]))+'<mark>'+esc(s.slice(m[0],m[1]))+'</mark>';at=m[1]});return o+esc(s.slice(at))}
  /* Atalhos para palavras amplas (Bruno 07/12): leva ao lugar certo antes da lista */
  var ATALHO=[
    {w:['oleo','oleos','oleoterapia','aromaterapia','essencial','essenciais'],t:'Óleos e aromaterapia',d:'Óleos essenciais e vegetais, protocolos e como usar em casa',u:'/aromaterapia/'},
    {w:['couro cabeludo','couro','escalpo'],t:'Couro cabeludo',d:'Cuidados para o couro cabeludo, organizados por família',u:'/catalogo/?q=couro+cabeludo#produtos'},
    {w:['cabelo','cabelos','fios','fio'],t:'Cabelo',d:'Escolha pela família ou pelo que o seu cabelo precisa',u:'/familias/'}];
  function atalho(v){var qn=' '+n(v).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()+' ';for(var i=0;i<ATALHO.length;i++)if(ATALHO[i].w.some(function(w){return qn.indexOf(' '+w+' ')>=0}))return ATALHO[i];return null}
  function noSite(v){var T=termos(v);if(!T.ws.length)return null;
    var ps=dados.ps.map(function(o){var s=pontua([[o._t,6],[o._l,5],[o._r,3],[o._i,2]],T);if(T.nec&&T.nec.c.indexOf(o.p.c)>=0)s+=8-Math.min(6,T.nec.c.indexOf(o.p.c)/3);var pc=s>0&&!pontua([[o._t,1],[o._l,1],[o._r,1]],T)&&pontua([[n(o.ci),1]],T)>0;return {o:o,s:s,pc:pc}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
    var aqui=location.pathname.replace(/index\.html$/,'');
    var ds=dados.docs.map(function(d){return {d:d,s:pontua([[d._t,6],[d._d,4],[d._x,1]],T)+(d.k==='Blog'?.5:0)}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
    var fs=(dados.F||[]).map(function(f){return {f:f,s:pontua([[n(f.t),6],[n(f.tx),2]],T)}}).filter(function(x){return x.s>0}).sort(function(a,b){return b.s-a.s});
    return {T:T,fs:fs,ps:ps,txt:ds.filter(function(x){return x.d.k!=='Página'}),pag:ds.filter(function(x){return x.d.k==='Página'&&x.d.u!==aqui})}}

  /* ---------- nesta página ---------- */
  var BLOCOS='main h1,main h2,main h3,main p,main li,main .card,main summary,main td,article h1,article h2,article p,article li';
  function blocosPagina(){var vistos=[];return [].filter.call(D.querySelectorAll(BLOCOS),function(el){if(el.closest('.bs,script,style,nav,.busca,[hidden]')||!el.offsetParent)return false;
      if(vistos.some(function(v){return v.contains(el)}))return false;var t=el.textContent.replace(/\s+/g,' ').trim();if(t.length<3)return false;vistos.push(el);return true})}
  function nestaPagina(v){var T=termos(v);if(!T.ws.length)return null;var bl=blocosPagina(),r=[];
    bl.forEach(function(el,i){var t=el.textContent.replace(/\s+/g,' ').trim();if(pontua([[n(t),1]],T))r.push({i:i,el:el,t:t})});
    return {T:T,r:r,bl:bl}}
  function marcaPagina(v,i){var P=nestaPagina(v);if(!P)return;var el=P.bl[i]||(P.r[0]&&P.r[0].el);if(!el)return;
    [].forEach.call(D.querySelectorAll('mark.bs-mk'),function(m){m.replaceWith(D.createTextNode(m.textContent))});
    var dt=el.closest('details');if(dt)dt.open=true;
    var tw=D.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],nd;while((nd=tw.nextNode()))nodes.push(nd);
    nodes.forEach(function(tn){var low=n(tn.nodeValue),hit=null;P.T.ws.some(function(w){return variantes(w,P.T).some(function(x){if(x.length<3)return;var p=low.indexOf(x);if(p>=0){hit=[p,x.length];return true}})});
      if(!hit)return;var r=D.createRange();r.setStart(tn,hit[0]);r.setEnd(tn,hit[0]+hit[1]);var m=D.createElement('mark');m.className='bs-mk';try{r.surroundContents(m)}catch(e){}});
    var hh=parseInt(getComputedStyle(D.documentElement).getPropertyValue('--hh'))||70;
    scrollTo({top:el.getBoundingClientRect().top+scrollY-hh-90,behavior:'smooth'});el.classList.add('bs-alvo');setTimeout(function(){el.classList.remove('bs-alvo')},2600)}

  /* ---------- desenho ---------- */
  var SUG=['Queda','Oleosidade','Caspa','Cachos','Frizz','Lavanda','Detox','Barba','Anvisa','Verão'];
  function vazio(){return '<div class="bs-vz"><p>Digite uma palavra, um problema ou um ingrediente. Mostramos o que temos nesta página e no restante do site.</p><div class="bs-sug">'+SUG.map(function(s){return '<button type="button" data-sug="'+s+'">'+s+'</button>'}).join('')+'</div></div>'}
  function link(u,v){return u+(u.indexOf('?')<0?'?':'&')+'b='+encodeURIComponent(v)}
  function desenha(){if(!res)return;var v=q.value.trim();
    [].forEach.call(abas,function(b){b.setAttribute('aria-selected',b.getAttribute('data-aba')===aba)});
    [].forEach.call(refs,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-ref')===ref)});
    bx.querySelector('.bs-ref').hidden=aba!=='site'||!v;
    if(!v){abas[0].querySelector('b').textContent='';abas[1].querySelector('b').textContent='';res.innerHTML=vazio();return}
    var P=nestaPagina(v);abas[1].querySelector('b').textContent=P?P.r.length:'';
    if(!dados){abas[0].querySelector('b').textContent='';if(aba==='site'){res.innerHTML='<p class="bs-load">Buscando…</p>';return}}
    var S=dados?noSite(v):null;if(S)abas[0].querySelector('b').textContent=S.ps.length+S.txt.length+S.pag.length;
    var h='';
    if(aba==='pag'){
      h=P&&P.r.length?'<ul class="bs-lista">'+P.r.slice(0,30).map(function(x){return '<li><button type="button" data-vai="'+x.i+'"><span>'+trecho(x.t,P.T,150)+'</span></button></li>'}).join('')+'</ul>':'<div class="bs-vz"><p>Nesta página, nada com “'+esc(v)+'”. Veja o que temos no site:</p><button type="button" class="bs-troca" data-aba-ir="site">Ver no site</button></div>';
    } else if(S){
      var T=S.T,tudo=ref==='tudo',lim=tudo?4:60;
      var AT=!T.nec&&atalho(v);if(AT&&tudo)h+='<a class="bs-nec" href="'+AT.u+'"><small>Comece por aqui</small><b>'+esc(AT.t)+'</b><span>'+esc(AT.d)+'</span></a>';
      if(T.nec&&(tudo||ref==='prod'))h+='<a class="bs-nec" href="/catalogo/?q='+encodeURIComponent(T.nec.s[0])+'#produtos"><small>Para a sua necessidade</small><b>'+esc(T.nec.t)+'</b><span>Ver os '+T.nec.c.length+' cuidados escolhidos pela nossa equipe</span></a>';
      if(T.nec&&(tudo||ref==='prod')){var cnt={};dados.ps.forEach(function(o){if(o.f&&T.nec.c.indexOf(o.p.c)>=0)cnt[o.f.s]=(cnt[o.f.s]||0)+1});var fam=(dados.F||[]).filter(function(f){return cnt[f.s]}).sort(function(a,b){return cnt[b.s]-cnt[a.s]}).slice(0,2);
        if(fam.length)h+='<p class="bs-ent">Entenda o porquê: '+fam.map(function(f){return '<a href="/familias/#'+f.s+'">família '+esc(f.t)+'</a>'}).join(' e ')+'</p>'}
      if(S.fs.length&&tudo&&!T.nec)h+='<section class="bs-g"><h3>Para entender</h3><ul class="bs-lista">'+S.fs.slice(0,2).map(function(x){return '<li><a href="/familias/#'+x.f.s+'"><small>Família</small><b>'+destaca(x.f.t,T)+'</b><span>'+trecho(x.f.tx,T,140)+'</span></a></li>'}).join('')+'</ul></section>';
      if(S.ps.length&&(tudo||ref==='prod'))h+='<section class="bs-g"><h3>Produtos <span>'+S.ps.length+'</span></h3><ul class="bs-ps">'+S.ps.slice(0,lim).map(function(x){var p=x.o.p;return '<li><a href="/catalogo/p/'+p.c+'/">'+(p.img?'<img src="'+esc(p.img)+'" alt="" loading="lazy" width="56" height="56">':'<i></i>')+'<span><b>'+destaca(p.n,T)+'</b><small>'+esc(x.o.f?x.o.f.t:p.l)+' · '+esc(p.pf)+'</small>'+(x.pc?'<em class="bs-ci">Na composição: '+trecho(x.o.ci,T,70)+'</em>':'')+'</span></a></li>'}).join('')+'</ul>'+(tudo&&S.ps.length>lim?'<button type="button" class="bs-mais" data-ref-ir="prod">Ver os '+S.ps.length+' produtos</button>':'')+'</section>';
      if(S.txt.length&&(tudo||ref==='txt'))h+='<section class="bs-g"><h3>Textos e notícias <span>'+S.txt.length+'</span></h3><ul class="bs-lista">'+S.txt.slice(0,lim).map(function(x){var d=x.d;return '<li><a href="'+esc(link(d.u,v))+'"><small>'+esc(d.k)+(d.g?' · '+esc(d.g):'')+'</small><b>'+destaca(d.t,T)+'</b><span>'+trecho(d.x,T,140)+'</span></a></li>'}).join('')+'</ul>'+(tudo&&S.txt.length>lim?'<button type="button" class="bs-mais" data-ref-ir="txt">Ver os '+S.txt.length+' textos</button>':'')+'</section>';
      if(S.pag.length&&(tudo||ref==='pag'))h+='<section class="bs-g"><h3>Páginas <span>'+S.pag.length+'</span></h3><ul class="bs-lista">'+S.pag.slice(0,lim).map(function(x){var d=x.d;return '<li><a href="'+esc(link(d.u,v))+'"><b>'+esc(d.t)+'</b><span>'+trecho(d.x,T,140)+'</span></a></li>'}).join('')+'</ul>'+(tudo&&S.pag.length>lim?'<button type="button" class="bs-mais" data-ref-ir="pag">Ver as '+S.pag.length+' páginas</button>':'')+'</section>';
      if(!h)h='<div class="bs-vz"><p>Para “'+esc(v)+'”, tente outra palavra, como um problema (queda, frizz) ou um ingrediente (lavanda). Se preferir, nossa equipe ajuda pelo <a href="https://wa.me/5577988129822?text='+encodeURIComponent('Olá! Procurei no site por: '+v)+'" target="_blank" rel="noopener">WhatsApp</a>.</p></div>';
    }
    res.innerHTML=h;
    [].forEach.call(res.querySelectorAll('[data-ref-ir]'),function(b){b.onclick=function(){ref=b.getAttribute('data-ref-ir');desenha();res.scrollTop=0}});
    [].forEach.call(res.querySelectorAll('[data-aba-ir]'),function(b){b.onclick=function(){aba='site';desenha()}});
    [].forEach.call(res.querySelectorAll('a'),function(a){a.addEventListener('click',fecha)});
  }

  /* ---------- chegada de um resultado (?b=termo): destaca o trecho na página ---------- */
  var pede=new URLSearchParams(location.search).get('busca');if(pede)addEventListener('load',function(){abre(pede)});
  var chegou=new URLSearchParams(location.search).get('b');
  if(chegou)addEventListener('load',function(){setTimeout(function(){carrega().then(function(){marcaPagina(chegou)})},250)});
})();
