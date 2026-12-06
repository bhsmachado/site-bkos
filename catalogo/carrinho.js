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
  '.cx-aviso{background:var(--sage-soft);border-radius:12px;padding:10px 12px;font-size:.88rem;margin:14px 0}'+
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
    var n=qtd();fab.hidden=!n||/\/cadastro\//.test(location.pathname);document.getElementById('cx-n').textContent=n;
    [].forEach.call(document.querySelectorAll('[data-add]'),function(b){
      var cs=b.getAttribute('data-add').split(','),tem=cs.every(function(c){return cart[c]});
      b.classList.toggle('on',tem);if(!b.dataset.txt)b.dataset.txt=b.textContent;b.textContent=tem?(b.dataset.txt==='+'?'✓':'✓ No pedido'):b.dataset.txt;
    });
    if(!box.hidden&&!box.querySelector('.cx-ok'))desenha();
  }
  function add(cs){cs.forEach(function(c){if(P[c])cart[c]=Math.max(cart[c]||0,1)});salva();atualiza();toast(cs.length>1?'Família adicionada ao seu pedido':'Adicionado ao seu pedido')}
  function desenha(){
    var it=itens(),E=ent();
    var lista=it.length?it.map(function(i){return '<div class="cx-i"><img src="'+(i.p.img||'/img/simbolo.png')+'" alt=""><div><div class="n">'+esc(i.p.n)+'</div><div class="v">'+i.p.pf+' cada</div></div>'+
      '<div class="cx-q"><button type="button" data-m="'+i.p.c+'" aria-label="Menos">−</button><span>'+i.q+'</span><button type="button" data-p="'+i.p.c+'" aria-label="Mais">+</button></div></div>'}).join(''):'<p class="cx-vazio">Escolha seus produtos: toque em "Adicionar" ou em "Adicionar família".</p>';
    var K2=contas(),PRO0=window.BKOSPRO;
    var benef=PRO0?'':'<div class="cx-bn"><label for="cx-pag">Como prefere pagar?</label><select id="cx-pag"><option value="pix">Pix ou boleto: 4% de desconto</option><option value="cartao"'+(pag()==='cartao'?' selected':'')+'>Cartão de crédito</option></select>'+
      (K2.d?'<div class="cx-l"><span>Desconto de 4% no Pix ou boleto</span><span>− '+brl(K2.d)+'</span></div>':'')+
      '<div class="cx-t cx-tf"><span>Você paga</span><span>'+brl(K2.f)+'</span></div>'+
      '<div class="cx-cb"><b>Super Cashback 2%:</b> '+brl(K2.cb)+' de crédito para a sua próxima compra.</div></div>';
    var form=it.length?'<div class="cx-t"><span>'+(PRO0?'Total':'Subtotal')+'</span><span>'+brl(total())+'</span></div>'+benef+'<small>'+(window.BKOSPRO?'Preço profissional de compra (tabela BKOS), pedido em nome de '+esc(window.BKOSPRO.nome)+'.':'Preço sugerido ao público (tabela Grandha). É profissional? Nossa equipe prepara seu orçamento com o preço profissional.')+'</small>'+
      '<h3 class="cx-sub">Entrega</h3><p class="cx-nota">Somos uma loja virtual: entregamos direto para você, no endereço do seu cadastro ou no local que você escolher.</p>'+
      '<label for="cx-onde">Onde entregar</label><select id="cx-onde"><option value="cad">No endereço do meu cadastro</option><option value="outro"'+(E.onde==='outro'?' selected':'')+'>Em outro local</option></select>'+
      '<div id="cx-lw"'+(E.onde==='outro'?'':' hidden')+'><label for="cx-local">Endereço de entrega</label><textarea id="cx-local" rows="2" placeholder="Rua, número, bairro, cidade e um ponto de referência">'+esc(E.local||'')+'</textarea></div>'+
      '<label class="cx-chk"><input type="checkbox" id="cx-urg"'+(E.urg?' checked':'')+'> Preciso com urgência (combinamos a entrega expressa com você)</label>'+
      '<label for="cx-obs">Observação (opcional)</label><textarea id="cx-obs" rows="2" placeholder="Ex.: melhor horário para receber, dúvida sobre algum produto...">'+esc(E.obs||'')+'</textarea>'+
      '<p class="cx-aviso"><b>Simples assim:</b> você toca em Comprar, confirma seus dados e nós recebemos seu pedido na hora. Chamamos você no WhatsApp para combinar pagamento e entrega, tiramos suas dúvidas e mandamos o material para o seu cuidado em casa.</p>'+
      '<div id="cx-ja" hidden><p style="margin:14px 0 0;font-weight:500">Que bom ter você de volta! Só para eu achar o seu cadastro:</p>'+
      '<label for="cx-doc">CPF ou CNPJ do cadastro</label><input id="cx-doc" inputmode="numeric" autocomplete="off">'+
      '<label for="cx-wa">WhatsApp com DDD</label><input id="cx-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="(77) 9 9999-9999">'+
      '<input id="cx-site" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"></div>':'';
    box.innerHTML='<div class="cx-h"><h2>Meu pedido</h2><button class="cx-x" type="button" aria-label="Fechar">×</button></div><div class="cx-b">'+lista+form+'<p class="cx-err" id="cx-err"></p></div>'+
      (it.length?'<div class="cx-f" id="cx-f1"><button class="pill" type="button" id="cx-comprar">Comprar</button></div>'+
        '<div class="cx-f" id="cx-f2" hidden><a class="pill" id="cx-novo" href="/cadastro/?pedido=1">Primeira compra: confirmar meus dados</a><button class="pill ghost" type="button" id="cx-tenho" style="margin-top:8px">Já tenho cadastro na BKOS</button></div>'+
        '<div class="cx-f" id="cx-f3" hidden><button class="pill" type="button" id="cx-env">Finalizar pedido</button></div>':'');
    try{var s=JSON.parse(localStorage.getItem(K+'_dados')||'{}');['doc','wa'].forEach(function(k){var e=document.getElementById('cx-'+k);if(e&&s[k])e.value=s[k]})}catch(e){}
  }
  function pag(){return ent().pag==='cartao'?'cartao':'pix'}
  function contas(){var t=total(),pix=pag()==='pix',d=pix?Math.round(t*4)/100:0,f=t-d;return {t:t,d:d,f:f,cb:Math.round(f*2)/100}}
  function ent(){try{return JSON.parse(localStorage.getItem(K+'_ent')||'{}')||{}}catch(e){return {}}}
  function obs(){var E=ent();return ['Entrega: '+(E.onde==='outro'?'em outro local: '+(E.local||'(endereço a combinar)'):'no endereço do cadastro'),E.urg?'URGENTE (combinar frete de motoboy)':'',E.obs?'Obs.: '+E.obs:'',window.BKOSPRO?'':'Pagamento: '+(pag()==='pix'?'Pix ou boleto (4% de desconto)':'cartão de crédito')].filter(String).join(' | ')}
  function abre(){desenha();bg.hidden=box.hidden=false;document.body.style.overflow='hidden'}
  function fecha(){bg.hidden=box.hidden=true;document.body.style.overflow=''}
  function guardaObs(){var u=document.getElementById('cx-urg');if(!document.getElementById('cx-onde'))return;try{localStorage.setItem(K+'_ent',JSON.stringify({onde:v('cx-onde'),local:v('cx-local'),urg:!!(u&&u.checked),obs:v('cx-obs'),pag:v('cx-pag')||ent().pag||'pix'}))}catch(e){}var lw=document.getElementById('cx-lw');if(lw)lw.hidden=v('cx-onde')!=='outro'}
  function v(id){var e=document.getElementById(id);return e?e.value.trim():''}
  function envia(){
    var err=document.getElementById('cx-err'),d={form:'pedido',doc:v('cx-doc'),whats:v('cx-wa'),obs:(guardaObs(),obs()),site_web:v('cx-site'),
      itens:itens().map(function(i){return {c:i.p.c,n:i.p.n,q:i.q,p:i.p.p}}),total:Math.round(total()*100)/100,pag:pag(),pagina:location.href};
    var PRO=window.BKOSPRO;
    if(PRO){d.doc=PRO.doc;d.whats=PRO.whats;d.pro=PRO.token}else{
    var nd=d.doc.replace(/\D/g,'');if(nd.length!==11&&nd.length!==14){err.textContent='Escreva o CPF (11 números) ou o CNPJ (14 números) do seu cadastro.';return}
    if(d.whats.replace(/\D/g,'').length<10){err.textContent='Escreva o WhatsApp com DDD.';return}
    try{localStorage.setItem(K+'_dados',JSON.stringify({doc:d.doc,wa:d.whats}))}catch(e){}}
    if(d.site_web)return;
    var b=document.getElementById('cx-env');b.disabled=true;b.textContent='Enviando...';err.textContent='';
    var ctl=window.AbortController?new AbortController():null;var t=setTimeout(function(){if(ctl)ctl.abort()},25000);
    fetch(URL_PEDIDO,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json()}).then(function(j){clearTimeout(t);
        if(j&&j.ok&&j.pedido){
          cart={};salva();try{localStorage.removeItem(K+'_ent')}catch(e){}atualiza();
          box.querySelector('.cx-b').innerHTML='<div class="cx-ok"><h3>Pedido recebido!</h3><p>Pedido <b>'+esc(j.pedido)+'</b>'+(j.nome?' em nome de '+esc(j.nome):'')+'. Nossa equipe já recebeu e vai chamar você no WhatsApp '+esc(d.whats)+' para combinar pagamento e entrega.</p><p><a class="pill ghost" href="/catalogo/">Voltar ao catálogo</a></p></div>';
          ['cx-f1','cx-f2','cx-f3'].forEach(function(id){var x=document.getElementById(id);if(x)x.remove()});
        }else if(j&&j.erro==='sessao'&&PRO){PRO.sai();
        }else if(j&&j.erro==='cadastro'){
          b.disabled=false;b.textContent='Finalizar pedido';
          err.innerHTML='Vamos confirmar seus dados rapidinho? <a href="/cadastro/?pedido=1" style="color:inherit">Toque aqui</a>: seu pedido fica guardado e segue junto.';
        }else throw 0;
      })
      .catch(function(){clearTimeout(t);b.disabled=false;b.textContent='Tentar de novo';err.textContent='A internet oscilou. Seu pedido está guardado: toque de novo para enviar. Se preferir, nossa equipe atende você no (77) 98812-9822.'});
  }
  document.addEventListener('click',function(ev){
    var a=ev.target.closest('[data-add]');if(a){ev.preventDefault();var cs=a.getAttribute('data-add').split(',');if(a.classList.contains('on')&&cs.length===1){abre();return}add(cs);return}
    if(ev.target.closest('.cx-fab')||ev.target.closest('[data-carrinho]')){abre();return}
    if(ev.target===bg||ev.target.closest('.cx-x')){fecha();return}
    var m=ev.target.closest('[data-m]'),p=ev.target.closest('[data-p]');
    if(m){var c=m.getAttribute('data-m');cart[c]--;if(cart[c]<1)delete cart[c];salva();atualiza();return}
    if(p){var c2=p.getAttribute('data-p');cart[c2]=Math.min(99,cart[c2]+1);salva();atualiza();return}
    if(ev.target.closest('#cx-env'))envia();
    if(ev.target.closest('#cx-comprar')){document.getElementById('cx-f1').hidden=true;document.getElementById(window.BKOSPRO?'cx-f3':'cx-f2').hidden=false;guardaObs();return}
    if(ev.target.closest('#cx-novo')){guardaObs();return}
    if(ev.target.closest('#cx-tenho')){document.getElementById('cx-f2').hidden=true;document.getElementById('cx-f3').hidden=false;document.getElementById('cx-ja').hidden=false;document.getElementById('cx-doc').focus();return}
  });
  document.addEventListener('input',function(e){if(e.target&&/^cx-(obs|local|onde|urg)$/.test(e.target.id))guardaObs()});
  document.addEventListener('change',function(e){if(e.target&&e.target.id==='cx-pag'){guardaObs();desenha()}});
  document.addEventListener('change',function(e){if(e.target&&/^cx-(onde|urg)$/.test(e.target.id))guardaObs()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)fecha()});
  window.BKOSCART={add:add,abre:abre,atualiza:atualiza,brl:brl,itens:itens,total:total,obs:obs,pag:pag,contas:contas,limpa:function(){cart={};salva();try{localStorage.removeItem(K+'_ent')}catch(e){}atualiza()}};
  atualiza();
})();
