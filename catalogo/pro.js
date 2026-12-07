/* Área do profissional BKOS: salão com CNPJ/MEI aprovado entra com um código enviado ao e-mail do cadastro.
   A tabela de salão vem do Apps Script só depois do código certo e fica guardada neste aparelho por 30 dias.
   Nenhum preço profissional fica escrito neste arquivo nem no site. Carregar ANTES de carrinho.js. */
(function(){
  var URL_MOTOR='https://script.google.com/macros/s/AKfycbzD7rZcSSmKH3MBd-gjvV1Dg6F3xd753_DT6oD0l8nA5PwquNi-kUkK3ngD_Zx8tEZF/exec';
  var K='bkos_pro_v1',C=window.CATALOGO;if(!C)return;
  function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function le(){try{var s=JSON.parse(localStorage.getItem(K)||'null');return s&&s.exp>Date.now()&&s.tabela?s:null}catch(e){return null}}
  function grava(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
  function sai(){try{localStorage.removeItem(K)}catch(e){}location.reload()}
  function post(d){return fetch(URL_MOTOR,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)}).then(function(r){return r.json()})}

  var S=le();
  if(S){
    var P={};C.produtos.forEach(function(p){P[p.c]=p});
    S.tabela.forEach(function(t){
      var p=P[t.c];
      if(!p){p={c:t.c,n:t.n,l:t.l,cat:t.cat,img:t.img,r:t.r,tags:''};C.produtos.push(p);P[t.c]=p}
      p.pub=p.pf||'';p.p=t.compra;p.pf=brl(t.compra);p.pv=t.venda;p.so=t.venda==null;p.apl=t.apl||0;
    });
    var cat={pro:'Uso profissional'};Object.keys(C.cat).forEach(function(k){cat[k]=C.cat[k]});C.cat=cat;
    window.BKOSPRO={nome:S.nome,resp:S.resp,doc:S.doc,whats:S.whats,token:S.token,sai:sai};
    // atualiza a tabela em segundo plano (preço novo, cadastro recusado)
    post({form:'pro_tabela',token:S.token}).then(function(j){if(j&&j.ok){j.exp=S.exp;grava(j)}else if(j&&j.erro==='sessao')sai()}).catch(function(){});
  }

  var css=document.createElement('style');css.textContent=
  '.pro-bar{background:#2E3438;color:#fff;font-size:.88rem}.pro-bar .wrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-block:8px}'+
  '.pro-bar b{font-weight:600}.pro-bar span{opacity:.9}.pro-bar button{margin-left:auto;font:inherit;font-size:.82rem;background:none;border:1px solid rgba(255,255,255,.6);color:#fff;border-radius:99px;padding:4px 12px;cursor:pointer}'+
  '.pro-btn{font:inherit;font-size:.82rem;border:1px solid var(--ink);background:transparent;color:var(--ink);border-radius:99px;padding:5px 14px;cursor:pointer;white-space:nowrap}'+
  '.pro-btn:hover{background:var(--ink);color:var(--card)}'+
  '.pro-m{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}.pro-m[hidden]{display:none}'+
  '.pro-c{background:var(--bg);border-radius:20px;max-width:420px;width:100%;padding:24px 22px;box-shadow:var(--shadow);position:relative}'+
  '.pro-c h2{font-family:var(--display);font-weight:500;font-size:1.7rem;margin:0 0 6px}.pro-c p{margin:0 0 12px;color:var(--muted);font-size:.95rem}'+
  '.pro-c label{display:block;font-size:.85rem;color:var(--muted);margin:8px 0 4px}.pro-c input{width:100%;font:inherit;font-size:1.1rem;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)}'+
  '.pro-c #pro-cod{letter-spacing:8px;text-align:center;font-size:1.5rem}.pro-c .pill{width:100%;margin-top:14px}.pro-c .pro-x{position:absolute;top:8px;right:10px;font-size:1.4rem;background:none;border:0;cursor:pointer;color:var(--ink);min-width:44px;min-height:44px}'+
  '.pro-c .pro-e{color:#b3261e;font-size:.9rem;margin-top:10px}.pro-c .pro-e a{color:inherit}.pro-c .pro-ok{color:var(--sage)}'+
  '.card .pe .pr{white-space:nowrap}.card .pv{font-size:.78rem;color:var(--muted);margin-top:2px}.card .pr small{display:block;font-size:.66rem;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:500}'+
  '.pro-bar .tabs{display:flex;gap:6px;flex-wrap:wrap}.pro-bar .tabs button{margin:0;border-color:rgba(255,255,255,.35)}.pro-bar .tabs button.on{background:#fff;color:#2E3438;border-color:#fff}.pro-bar .pro-sai{margin-left:auto}'+
  '.pro-t .pro-c{max-width:560px;max-height:88vh;overflow:auto}.pro-t ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}'+
  '.pro-t li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}.pro-t li b{display:block;font-weight:500;margin-bottom:8px}'+
  '.pro-t li div{display:flex;gap:8px;flex-wrap:wrap}.pro-t li button{font:inherit;font-size:.85rem;border-radius:99px;padding:7px 14px;cursor:pointer;border:1px solid var(--sage);background:var(--sage);color:#fff;min-height:40px}'+
  '.pro-t li button.sec{background:transparent;color:var(--sage)}.pro-t li button:disabled{opacity:.6;cursor:wait}'+
  '.preco .pro-ca{display:block;margin-top:8px;color:var(--sage);font-size:.95rem}.preco .pro-ca b{font-size:1.15rem;display:inline}.pro-nt{display:block;font-size:.74rem;color:var(--muted);margin:4px 0 0;line-height:1.35}p.pro-nt{padding-block:8px 0}.card .ca{font-size:.76rem;color:var(--sage);margin-top:2px}'+
  '.pro-g{background:var(--card);border:1px solid var(--line);border-left:4px solid #2E3438;border-radius:16px;padding:16px 18px;margin:18px 0}.pro-g-t{font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}'+
  '.pd-info .pro-g h2{font-family:var(--display);font-weight:500;font-size:1.4rem;margin:4px 0 6px;letter-spacing:0;text-transform:none;color:var(--ink)}.pro-k li span{white-space:nowrap}.pro-g p{margin:0 0 10px;color:var(--ink)}'+
  '.pro-k{border-top:1px solid var(--line);padding-top:10px;margin-top:10px}.pro-k small{display:block;color:var(--muted);margin:2px 0 6px}.pro-k ul{list-style:none;margin:0;padding:0;font-size:.9rem}'+
  '.pro-k li{display:flex;justify-content:space-between;gap:10px;padding:3px 0}.pro-kt{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px}'+
  '.pro-kt .ad,.pro-mt{font:inherit;font-size:.88rem;border-radius:99px;padding:8px 16px;cursor:pointer;border:1px solid #2E3438;background:#2E3438;color:#fff}.pro-mt{background:transparent;color:var(--ink);margin-top:12px}'+
  '.card .ft .so{position:absolute;top:10px;right:10px;font-size:.7rem;background:#2E3438;color:#fff;padding:2px 9px;border-radius:99px}';
  document.head.appendChild(css);

  var m=document.createElement('div');m.className='pro-m';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','pro-h');
  m.innerHTML='<div class="pro-c"><button class="pro-x" type="button" aria-label="Fechar">×</button><h2 id="pro-h">Área do profissional</h2>'+
    '<div id="pro-1"><p>Para quem tem acesso profissional liberado pela nossa equipe: veja o preço de compra, os itens profissionais e faça seu pedido.</p>'+
    '<label for="pro-doc">CNPJ, MEI ou CPF do cadastro</label><input id="pro-doc" inputmode="numeric" autocomplete="off" placeholder="Digite só os números">'+
    '<button class="pill" type="button" id="pro-env">Receber código no e-mail</button><p style="font-size:.8rem;margin:10px 0 0">Acesso só por código no e-mail do cadastro, em conexão criptografada. <a href="/privacidade/" style="color:var(--sage)">Privacidade</a></p></div>'+
    '<div id="pro-2" hidden><p id="pro-msg"></p><label for="pro-cod">Código de 6 números</label><input id="pro-cod" inputmode="numeric" autocomplete="one-time-code" maxlength="6">'+
    '<button class="pill" type="button" id="pro-ent">Entrar</button><p style="margin-top:10px;font-size:.85rem"><a href="#" id="pro-novo" style="color:var(--sage)">Pedir outro código</a></p></div>'+
    '<p class="pro-e" id="pro-e" aria-live="polite"></p></div>';
  document.body.appendChild(m);
  var $=function(id){return document.getElementById(id)},doc=$('pro-doc');
  doc.addEventListener('input',function(){var d=doc.value.replace(/\D/g,'').slice(0,14),o='',f=d.length>11?'##.###.###/####-##':'###.###.###-##',k=0;for(var x=0;x<f.length&&k<d.length;x++)o+=f[x]==='#'?d[k++]:f[x];doc.value=o});
  var ERR={cnpj:'Confira os números: CNPJ tem 14 e CPF tem 11.',sem_cadastro:'Para entrar, faça primeiro o seu cadastro. <a href="/cadastro/">Fazer cadastro</a>',
    aguardando:'Seu acesso profissional está em conferência pela nossa equipe. Assim que for liberado, você recebe um e-mail e entra aqui com o mesmo número.',
    espera:'Já mandamos vários códigos. Use o último que chegou ou tente de novo daqui a 1 hora.',codigo:'Esse código é diferente do que enviamos. Confira o e-mail.',
    expirou:'O código venceu. Toque em "Pedir outro código".'};
  function erro(j){$('pro-e').innerHTML=ERR[j&&j.erro]||'A internet oscilou. Tente de novo em instantes.'}
  function abre(){m.hidden=false;$('pro-e').textContent='';setTimeout(function(){doc.focus()},50)}
  function fecha(){m.hidden=true}
  function pede(){var d=doc.value.replace(/\D/g,'');if(d.length!==14&&d.length!==11){erro({erro:'cnpj'});return}
    var b=$('pro-env');b.disabled=true;b.textContent='Enviando...';$('pro-e').textContent='';
    post({form:'pro_codigo',doc:d}).then(function(j){b.disabled=false;b.textContent='Receber código no e-mail';
      if(!j.ok){erro(j);return}
      $('pro-1').hidden=true;$('pro-2').hidden=false;$('pro-msg').textContent='Enviamos um código para '+j.email+'. Ele vale por 10 minutos.';setTimeout(function(){$('pro-cod').focus()},50);
    }).catch(function(){b.disabled=false;b.textContent='Receber código no e-mail';erro()})}
  function entra(){var c=$('pro-cod').value.replace(/\D/g,'');if(c.length!==6){erro({erro:'codigo'});return}
    var b=$('pro-ent');b.disabled=true;b.textContent='Entrando...';
    post({form:'pro_entrar',doc:doc.value.replace(/\D/g,''),codigo:c}).then(function(j){
      if(!j.ok){b.disabled=false;b.textContent='Entrar';erro(j);return}
      grava(j);location.reload();
    }).catch(function(){b.disabled=false;b.textContent='Entrar';erro()})}
  m.addEventListener('click',function(e){if(e.target===m||e.target.closest('.pro-x'))fecha();if(e.target.id==='pro-env')pede();if(e.target.id==='pro-ent')entra();
    if(e.target.id==='pro-novo'){e.preventDefault();$('pro-2').hidden=true;$('pro-1').hidden=false;$('pro-cod').value='';pede()}});
  m.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();if(!$('pro-1').hidden)pede();else entra()}if(e.key==='Escape')fecha()});
  document.addEventListener('click',function(e){if(e.target.closest('[data-pro]')){e.preventDefault();abre()}});
  if(location.hash==='#profissional'&&!S)abre();          // porta "Sou profissional" da home

  var NOTA='Tabela de referência Grandha. Dependendo da sua metodologia de uso, você pode alcançar mais aplicações.';
  // Gancho de venda (07/12/2026): "por que indicar" da família e os kits, do catálogo de preços de salão já aprovado.
  function gancho(c){
    var G=S.gancho,k=G.p[c],f=k&&G.f[k];if(!f)return;
    var N={};S.tabela.forEach(function(t){N[t.c]=t});
    var kits=G.k.filter(function(x){return x[3].indexOf(c)>=0});
    var h='<div class="pro-g"><span class="pro-g-t">Para vender · só para você</span><h2>Por que indicar '+esc(f.n)+'</h2><p>'+esc(f.pq)+'</p>'+
      kits.map(function(x){var tot=0,li=x[3].map(function(cc){var t=N[cc];if(!t)return '';tot+=t.compra;return '<li>'+esc(t.n)+'<span>'+brl(t.compra)+'</span></li>'}).join('');
        return '<div class="pro-k"><b>Use junto: '+esc(x[1])+'</b><small>'+esc(x[2])+'</small><ul>'+li+'</ul><div class="pro-kt"><span>Compra do kit: <b>'+brl(tot)+'</b></span><button type="button" class="ad" data-add="'+x[3].join(',')+'">Adicionar kit</button></div></div>'}).join('')+
      '<button type="button" class="pro-mt">Abrir o material técnico da família</button></div>';
    var ac=document.querySelector('.acoes');if(!ac)return;ac.insertAdjacentHTML('afterend',h);
    document.querySelector('.pro-mt').onclick=tecnica;
  }
  function barra(){
    if(!S)return;var main=document.querySelector('main');if(!main)return;
    [].forEach.call(document.querySelectorAll('[data-cons]'),function(x){x.parentNode.removeChild(x)});   // benefícios do consumidor ficam fora da área pro
    var b=document.createElement('div');b.className='pro-bar';
    b.innerHTML='<div class="wrap"><b>Área do profissional</b><span>'+esc(S.nome)+'</span><div class="tabs"><button type="button" class="on" data-tab="cat">Catálogo e pedido</button><button type="button" data-tab="tec">Informações técnicas</button></div><button type="button" class="pro-sai">Sair</button></div>';
    b.querySelector('.pro-sai').onclick=sai;b.querySelector('[data-tab=tec]').onclick=tecnica;
    b.querySelector('[data-tab=cat]').onclick=function(){if(!/\/catalogo\/$/.test(location.pathname))location.href='/catalogo/';else window.scrollTo({top:0,behavior:'smooth'})};
    main.insertBefore(b,main.firstChild);
    var mc=location.pathname.match(/\/catalogo\/p\/(\d+)\//),pr=document.querySelector('.preco');
    if(mc&&pr){var t=S.tabela.filter(function(x){return String(x.c)===mc[1]})[0];
      if(t)pr.innerHTML='<span>Preço profissional de compra</span><b>'+brl(t.compra)+'</b>'+(t.venda?'<span style="margin-top:4px">Venda sugerida '+brl(t.venda)+'</span>':'')+
        (t.apl?'<span class="pro-ca">Custo por aplicação <b>'+brl(t.compra/t.apl)+'</b> ('+t.apl+' aplicações)</span><small class="pro-nt">'+NOTA+'</small>':'')}
    if(mc&&S.gancho)gancho(Number(mc[1]));
    else if(!mc&&main.querySelector('#produtos')){var nt=document.createElement('p');nt.className='pro-nt wrap';nt.textContent='Custo por aplicação: '+NOTA;b.parentNode.insertBefore(nt,b.nextSibling)}
  }
  // Informações técnicas (06/12/2026): materiais de cada família em PDF, guardados no Drive privado da BKOS.
  // A lista e os arquivos só chegam com a sessão profissional válida; nada fica no site.
  var T=null;
  function tecnica(){
    if(!T){T=document.createElement('div');T.className='pro-m pro-t';T.setAttribute('role','dialog');T.setAttribute('aria-modal','true');T.setAttribute('aria-labelledby','tec-h');document.body.appendChild(T);
      T.addEventListener('click',function(e){if(e.target===T||e.target.closest('.pro-x'))T.hidden=true;var bt=e.target.closest('[data-id]');if(bt)abrePdf(bt)});
      T.addEventListener('keydown',function(e){if(e.key==='Escape')T.hidden=true})}
    T.innerHTML='<div class="pro-c"><button class="pro-x" type="button" aria-label="Fechar">×</button><h2 id="tec-h">Informações técnicas</h2>'+
      '<p>Materiais de cada família para estudar, treinar a equipe e vender com segurança: ativos, protocolos, custo por aplicação e frases prontas para a cliente.</p><ul id="tec-l"><li>Carregando os materiais...</li></ul><p class="pro-e" id="tec-e" aria-live="polite"></p></div>';
    T.hidden=false;
    post({form:'pro_materiais',token:S.token}).then(function(j){
      if(!j.ok){if(j.erro==='sessao'){sai();return}throw 0}
      document.getElementById('tec-l').innerHTML=j.lista.map(function(x){
        return '<li><b>'+esc(x.t)+'</b><div>'+(x.cel?'<button type="button" data-id="'+esc(x.cel.id)+'">Ler no celular</button>':'')+
          (x.imp?'<button type="button" class="sec" data-id="'+esc(x.imp.id)+'">Versão para imprimir</button>':'')+'</div></li>'}).join('');
    }).catch(function(){document.getElementById('tec-l').innerHTML='';document.getElementById('tec-e').textContent='A internet oscilou. Feche e abra de novo em instantes.'});
  }
  function abrePdf(bt){
    var w=window.open('','_blank'),txt=bt.textContent;if(w)w.document.write('<p style="font:16px sans-serif;padding:24px">Abrindo o material...</p>');
    bt.disabled=true;bt.textContent='Abrindo...';document.getElementById('tec-e').textContent='';
    post({form:'pro_material',token:S.token,id:bt.dataset.id}).then(function(j){
      bt.disabled=false;bt.textContent=txt;
      if(!j.ok){if(w)w.close();if(j.erro==='sessao'){sai();return}throw 0}
      var bin=atob(j.b64),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
      var url=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));
      if(w)w.location.href=url;else{var a=document.createElement('a');a.href=url;a.download=j.nome;document.body.appendChild(a);a.click();a.remove()}
    }).catch(function(){if(w)w.close();bt.disabled=false;bt.textContent=txt;document.getElementById('tec-e').textContent='A internet oscilou. Toque de novo em instantes.'});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',barra);else barra();
})();
