/* Carrinho BKOS: monta o pedido no navegador e envia à equipe BKOS; pagamento e entrega combinados com o cliente. */
(function(){
  var C=window.CATALOGO;if(!C)return;
  var P={};C.produtos.forEach(function(p){P[p.c]=p});
    var URL_PEDIDO='https://script.google.com/macros/s/AKfycbzD7rZcSSmKH3MBd-gjvV1Dg6F3xd753_DT6oD0l8nA5PwquNi-kUkK3ngD_Zx8tEZF/exec';
  var K='bkos_carrinho_v1',cart={};
  try{cart=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){cart={}}
  Object.keys(cart).forEach(function(c){if(!P[c])delete cart[c]});
  function salva(){try{localStorage.setItem(K,JSON.stringify(cart))}catch(e){}}
  function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function itens(){return Object.keys(cart).map(function(c){return {p:P[c],q:cart[c]}})}
  function qtd(){return itens().reduce(function(s,i){return s+i.q},0)}
  function total(){return itens().reduce(function(s,i){return s+i.p.p*i.q},0)}

  var css=document.createElement('style');css.textContent=
  '.cx-fab{position:fixed;right:16px;bottom:84px;z-index:30;display:flex;align-items:center;gap:8px;background:var(--sage);color:var(--card);border:0;border-radius:999px;padding:12px 18px;font:inherit;font-weight:500;box-shadow:var(--shadow);cursor:pointer}'+
  '.cx-fab[hidden]{display:none}.cx-fab b{background:var(--card);color:var(--sage);border-radius:99px;min-width:24px;padding:0 6px;font-size:.85rem}'+
  '.cx-bg{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:40}.cx-bg[hidden],.cx[hidden]{display:none}'+
  '.cx{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);background:var(--bg);z-index:41;display:flex;flex-direction:column;box-shadow:var(--shadow)}'+
  '.cx-h{display:flex;justify-content:space-between;align-items:center;padding:16px;border-bottom:1px solid var(--line)}.cx-h h2{margin:0;font-family:var(--display);font-weight:500;font-size:1.6rem}'+
  '.cx-x{font:inherit;font-size:1.4rem;background:none;border:0;color:var(--ink);cursor:pointer;min-width:44px;min-height:44px}'+
  '.cx-b{flex:1;overflow:auto;padding:12px 16px}.cx-i{display:grid;grid-template-columns:52px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}'+
  '.cx-i img{width:52px;height:52px;object-fit:contain;background:#fff;border-radius:8px}.cx-i .n{font-size:.92rem;line-height:1.3}.cx-i .v{font-size:.85rem;color:var(--muted)}'+
  '.cx-q{display:flex;align-items:center;gap:4px}.cx-q button{width:34px;height:34px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}.cx-q span{min-width:22px;text-align:center}'+
  '.cx-t{display:flex;justify-content:space-between;font-weight:600;font-size:1.1rem;margin:14px 0 2px}.cx-t+small{color:var(--muted);font-size:.8rem}'+
  '.cx-bn+small{color:var(--muted);font-size:.8rem}.cx-bn{margin-top:8px}.cx-l{display:flex;justify-content:space-between;font-size:.92rem;color:var(--sage);margin-top:8px}.cx-tf{margin-top:6px;font-size:1.2rem}.cx-cb{background:var(--sage-soft);border-radius:12px;padding:10px 12px;font-size:.88rem;margin:8px 0 4px}'+
  '.cx-sub{font-family:var(--body);font-size:.95rem;font-weight:600;margin:18px 0 4px}.cx-nota{font-size:.85rem;color:var(--muted);margin:0}.cx-chk{display:flex!important;gap:10px;align-items:center;color:var(--ink)!important;font-size:.92rem!important;margin-top:12px!important}.cx-chk input{width:20px!important;height:20px;accent-color:var(--sage)}'+
  '.cx-dica{font-size:.84rem;color:var(--sage);margin:4px 0 8px}.cx-n2{color:var(--muted);font-size:.9rem}.cx-mais{display:block;width:100%;background:none;border:0;font:inherit;font-size:.9rem;color:var(--ink);margin-top:10px;cursor:pointer;min-height:36px}.cx-f .pill{display:block;text-align:center;text-decoration:none}.cx-aviso{background:var(--sage-soft);border-radius:12px;padding:10px 12px;font-size:.88rem;margin:14px 0}'+
  '.cx label{display:block;font-size:.85rem;color:var(--muted);margin:10px 0 4px}.cx input,.cx select,.cx textarea{width:100%;font:inherit;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}'+
  '.cx-f{padding:12px 16px;border-top:1px solid var(--line)}.cx-f .pill{width:100%}.cx-err{color:#b3261e;font-size:.88rem;margin:8px 0 0}'+
  '.cx-vazio{color:var(--muted);text-align:center;padding:30px 0}.cx-ok{text-align:center;padding:20px 4px}.cx-ok h3{font-family:var(--display);font-size:1.6rem;font-weight:500;margin:0 0 8px}'+
  '.fam{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-top:22px;background:var(--card)}.fam h2{margin-top:0!important}'+
  '.fam ul{list-style:none;padding:0;margin:6px 0}.fam li{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:5px 0;border-bottom:1px dashed var(--line);font-size:.92rem}'+
  '.fam li a{color:var(--ink);text-decoration:none}.fam li .ad{flex:none}.fam .tot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px}'+
  '.ad{font:inherit;font-size:.85rem;border:1px solid var(--sage);color:var(--sage);background:transparent;border-radius:99px;padding:6px 12px;min-height:36px;cursor:pointer;white-space:nowrap}.ad.on{background:var(--sage);color:var(--card)}'+
  '.ix-lin .ad{padding:2px 10px;min-height:28px;font-size:.78rem}.ix-fam{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 0 10px;font-size:.85rem}';
  document.head.appendChild(css);

  var fab=document.createElement('button');fab.className='cx-fab';fab.type='button';fab.hidden=true;
  fab.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.8L20 8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>Meu pedido <b id="cx-n">0</b>';
  var bg=document.createElement('div');bg.className='cx-bg';bg.hidden=true;
  var box=document.createElement('aside');box.className='cx';box.hidden=true;box.setAttribute('aria-label','Meu pedido');
  document.body.appendChild(fab);document.body.appendChild(bg);document.body.appendChild(box);

  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}
  function atualiza(){
    var n=qtd();fab.hidden=!n||/\/(cadastro|finalizar)\//.test(location.pathname);document.getElementById('cx-n').textContent=n;
    [].forEach.call(document.querySelectorAll('[data-add]'),function(b){
      var cs=b.getAttribute('data-add').split(','),tem=cs.every(function(c){return cart[c]});
      b.classList.toggle('on',tem);if(!b.dataset.txt)b.dataset.txt=b.textContent;b.textContent=tem?(b.dataset.txt==='+'?'✓':'✓ No pedido'):b.dataset.txt;
    });
    if(!box.hidden&&!box.querySelector('.cx-ok'))desenha();
    try{document.dispatchEvent(new CustomEvent('bkos:carrinho'))}catch(e){}
  }
  function add(cs){cs.forEach(function(c){if(P[c])cart[c]=Math.max(cart[c]||0,1)});salva();atualiza();toast(cs.length>1?'Família adicionada ao seu pedido':'Adicionado ao seu pedido')}
  function desenha(){
    var it=itens(),PRO0=window.BKOSPRO,K2=contas();
    var lista=it.length?it.map(function(i){return '<div class="cx-i"><img src="'+(i.p.img||'/img/simbolo.png')+'" alt=""><div><div class="n">'+esc(i.p.n)+'</div><div class="v">'+i.p.pf+' cada</div></div>'+
      '<div class="cx-q"><button type="button" data-m="'+i.p.c+'" aria-label="Menos">−</button><span>'+i.q+'</span><button type="button" data-p="'+i.p.c+'" aria-label="Mais">+</button></div></div>'}).join(''):'<p class="cx-vazio">Escolha seus produtos: toque em "Adicionar" ou em "Adicionar família".</p>';
    var resumo=it.length?'<div class="cx-t"><span>Total</span><span>'+brl(total())+'</span></div>'+
      (PRO0?'<small>Preço profissional de compra (tabela BKOS), pedido em nome de '+esc(PRO0.nome)+'.</small>':
      '<p class="cx-dica">No Pix ou boleto, 4% de desconto. Você escolhe na hora do pagamento.</p><div class="cx-cb"><b>Super Cashback 2%:</b> '+brl(K2.cb)+' de crédito para a sua próxima compra.</div>')+
      '<p class="cx-nota">Frete grátis na Bahia a partir de R$ 350. Abaixo disso, combinamos o envio com você.</p>':'';
    box.innerHTML='<div class="cx-h"><div><h2>Meu pedido</h2><span class="cx-n2">'+qtd()+(qtd()===1?' item':' itens')+'</span></div><button class="cx-x" type="button" aria-label="Fechar">×</button></div><div class="cx-b">'+lista+resumo+'</div>'+
      (it.length?'<div class="cx-f"><a class="pill" id="cx-fin" href="/finalizar/">Finalizar compra</a><button class="cx-mais" type="button" data-fecha>Continuar escolhendo</button></div>':'');
  }
  function pag(){var p=ent().pag;return p==='cartao'?'cartao':'pix'}
  function contas(){var t=total(),pix=pag()==='pix',d=pix&&!window.BKOSPRO?Math.round(t*4)/100:0,f=t-d;return {t:t,d:d,f:f,cb:Math.round(t*2)/100}}
  function ent(){try{return JSON.parse(localStorage.getItem(K+'_ent')||'{}')||{}}catch(e){return {}}}
  function salvaEnt(o){var E=ent();Object.keys(o).forEach(function(k){E[k]=o[k]});try{localStorage.setItem(K+'_ent',JSON.stringify(E))}catch(e){}}
  function obs(){var E=ent(),forma=E.pag==='cartao'?'cartão de crédito (link de pagamento)':(E.pag==='boleto'?'boleto à vista (4% de desconto)':'Pix (4% de desconto)');
    return ['Entrega: '+(E.onde==='outro'?'em outro local: '+(E.local||'(endereço a combinar)'):'no endereço do cadastro'),E.urg?'URGENTE (combinar frete de motoboy)':'',E.obs?'Obs.: '+E.obs:'',window.BKOSPRO?'':'Pagamento: '+forma].filter(String).join(' | ')}
  function abre(){desenha();bg.hidden=box.hidden=false;document.body.style.overflow='hidden'}
  function fecha(){bg.hidden=box.hidden=true;document.body.style.overflow=''}
  function enviar(doc,whats,honey){
    var d={form:'pedido',doc:doc,whats:whats,obs:obs(),site_web:honey||'',
      itens:itens().map(function(i){return {c:i.p.c,n:i.p.n,q:i.q,p:i.p.p}}),total:Math.round(total()*100)/100,pag:pag(),pagina:location.href};
    var PRO=window.BKOSPRO;if(PRO){d.doc=PRO.doc;d.whats=PRO.whats;d.pro=PRO.token}
    var ctl=window.AbortController?new AbortController():null;var t=setTimeout(function(){if(ctl)ctl.abort()},25000);
    return fetch(URL_PEDIDO,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json()}).then(function(j){clearTimeout(t);if(j&&j.ok&&j.pedido){cart={};salva();try{localStorage.removeItem(K+'_ent')}catch(e){}atualiza()}return j},function(e){clearTimeout(t);throw e});
  }
  document.addEventListener('click',function(ev){
    var a=ev.target.closest('[data-add]');if(a){ev.preventDefault();var cs=a.getAttribute('data-add').split(',');if(a.classList.contains('on')&&cs.length===1){abre();return}add(cs);return}
    if(ev.target.closest('.cx-fab')||ev.target.closest('[data-carrinho]')){abre();return}
    if(ev.target===bg||ev.target.closest('.cx-x')||ev.target.closest('[data-fecha]')){fecha();return}
    var m=ev.target.closest('[data-m]'),p=ev.target.closest('[data-p]');
    if(m){var c=m.getAttribute('data-m');cart[c]--;if(cart[c]<1)delete cart[c];salva();atualiza();return}
    if(p){var c2=p.getAttribute('data-p');cart[c2]=Math.min(99,cart[c2]+1);salva();atualiza();return}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)fecha()});
  window.BKOSCART={add:add,abre:abre,atualiza:atualiza,brl:brl,esc:esc,itens:itens,qtd:qtd,total:total,obs:obs,pag:pag,contas:contas,ent:ent,salvaEnt:salvaEnt,enviar:enviar,limpa:function(){cart={};salva();try{localStorage.removeItem(K+'_ent')}catch(e){}atualiza()}};
  atualiza();
})();
