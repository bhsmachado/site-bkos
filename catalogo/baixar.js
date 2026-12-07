/* Catálogo completo em PDF (rodada 4, 07/12/2026): antes do primeiro download, um cadastro curto
   (nome, WhatsApp e cidade; e-mail opcional). Vai para o motor do cadastro (aba "Leads catálogo") e o download
   começa logo em seguida, mesmo se a conexão falhar. Profissional logado baixa direto. */
(function(){
  var URL_MOTOR='https://script.google.com/macros/s/AKfycbzD7rZcSSmKH3MBd-gjvV1Dg6F3xd753_DT6oD0l8nA5PwquNi-kUkK3ngD_Zx8tEZF/exec';
  var K='bkos_lead_v1',links=document.querySelectorAll('[data-pdf-cat]');if(!links.length)return;
  function ja(){try{return !!localStorage.getItem(K)}catch(e){return false}}
  function baixa(a){var x=document.createElement('a');x.href=a.getAttribute('href');x.setAttribute('download','');document.body.appendChild(x);x.click();x.parentNode.removeChild(x)}
  var st=document.createElement('style');st.textContent=
  '.lc-m{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px}.lc-m[hidden]{display:none}'+
  '.lc-c{background:var(--bg);border-radius:20px;max-width:420px;width:100%;max-height:92vh;overflow:auto;padding:24px 22px;box-shadow:var(--shadow);position:relative}'+
  '.lc-c h2{font-family:var(--display);font-weight:500;font-size:1.7rem;margin:0 0 6px}.lc-c p{margin:0 0 10px;color:var(--muted);font-size:.95rem}'+
  '.lc-c label{display:block;font-size:.85rem;color:var(--muted);margin:8px 0 4px}.lc-c input[type=text],.lc-c input[type=tel],.lc-c input[type=email]{width:100%;font:inherit;font-size:1.05rem;padding:11px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink)}'+
  '.lc-c .ck{display:flex;gap:8px;align-items:flex-start;font-size:.88rem;color:var(--ink);margin-top:10px}.lc-c .ck input{margin-top:3px;width:18px;height:18px;flex:none}'+
  '.lc-c .pill{width:100%;margin-top:14px}.lc-c .lc-x{position:absolute;top:8px;right:10px;font-size:1.4rem;background:none;border:0;cursor:pointer;color:var(--ink);min-width:44px;min-height:44px}'+
  '.lc-c .lc-e{color:#b3261e;font-size:.9rem;margin-top:10px}.lc-c .lc-hp{position:absolute;left:-9999px}';
  document.head.appendChild(st);
  var m=document.createElement('div');m.className='lc-m';m.hidden=true;m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','lc-t');
  m.innerHTML='<form class="lc-c" novalidate><button type="button" class="lc-x" aria-label="Fechar">×</button>'+
    '<h2 id="lc-t">Catálogo completo em PDF</h2><p>Conte para nós quem é você e o download começa na hora. Toque em qualquer produto do PDF para abrir a página dele no site.</p>'+
    '<label for="lc-n">Seu nome</label><input type="text" id="lc-n" autocomplete="name" required>'+
    '<label for="lc-w">WhatsApp com DDD</label><input type="tel" id="lc-w" autocomplete="tel" inputmode="tel" placeholder="(77) 9 0000-0000" required>'+
    '<label for="lc-c">Cidade</label><input type="text" id="lc-c" autocomplete="address-level2" required>'+
    '<label for="lc-m">E-mail (se quiser)</label><input type="email" id="lc-m" autocomplete="email">'+
    '<input class="lc-hp" type="text" id="lc-hp" tabindex="-1" autocomplete="off" aria-hidden="true">'+
    '<label class="ck"><input type="checkbox" id="lc-nv"> Quero receber as novidades da BKOS por e-mail</label>'+
    '<label class="ck"><input type="checkbox" id="lc-l" required> Autorizo a BKOS a guardar estes dados para me atender (LGPD). <a href="/privacidade/" target="_blank" rel="noopener" style="color:var(--sage)">Privacidade</a></label>'+
    '<div class="lc-e" id="lc-e" role="alert"></div><button class="pill" type="submit">Baixar o catálogo</button></form>';
  document.body.appendChild(m);
  var f=m.querySelector('form'),alvo=null,ult=null;
  function fecha(){m.hidden=true;if(ult)ult.focus()}
  m.querySelector('.lc-x').onclick=fecha;m.addEventListener('click',function(e){if(e.target===m)fecha()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)fecha()});
  var w=document.getElementById('lc-w');w.addEventListener('input',function(){var d=w.value.replace(/\D/g,'').slice(0,11);
    w.value=d.length>6?'('+d.slice(0,2)+') '+d.slice(2,d.length-4)+'-'+d.slice(-4):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d});
  [].forEach.call(links,function(a){a.addEventListener('click',function(e){
    if(window.BKOSPRO||ja())return;          // já se apresentou (ou é profissional logado): download direto
    e.preventDefault();alvo=a;ult=a;document.getElementById('lc-e').textContent='';m.hidden=false;document.getElementById('lc-n').focus();
  })});
  f.addEventListener('submit',function(e){e.preventDefault();
    var v=function(id){return document.getElementById(id).value.trim()},er=document.getElementById('lc-e');
    var d={form:'lead_catalogo',nome:v('lc-n'),whats:v('lc-w'),cidade:v('lc-c'),email:v('lc-m'),site_web:v('lc-hp'),
      novidades:document.getElementById('lc-nv').checked?'Sim':'Não',lgpd:document.getElementById('lc-l').checked?'Sim':'',versao:alvo&&/impressao/.test(alvo.href)?'A4':'celular'};
    if(d.nome.length<2){er.textContent='Escreva o seu nome.';return}
    var n=d.whats.replace(/\D/g,'');if(n.length<10||n.length>11){er.textContent='Confira o WhatsApp com DDD.';return}
    if(d.cidade.length<2){er.textContent='Escreva a sua cidade.';return}
    if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){er.textContent='Confira o e-mail, ou deixe em branco.';return}
    if(!d.lgpd){er.textContent='Marque a autorização para guardarmos os seus dados.';return}
    try{localStorage.setItem(K,'1')}catch(x){}
    try{fetch(URL_MOTOR,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),keepalive:true}).catch(function(){})}catch(x){}
    m.hidden=true;if(alvo)baixa(alvo);
  });
})();
