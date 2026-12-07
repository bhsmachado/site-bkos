(function(){
  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2200)}
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('[data-copiar]');if(!b)return;
    var url=b.getAttribute('data-copiar'),titulo=document.title;
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:titulo,url:url}).catch(function(){});return}
    if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){toast('Link copiado. É só colar no WhatsApp ou no Instagram.')},function(){prompt('Copie o link:',url)})}
    else prompt('Copie o link:',url);
  });
})();
/* Voltar para a página de onde a pessoa veio (Bruno 07/12: da Aromaterapia, volta à Aromaterapia). */
(function(){
  var a=document.querySelector('.voltar a');if(!a||!document.referrer)return;
  try{var r=new URL(document.referrer)}catch(e){return}
  if(r.origin!==location.origin||r.pathname===location.pathname||/^\/catalogo\/(p\/|$)/.test(r.pathname))return;
  var N={'/aromaterapia/':'Aromaterapia','/familias/':'Famílias','/':'página inicial','/blog/':'Blog','/noticias.html':'Notícias'};
  a.href=r.pathname+r.search+r.hash;a.textContent='← Voltar para '+(N[r.pathname]||'a página anterior');
  a.addEventListener('click',function(e){if(history.length>1){e.preventDefault();history.back()}});
})();
