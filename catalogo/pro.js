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
      p.pub=p.pf||'';p.p=t.compra;p.pf=brl(t.compra);p.pv=t.venda;p.so=t.venda==null;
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
  '.card .ft .so{position:absolute;top:10px;right:10px;font-size:.7rem;background:#2E3438;color:#fff;padding:2px 9px;border-radius:99px}';
  document.head.appendChild(css);

  var m=document.createElement('div');m.className='pro-m';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','pro-h');
  m.innerHTML='<div class="pro-c"><button class="pro-x" type="button" aria-label="Fechar">×</button><h2 id="pro-h">Área do profissional</h2>'+
    '<div id="pro-1"><p>Para quem tem acesso profissional liberado pela nossa equipe: veja o preço de compra, os itens profissionais e faça seu pedido.</p>'+
    '<label for="pro-doc">CNPJ, MEI ou CPF do cadastro</label><input id="pro-doc" inputmode="numeric" autocomplete="off" placeholder="Digite só os números">'+
    '<button class="pill" type="button" id="pro-env">Receber código no e-mail</button></div>'+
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

  function barra(){
    if(!S)return;var main=document.querySelector('main');if(!main)return;
    var b=document.createElement('div');b.className='pro-bar';
    b.innerHTML='<div class="wrap"><b>Área do profissional</b><span>'+esc(S.nome)+' · preços de compra e sugerido de venda</span><button type="button">Sair</button></div>';
    b.querySelector('button').onclick=sai;main.insertBefore(b,main.firstChild);
    var mc=location.pathname.match(/\/catalogo\/p\/(\d+)\//),pr=document.querySelector('.preco');
    if(mc&&pr){var t=S.tabela.filter(function(x){return String(x.c)===mc[1]})[0];
      if(t)pr.innerHTML='<span>Preço profissional de compra</span><b>'+brl(t.compra)+'</b>'+(t.venda?'<span style="margin-top:4px">Venda sugerida '+brl(t.venda)+'</span>':'')}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',barra);else barra();
})();
