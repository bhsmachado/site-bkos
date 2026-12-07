/* Aromaterapia: a parte técnica só chega do Apps Script com a sessão profissional válida (pro.js).
   Nada técnico fica escrito neste arquivo nem no site. Carregar DEPOIS de pro.js. */
(function(){
  var URL_MOTOR='https://script.google.com/macros/s/AKfycbzD7rZcSSmKH3MBd-gjvV1Dg6F3xd753_DT6oD0l8nA5PwquNi-kUkK3ngD_Zx8tEZF/exec';
  var S=window.BKOSPRO,box=document.getElementById('ar-pro'),lock=document.getElementById('ar-lock');
  // Educação só para profissional cliente BKOS (Bruno 07/12): fica desligada até o login com Google e a regra de cliente.
  var ATIVO=false;
  if(!S||!box)return;
  if(!ATIVO){var a=lock.querySelector('.ar-acoes');if(a)a.innerHTML='<p class="ar-mini">Estamos preparando esta parte para você. Avisamos assim que estiver liberada.</p>';return}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  lock.hidden=true;box.hidden=false;
  box.innerHTML='<div class="arp-top"><h2>Biblioteca técnica de aromaterapia</h2></div><p>Carregando o conteúdo técnico...</p>';
  fetch(URL_MOTOR,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({form:'pro_aroma',token:S.token})})
  .then(function(r){return r.json()}).then(function(j){
    if(!j.ok){if(j.erro==='sessao'&&S.sai){S.sai();return}throw 0}
    var A=j.aroma.secoes;
    var h='<div class="arp-top"><h2>Biblioteca técnica de aromaterapia</h2><button type="button" id="arp-pdf">Salvar em PDF</button></div>'+
      '<nav class="arp-nav">'+A.map(function(s){return '<a href="#arp-'+esc(s.id)+'">'+esc(s.t)+'</a>'}).join('')+'</nav>';
    A.forEach(function(s){
      h+='<section class="arp-s" id="arp-'+esc(s.id)+'"><h3>'+esc(s.t)+'</h3>';
      if(s.tab)h+='<div class="arp-tw"><table><tr>'+s.tab.cab.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr>'+
        s.tab.lin.map(function(l){return '<tr>'+l.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
      if(s.itens)h+='<div class="arp-g">'+s.itens.map(function(i){
        return '<div class="arp-i"><b>'+esc(i.n)+'</b>'+(i.tag?'<small>'+esc(i.tag)+'</small>':'')+'<p>'+esc(i.d)+'</p>'+
          (i.troca?'<p class="tr">Pode trocar por: '+esc(i.troca)+'</p>':'')+
          (i.av&&i.av.length?'<p class="av">'+i.av.map(esc).join(' · ')+'</p>':'')+'</div>'}).join('')+'</div>';
      (s.p||[]).forEach(function(p){h+='<p>'+esc(p)+'</p>'});
      if(s.f)h+='<p class="arp-f">Fonte: '+esc(s.f)+'</p>';
      h+='</section>';
    });
    box.innerHTML=h;
    document.getElementById('arp-pdf').onclick=function(){window.print()};
  }).catch(function(){box.innerHTML='<div class="arp-top"><h2>Biblioteca técnica de aromaterapia</h2></div><p>A internet oscilou. Recarregue a página em instantes.</p>'});
})();
