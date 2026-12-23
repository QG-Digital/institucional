/* QG.Digital - site institucional novo */
(function(){'use strict';var $=function(i){return document.getElementById(i)},parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu e cabeçalho
var cab=$('cab');function rol(){cab.classList.toggle('rolou',scrollY>30)}addEventListener('scroll',rol,{passive:true});rol();
$('men').onclick=function(){this.setAttribute('aria-expanded',cab.classList.toggle('aberto'))};
// a fatia laranja varre a tela antes de trocar de página
var vr=$('varre');addEventListener('pageshow',function(e){if(e.persisted)vr.className='varre'});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||parado||a.target||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!/^[a-z-]+\.html$/.test(a.getAttribute('href')))return;e.preventDefault();vr.className='varre sai';void vr.offsetWidth;vr.classList.add('vai');setTimeout(function(){location.href=a.href},370)});
// modos do site
var md=$('modos');document.addEventListener('click',function(e){if(!md.contains(e.target))md.open=false});document.addEventListener('keydown',function(e){if(e.key==='Escape')md.open=false});
md.querySelector('a[href*=console]').addEventListener('click',function(){if(window.gtag)gtag('event','trocou_modo',{modo:'console'})});
// início: o G vira janela dos programas
var tl=$('telas');if(tl&&!parado){var T=[].slice.call(tl.children),k=-1,lg=$('legtela');setTimeout(function roda(){var v=tl.querySelector('.ve');if(v){v.className='vai';lg.className='leg-tela';setTimeout(function(){v.className=''},700);setTimeout(roda,1900)}else{k=(k+1)%T.length;var i=T[k].firstChild;i.loading='eager';if(!i.complete||!i.naturalWidth){return setTimeout(roda,250)}T[k].className='ve';lg.innerHTML='<b>'+T[k].dataset.nome+'</b>'+T[k].dataset.curto;lg.className='leg-tela ve';setTimeout(roda,3600)}},2200)}
// programas: a dor escolhe o programa
var D=$('disco');if(D){var P=JSON.parse($('pdados').textContent),R=$('resp'),L=$('dores'),at=-1,tm;L.innerHTML=P.map(function(p,i){return '<button role="tab" id="d'+i+'" aria-controls="disco">'+p.d+'</button>'}).join('');var B=[].slice.call(L.children);
var pinta=function(p){R.innerHTML='<img class="des" src="'+p.i+'" alt=""><h2>'+p.n+'</h2><p>'+p.t+'</p><div class="bts"><a class="btn" href="'+p.a+'">Ver o programa</a></div><small>'+p.s+'</small>'};
var mira=function(){var d=D.getBoundingClientRect(),b=B[at].getBoundingClientRect(),g=270;if(innerWidth>1020){var s=(d.top+d.height/2-b.top-b.height/2)/(d.height/2);g=270+Math.asin(Math.max(-.95,Math.min(.95,s)))*57.3}else g=300+at*17;D.style.setProperty('--giro',g+'deg')};
var abre=function(i,f){if(i===at)return;var pr=at<0;at=i;B.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});D.setAttribute('aria-labelledby','d'+i);mira();if(f)B[i].focus();if(pr)return pinta(P[i]);D.classList.remove('vira');void D.offsetWidth;D.classList.add('vira');clearTimeout(tm);tm=setTimeout(function(){pinta(P[i])},300)};
B.forEach(function(b,i){b.onclick=function(){abre(i);if(innerWidth<=1020)D.scrollIntoView({behavior:'smooth',block:'start'})};b.onkeydown=function(e){var n={ArrowDown:1,ArrowUp:-1}[e.key];if(n){e.preventDefault();abre((i+n+P.length)%P.length,1)}}});abre(0);addEventListener('resize',mira);addEventListener('load',mira);document.fonts&&document.fonts.ready.then(mira)}
if($('rel')){// relógio do LocalInsta
var S=$('rel'),H=[[8,4,'Feed'],[9,35,'Story'],[12,37,'Story'],[18,38,'Story']],pt=function(h,r){var a=(h/24*360-90)*Math.PI/180;return[220+Math.cos(a)*r,220+Math.sin(a)*r]},z=function(n){return(n<10?'0':'')+n};
var g='<circle cx="220" cy="220" r="150" fill="none" stroke="#1c2c55" stroke-width="26"/><path id="arco" fill="none" stroke="#fa8700" stroke-width="26"/>';
[0,6,12,18].forEach(function(h){var p=pt(h,112);g+='<text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle">'+h+'h</text>'});
H.forEach(function(q){var h=q[0]+q[1]/60,p=pt(h,150),t=pt(h,194);g+='<g class="post" data-h="'+h+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="17" stroke="#080f22" stroke-width="5"/><text x="'+t[0]+'" y="'+(t[1]+5)+'" text-anchor="middle">'+q[2]+'</text></g>'});
S.innerHTML=g+'<text class="hora" id="hr" x="220" y="224" text-anchor="middle">00:00</text><text id="oq" x="220" y="252" text-anchor="middle">você dormindo</text>';
var vis=0,h=parado?19:6,posts=[].slice.call(S.querySelectorAll('.post'));
var dia=function(){var p=pt(h,150),o=pt(0,150);$('arco').setAttribute('d','M'+o+' A150 150 0 '+(h>12?1:0)+' 1 '+p);$('hr').textContent=z(h|0)+':'+z((h%1)*60|0);var u=H.filter(function(q){var k=q[0]+q[1]/60;return h>=k&&h<k+1})[0];$('oq').textContent=u?u[2]+' publicado':h<7?'você dormindo':h<18?'você trabalhando':h<22?'você em casa':'você dormindo';posts.forEach(function(e){e.classList.toggle('foi',h>=+e.dataset.h)})};
dia();if(!parado&&window.IntersectionObserver){new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(S);var ul=0;requestAnimationFrame(function q(t){if(vis&&ul){h+=Math.min(60,t-ul)/1000*1.5;if(h>=24)h=0.01;dia()}ul=t;requestAnimationFrame(q)})}
}
// história na planilha
var S2=$('tab');if(S2){var sel=function(td){var o=S2.querySelector('.sel');o&&o.classList.remove('sel');td.classList.add('sel');$('cel').textContent='ABC'[td.cellIndex-1]+td.parentNode.rowIndex;$('fx').textContent=td.textContent};S2.addEventListener('click',function(e){var t=e.target.closest('td');t&&sel(t)});sel(S2.tBodies[0].rows[1].cells[1])}
// planilha com a logo pintada
var X=$('excel');if(X){X.innerHTML=X.dataset.m.replace(/\|/g,'').split('').map(function(){return '<i></i>'}).join('');var C=[].slice.call(X.children),M=X.dataset.m.replace(/\|/g,'');C.forEach(function(c,i){if(M[i]!=='0')setTimeout(function(){c.className='c'+M[i]},parado?0:500+(i%48)*26+Math.random()*350)});
X.addEventListener('pointermove',function(e){var c=document.elementFromPoint(e.clientX,e.clientY);if(c&&c.parentNode===X){c.classList.add('t');setTimeout(function(){c.classList.remove('t')},90)}})}
// afiliados
var to=$('torta');if(to){if(window.IntersectionObserver)new IntersectionObserver(function(e){if(e[0].isIntersecting)to.classList.add('on')},{threshold:.4}).observe(to);else to.classList.add('on');
var a=$('r1'),b=$('r2'),cx=function(){$('o1').textContent=a.value;$('o2').textContent='R$ '+b.value;$('soma').textContent='R$ '+Math.round(a.value*b.value*.2).toLocaleString('pt-BR')};a.oninput=b.oninput=cx;cx()}
})();
