/* Banner rotativo BKOS: todo .bnr com .bnr-trilho e .bnr-dots */
(function(){[].forEach.call(document.querySelectorAll('.bnr'),function(b){var t=b.querySelector('.bnr-trilho'),sl=t.children,d=b.querySelector('.bnr-dots'),i=0,tm;
if(!sl.length)return;
for(var k=0;k<sl.length;k++){(function(k){var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Banner '+(k+1));x.onclick=function(){vai(k);para()};d.appendChild(x)})(k)}
function marca(){[].forEach.call(d.children,function(x,k){x.setAttribute('aria-current',k===i)})}
function vai(k){i=(k+sl.length)%sl.length;t.scrollTo({left:sl[i].offsetLeft-t.offsetLeft,behavior:'smooth'});marca()}
t.addEventListener('scroll',function(){var k=Math.round(t.scrollLeft/t.clientWidth);if(k!==i){i=k;marca()}},{passive:true});
function anda(){para();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tm=setInterval(function(){vai(i+1)},6500)}
function para(){clearInterval(tm)}
b.addEventListener('mouseenter',para);b.addEventListener('mouseleave',anda);t.addEventListener('touchstart',para,{passive:true});
var pv=b.querySelector('.bnr-pv'),nx=b.querySelector('.bnr-nx');if(pv)pv.onclick=function(){vai(i-1);para()};if(nx)nx.onclick=function(){vai(i+1);para()};
marca();anda();})})();
