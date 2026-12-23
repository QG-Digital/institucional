/* Sol da QG.Digital: o rosto é desenhado por código e muda conforme os números que chegam.
   SolRosto(elemento) -> {rosto({...}), falar(texto, aoAndar, aoFim), pensar(bool), olhar(x,y), parar()} */
(function(w){'use strict';
var N=0,PADRAO={sorriso:.6,boca:0,olhos:.92,alegre:0,sobrancelha:.1,brava:0,desconfiada:0,corar:.25,brilho:0,vira:0,sobe:0,inclina:0,pisca:0};
var lim=function(v,a,b){return Math.max(a,Math.min(b,v))},mix=function(a,b,t){return a+(b-a)*t},r=function(n){return Math.round(n*10)/10};
function desenho(i){var u=function(n){return 'url(#'+n+i+')'};return ''+
'<svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>'+
'<linearGradient id="hb'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b2c22"/><stop offset=".55" stop-color="#3a2019"/><stop offset="1" stop-color="#2a1613"/></linearGradient>'+
'<linearGradient id="hf'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d4231"/><stop offset=".5" stop-color="#5a3427"/><stop offset="1" stop-color="#43261d"/></linearGradient>'+
'<linearGradient id="pe'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3d3"/><stop offset="1" stop-color="#ffd3bf"/></linearGradient>'+
'<linearGradient id="ir'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b4a35"/><stop offset=".45" stop-color="#16905c"/><stop offset="1" stop-color="#7ff0ae"/></linearGradient>'+
'<radialGradient id="bl'+i+'"><stop offset="0" stop-color="#ff7d72" stop-opacity=".75"/><stop offset="1" stop-color="#ff7d72" stop-opacity="0"/></radialGradient>'+
'<radialGradient id="fo'+i+'" cx=".4" cy=".35"><stop offset="0" stop-color="#ffc46b"/><stop offset=".6" stop-color="#fa8700"/><stop offset="1" stop-color="#c96700"/></radialGradient>'+
'<linearGradient id="ja'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a92"/><stop offset="1" stop-color="#1a3165"/></linearGradient>'+
'<clipPath id="ce'+i+'"><path data-p="ce"/></clipPath><clipPath id="cd'+i+'"><path data-p="cd"/></clipPath><clipPath id="cb'+i+'"><path data-p="cb"/></clipPath>'+
'<clipPath id="cf'+i+'"><path d="'+FACE+'"/></clipPath><clipPath id="cc'+i+'"><path d="'+COPA+'"/></clipPath></defs>'+
'<g data-g="tudo"><g data-g="tras"><path fill="'+u('hb')+'" d="M200 62C120 58 88 118 86 186C84 246 70 276 46 312C26 342 14 372 20 400C10 412 8 428 12 440H388C392 428 390 412 380 400C386 372 374 342 354 312C330 276 316 246 314 186C312 118 280 58 200 62Z"/>'+
'<path fill="#5a3427" opacity=".75" d="M86 214C80 262 56 296 40 326C24 356 22 384 30 408C34 376 50 352 68 326C88 298 98 262 100 222ZM314 214C320 262 344 296 360 326C376 356 378 384 370 408C366 376 350 352 332 326C312 298 302 262 300 222Z"/><g fill="none" stroke="#7b4d3a" stroke-width="2.6" stroke-linecap="round" opacity=".6"><path d="M96 220C90 288 58 330 56 420"/><path d="M108 240C108 310 84 350 86 430"/><path d="M304 220C310 288 342 330 344 420"/><path d="M292 240C292 310 316 350 314 430"/></g></g>'+
/* corpo */
'<g data-g="corpo"><path fill="#f3bda6" d="M180 250H220V308L200 332L180 308Z"/><path fill="#e09f87" opacity=".55" d="M180 262C190 284 210 284 220 262V286C210 298 190 298 180 286Z"/>'+
'<path fill="#fff" d="M132 440L144 326L178 304L200 330L222 304L256 326L268 440Z"/><path fill="#dbe3f2" d="M178 304L200 330L186 352L158 316ZM222 304L200 330L214 352L242 316Z"/><path fill="#fff" d="M176 300L200 328L185 346L160 313ZM224 300L200 328L215 346L240 313Z"/>'+
'<path fill="#fa8700" d="M191 332H209L213 346L206 352L216 440H184L194 352L187 346Z"/><path fill="#d46f00" d="M194 352H206L208 366L193 360Z"/>'+
'<path fill="'+u('ja')+'" d="M156 312C118 322 84 334 70 366C60 390 56 414 54 440H160C150 400 146 356 156 312ZM244 312C282 322 316 334 330 366C340 390 344 414 346 440H240C250 400 254 356 244 312Z"/>'+
'<path fill="none" stroke="#fa8700" stroke-width="6" stroke-linecap="round" d="M156 313C146 356 150 400 160 440M244 313C254 356 250 400 240 440"/>'+
'<path fill="none" stroke="#12244d" stroke-width="3" stroke-linecap="round" d="M96 392C100 408 100 424 98 440M304 392C300 408 300 424 302 440"/>'+
'<path fill="'+u('hf')+'" d="M108 262C112 306 92 330 82 362C74 390 80 416 72 440H112C120 416 112 392 120 366C130 336 140 306 134 262Z"/><path fill="'+u('hf')+'" d="M292 262C288 306 308 330 318 362C326 390 320 416 328 440H288C280 416 288 392 280 366C270 336 260 306 266 262Z"/><g fill="none" stroke="#8a5a45" stroke-width="2.8" stroke-linecap="round" opacity=".65"><path d="M118 290C116 330 96 350 94 384C93 404 96 420 90 436"/><path d="M282 290C284 330 304 350 306 384C307 404 304 420 310 436"/></g><g transform="translate(250 396) scale(.8)"><circle r="13" fill="#fff"/><path fill="none" stroke="#fa8700" stroke-width="4.6" d="M5.4-6.4A8.4 8.4 0 1 0 8 2.6H1"/></g></g>'+
/* cabeça */
'<g data-g="cab"><path fill="'+u('hb')+'" d="M200 58C134 56 98 104 98 170C98 214 112 250 128 268H272C288 250 302 214 302 170C302 104 266 56 200 58Z"/>'+
'<g data-g="face"><path fill="'+u('pe')+'" d="'+FACE+'"/><g clip-path="'+u('cf')+'"><path data-g="somb" fill="#f0a68c" opacity=".55" d="M110 90H290V176C276 166 268 156 262 142C254 158 240 166 226 168C222 158 220 150 220 140C206 160 184 170 160 170C160 160 160 154 162 146C148 160 138 172 130 190L110 200Z"/><path fill="#f0a68c" opacity=".35" d="M118 200C124 246 168 276 200 279C232 276 276 246 282 200C282 260 240 292 200 292C160 292 118 260 118 200Z"/></g></g>'+
'<g data-g="feic"><ellipse data-g="b1" cx="146" cy="230" rx="21" ry="12" fill="'+u('bl')+'"/><ellipse data-g="b2" cx="254" cy="230" rx="21" ry="12" fill="'+u('bl')+'"/>'+
'<path fill="none" stroke="#d98a70" stroke-width="2.6" stroke-linecap="round" d="M199 226Q202 229 205 226"/>'+
olho('e',i)+olho('d',i)+
'<g data-g="boca"><path data-p="bf" fill="#8c2f35"/><g clip-path="'+u('cb')+'"><ellipse data-p="li" cx="200" rx="13" ry="9" fill="#ff8f8a"/><path data-p="de" fill="#fff"/></g><path data-p="bl" fill="none" stroke="#7a3030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>'+
/* cabelo da frente */
'<g data-g="le"><path fill="'+u('hf')+'" d="M122 128C104 168 104 214 112 252C116 278 112 306 98 330C124 318 138 288 136 256C134 222 134 188 146 156Z"/><path fill="none" stroke="#8a5a45" stroke-width="3" stroke-linecap="round" opacity=".7" d="M122 172C114 208 122 246 122 282"/></g>'+
'<g data-g="ld"><path fill="'+u('hf')+'" d="M278 128C296 168 296 214 288 252C284 278 288 306 302 330C276 318 262 288 264 256C266 222 266 188 254 156Z"/><path fill="none" stroke="#8a5a45" stroke-width="3" stroke-linecap="round" opacity=".7" d="M278 172C286 208 278 246 278 282"/></g>'+
'<g data-g="copa"><path data-g="aho" fill="'+u('hf')+'" d="M194 60C180 34 196 12 226 14C210 24 206 40 214 60Z"/><path fill="'+u('hf')+'" d="'+COPA+'"/>'+
'<g clip-path="'+u('cc')+'"><path fill="#43261d" opacity=".5" d="M218 130C218 146 222 158 230 168L226 150ZM160 144C156 156 158 164 160 172L168 142ZM104 184C112 178 118 170 122 160L128 122L104 150ZM298 184C290 176 286 168 286 160L276 122L300 150Z"/><path fill="#a06a50" opacity=".55" d="M112 122C140 92 176 84 206 86C240 86 270 98 290 124C288 130 286 132 282 134C260 112 232 102 204 102C172 102 142 112 118 136Z"/><g fill="none" stroke="#43261d" stroke-width="2.6" stroke-linecap="round" opacity=".75"><path d="M206 64C182 88 168 118 164 152"/><path d="M212 64C218 92 220 116 220 146"/><path d="M218 66C240 88 254 114 262 146"/><path d="M196 66C158 84 136 118 128 168"/><path d="M230 68C262 86 280 116 286 160"/></g></g>'+
'<g transform="translate(262 112) rotate(12)" stroke="#23c96f" stroke-width="7.5" stroke-linecap="round"><path d="M-10-10L10 10M10-10L-10 10"/><path stroke="#a7f7c8" stroke-width="2.4" d="M-10-11L-3-4M10-11L4-5"/></g></g>'+
/* fone */
'<g data-g="fone"><path fill="none" stroke="#c3cee6" stroke-width="14" d="M103 178C94 92 142 48 200 48C258 48 306 92 297 178"/><path fill="none" stroke="#fff" stroke-width="7" d="M101 170C96 90 144 46 200 46C256 46 304 90 299 170"/><path fill="none" stroke="#fa8700" stroke-width="5" stroke-linecap="round" d="M168 50C188 44 212 44 232 50"/>'+
'<g><ellipse cx="102" cy="190" rx="19" ry="31" fill="#e6ecf8"/><ellipse cx="97" cy="190" rx="13" ry="22" fill="'+u('fo')+'"/><ellipse cx="96" cy="190" rx="6.5" ry="12" fill="#fff" opacity=".9"/></g>'+
'<g><ellipse cx="298" cy="190" rx="19" ry="31" fill="#e6ecf8"/><ellipse cx="303" cy="190" rx="13" ry="22" fill="'+u('fo')+'"/><ellipse cx="304" cy="190" rx="6.5" ry="12" fill="#fff" opacity=".9"/></g>'+
'<path data-p="mic" fill="none" stroke="#e6ecf8" stroke-width="5" stroke-linecap="round" d="M100 214C102 246 128 262 154 262"/><circle cx="157" cy="262" r="6.5" fill="#fa8700"/></g>'+
'<g data-g="sob" stroke="#43261d" stroke-width="5.4" stroke-linecap="round" fill="none"><path data-p="se"/><path data-p="sd"/></g></g></g></svg>'}
var FACE='M200 78C146 78 120 118 120 172C120 214 134 240 158 260C174 273 188 280 200 280C212 280 226 273 242 260C266 240 280 214 280 172C280 118 254 78 200 78Z';
var COPA='M204 56C140 54 102 100 104 184C112 178 118 170 122 160C122 170 124 180 128 190C136 168 146 156 160 144C158 154 158 162 160 172C182 166 204 152 218 130C218 146 222 158 230 168C244 164 256 152 262 136C266 154 272 170 282 184C282 174 284 166 286 160C290 170 294 178 298 184C300 100 264 58 204 56Z';
function olho(l,i){return '<g data-g="o'+l+'"><path data-p="br'+l+'" fill="#fff"/><g clip-path="url(#c'+l+i+')"><g data-g="i'+l+'"><ellipse rx="15.5" ry="20" fill="#083626"/><ellipse rx="14" ry="18.4" fill="url(#ir'+i+')"/><ellipse cy="1" rx="6.4" ry="9" fill="#05271b"/><ellipse cy="12" rx="8.5" ry="4.6" fill="#c9ffe0" opacity=".55"/><circle cx="-5.4" cy="-8.6" r="5.6" fill="#fff"/><circle cx="5.6" cy="7" r="2.8" fill="#fff"/><path data-g="est'+l+'" opacity="0" fill="#fff" d="M5-13L6.8-8.8L11-7L6.8-5.2L5-1L3.2-5.2L-1-7L3.2-8.8Z"/></g><path data-p="so'+l+'" fill="#7c8fb8" opacity=".38"/></g><path data-p="ci'+l+'" fill="#2b1613"/><path data-p="cv'+l+'" fill="none" stroke="#b56f59" stroke-width="2.2" stroke-linecap="round" opacity=".7"/><path data-p="cb'+l+'" fill="none" stroke="#6b3a2e" stroke-width="2.2" stroke-linecap="round" opacity=".75"/></g>'}
w.SolRosto=function(el,op){op=op||{};var id='sol'+(++N);el.innerHTML=desenho(id);var G={},P={};
el.querySelectorAll('[data-g]').forEach(function(x){G[x.dataset.g]=x});el.querySelectorAll('[data-p]').forEach(function(x){P[x.dataset.p]=x});
var alvo=Object.assign({},PADRAO),at=Object.assign({},PADRAO),fala=0,falaA=0,larg=1,largA=1,mira={x:0,y:0},ol={x:0,y:0},pens=false,pi=0,prox=1500,t0=0,ul=0,mola=0,vel=0,antV=0,vivo=true,parado=!op.sempre&&w.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches,tm=0;
var set=function(k,d){P[k].setAttribute('d',d)},mv=function(k,s){G[k].setAttribute('transform',s)};
function umOlho(l,cx,ab,f){var s=l==='e'?-1:1,cy=202,hw=21,al=lim(at.alegre,0,1),a=lim(ab,0,1.15),fecha=mix(cy+7,cy-9,al),topo=mix(fecha,cy-31,a),base=mix(mix(cy+7,cy-9,al),cy+27-al*9,a),ie=cx-s*hw*f,oe=cx+s*(hw+1)*f,yi=mix(cy+1+al*3,cy+3,a),yo=mix(cy+1+al*3,cy-3-at.desconfiada*2,a);
var forma='M'+r(ie)+' '+r(yi)+'C'+r(ie+s*5*f)+' '+r(topo)+' '+r(oe-s*9*f)+' '+r(topo-1)+' '+r(oe)+' '+r(yo)+'C'+r(oe-s*4*f)+' '+r(base)+' '+r(ie+s*9*f)+' '+r(base+1)+' '+r(ie)+' '+r(yi)+'Z';
set('br'+l,forma);set(l==='e'?'ce':'cd',forma);var g=mix(4.6,7,a);
set('ci'+l,'M'+r(ie-s)+' '+r(yi+1)+'C'+r(ie+s*4*f)+' '+r(topo-g*.5)+' '+r(oe-s*9*f)+' '+r(topo-g)+' '+r(oe+s*2)+' '+r(yo-3)+'L'+r(oe+s*8*f)+' '+r(yo-6-al*0)+'L'+r(oe+s*3)+' '+r(yo+3)+'L'+r(oe+s*5*f)+' '+r(yo+4)+'L'+r(oe-s)+' '+r(yo+4)+'C'+r(oe-s*9*f)+' '+r(topo+g*.35)+' '+r(ie+s*6*f)+' '+r(topo+g*.5)+' '+r(ie-s)+' '+r(yi+1)+'Z');
set('so'+l,'M'+r(cx-26)+' '+r(topo-6)+'H'+r(cx+26)+'V'+r(topo+17)+'Q'+r(cx)+' '+r(topo+9)+' '+r(cx-26)+' '+r(topo+17)+'Z');
set('cv'+l,'M'+r(ie+s*7)+' '+r(topo+2-g)+'Q'+r(cx+s*4)+' '+r(topo-g-4)+' '+r(oe-s*2)+' '+r(topo+6-g));P['cv'+l].setAttribute('opacity',a>.35?.6:0);
set('cb'+l,'M'+r(cx-s*4)+' '+r(mix(cy+7,cy+20-al*7,a))+'Q'+r(cx+s*8)+' '+r(mix(cy+7,cy+21-al*7,a))+' '+r(oe-s*4)+' '+r(mix(cy+4,cy+11-al*4,a)));P['cb'+l].setAttribute('opacity',a>.3?.7:0);
mv('i'+l,'translate('+r(cx+ol.x*6.5)+' '+r(cy-1+ol.y*5)+') scale('+r(f*10)/10+' 1)');G['est'+l].setAttribute('opacity',r(at.brilho))}
function boca(){var y=250,s=at.sorriso,a=lim(Math.max(at.boca,falaA),0,1),lw=(15+Math.max(0,s)*8)*largA*(1-Math.max(0,a-.6)*.25),cy=y-s*5.5,mid=y+s*10.5,x1=200-lw,x2=200+lw,torto=at.desconfiada*4;
var cima='M'+r(x1)+' '+r(cy+torto)+'Q200 '+r(mid-a*2)+' '+r(x2)+' '+r(cy-torto);
if(a<.05){set('bf','');set('cb','');set('de','');P.li.setAttribute('cy',400);set('bl',cima);return}
var fd=mid+4+a*25,f=cima+'C'+r(x2-1)+' '+r(fd)+' '+r(x1+1)+' '+r(fd)+' '+r(x1)+' '+r(cy+torto)+'Z';
set('bf',f);set('cb',f);set('bl',f);P.li.setAttribute('cy',r(mid+a*21+2));set('de','M'+r(x1)+' '+r(cy-8)+'H'+r(x2)+'V'+r(cy+1)+'Q200 '+r(mid+2+a*3)+' '+r(x1)+' '+r(cy+1)+'Z')}
function sob(l,cx){var s=l==='e'?-1:1,h=at.sobrancelha*9,b=at.brava,tr=at.sorriso<-.1?-at.sorriso*7:0,d=at.desconfiada*(l==='d'?9:-3),y=157-h-d,yi=y+b*8-tr,yo=y+3-b*3+tr*.4;set('s'+l,'M'+r(cx-s*15)+' '+r(yi)+'Q'+r(cx+s*3)+' '+r(y-6-h*.2)+' '+r(cx+s*20)+' '+r(yo+2))}
function quadro(t){if(!vivo)return;var dt=Math.min(50,t-ul||16);ul=t;if(!t0)t0=t;var T=(t-t0)/1000,k=1-Math.pow(.0012,dt/1000*1.15),kf=1-Math.pow(.00000001,dt/1000);
for(var n in at)at[n]+=(alvo[n]-at[n])*k;falaA+=(fala-falaA)*kf;largA+=(larg-largA)*kf;
var mx=mira.x,my=mira.y;if(pens){mx=.55+Math.sin(T*.9)*.15;my=-.75}ol.x+=(mx-ol.x)*k*1.4;ol.y+=(my-ol.y)*k*1.4;
if(t>prox){pi=t;prox=t+2200+Math.random()*3600;if(Math.random()<.16)prox=t+260}var pz=0,q=t-pi;if(pi&&q<190)pz=Math.sin(q/190*Math.PI);
var nat=parado?0:1,vx=lim(at.vira+ol.x*.35+Math.sin(T*.7)*.07*nat+(falaA>.1?Math.sin(T*3.1)*.06:0),-1,1),vy=lim(at.sobe-ol.y*.28+Math.sin(T*1.13)*.05*nat+falaA*.09,-1,1),inc=at.inclina*8+Math.sin(T*.8)*1.1*nat+vx*1.2,resp=Math.sin(T*1.7)*1.6*nat;
var dv=vx-antV;antV=vx;vel+=(-mola*.09-vel*.11-dv*60)*Math.min(1.6,dt/16);mola+=vel*Math.min(1.6,dt/16);mola=lim(mola,-9,9);
mv('tras','translate('+r(-vx*4)+' '+r(resp*.5)+') rotate('+r(mola*.25)+' 200 90)');mv('corpo','translate('+r(vx*1.5)+' '+r(resp)+')');
mv('cab','translate('+r(vx*3)+' '+r(-vy*3+resp*.7)+') rotate('+r(inc)+' 200 286)');mv('face','translate('+r(vx*2)+' 0)');
mv('feic','translate('+r(vx*9)+' '+r(-vy*6)+')');mv('sob','translate('+r(vx*9.5)+' '+r(-vy*7)+')');mv('copa','translate('+r(vx*5.5)+' '+r(-vy*2.5)+')');mv('somb','translate('+r(vx*4)+' '+r(-vy*2.5)+')');
mv('le','translate('+r(vx*5)+' 0) rotate('+r(mola*.8+Math.sin(T*1.1)*.7*nat)+' 124 136)');mv('ld','translate('+r(vx*5)+' 0) rotate('+r(mola*.8+Math.sin(T*1.1+1)*.7*nat)+' 276 136)');mv('fone','translate('+r(vx*1.5)+' '+r(-vy)+')');mv('aho','rotate('+r(-mola*2+Math.sin(T*2)*2.5*nat)+' 204 66)');
var fe=1-Math.max(0,-vx)*.13,fd=1-Math.max(0,vx)*.13,ab=at.olhos*(1-pz);umOlho('e',161,ab*(1-at.desconfiada*.28),fe);umOlho('d',239,ab*(1-at.desconfiada*.42)*(1-lim(at.pisca,0,1)),fd);
sob('e',161);sob('d',239);boca();G.b1.setAttribute('opacity',r(lim(at.corar,0,1)));G.b2.setAttribute('opacity',r(lim(at.corar,0,1)));
if(!op.manual)requestAnimationFrame(quadro)}
if(!op.manual)requestAnimationFrame(quadro);
var VOG={a:[.85,1],'á':[.9,1],'ã':[.7,.95],'â':[.7,.95],e:[.5,1.12],'é':[.62,1.1],'ê':[.5,1.1],i:[.28,1.22],'í':[.3,1.22],o:[.62,.72],'ó':[.75,.8],'õ':[.55,.7],'ô':[.58,.7],u:[.34,.56],'ú':[.36,.56]};
return{quadro:quadro,atual:at,
rosto:function(n){var x=Object.assign({},PADRAO);for(var c in n||{})if(c in x&&isFinite(n[c]))x[c]=lim(+n[c],-1,1);x.olhos=lim(x.olhos,.12,1);alvo=x},
olhar:function(x,y){mira.x=lim(x,-1,1);mira.y=lim(y,-1,1)},pensar:function(b){pens=b;if(b){alvo=Object.assign({},PADRAO,{sorriso:.15,sobrancelha:.45,inclina:.5,olhos:.85,desconfiada:.12})}},
falar:function(txt,anda,fim){clearTimeout(tm);var i=0;(function passo(){if(i>=txt.length){fala=0;larg=1;fim&&fim();return}var c=txt[i++],v=VOG[c.toLowerCase()],d=24;if(v){fala=v[0]*(.8+Math.random()*.3);larg=v[1];d=44}else if(/[mbp]/i.test(c)){fala=0;d=40}else if(/[.!?]/.test(c)){fala=0;d=230}else if(/[,;:]/.test(c)){fala=0;d=130}else if(c===' '){fala*=.4}anda&&anda(txt.slice(0,i));tm=setTimeout(passo,d)})()},
calar:function(){clearTimeout(tm);fala=0;larg=1},parar:function(){vivo=false;clearTimeout(tm)},fixar:function(){for(var n in at)at[n]=alvo[n];ol.x=mira.x;ol.y=mira.y;prox=1e12;pi=0}}};
})(window);
/* Sol: o botão com o rostinho e a conversa */
(function(){'use strict';if(window.solPronta)return;window.solPronta=1;
var API='https://sol-site.qgdigital.workers.dev/',ZAP='https://wa.me/554396975141?text='+encodeURIComponent('Oi Felipe! Estava falando com a Sol no site e quero saber mais.');
var pag=(location.pathname.split('/').pop()||'index.html'),K='sol_conversa',conv=[],aberta=false,ocup=false,grande,mini,tNada;
try{conv=JSON.parse(sessionStorage.getItem(K))||[]}catch(e){}
var guarda=function(){try{sessionStorage.setItem(K,JSON.stringify(conv.slice(-24)))}catch(e){}},ev=function(n){if(window.gtag)gtag('event',n,{pagina:location.pathname})};
var cria=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
var SAUDA={'localinsta.html':'Oi, eu sou a Sol! Quer saber como o LocalInsta posta por você?','extrator.html':'Oi, eu sou a Sol! Quer montar uma lista de empresas da sua cidade?','cora-crm.html':'Oi, eu sou a Sol! Você atende seus clientes pelo WhatsApp?','pesquisa-receita.html':'Oi, eu sou a Sol! Quer achar empresa que abriu agora?','ponto-do-estoque.html':'Oi, eu sou a Sol! Me conta, o que você vende na sua loja?','para-o-seu-negocio.html':'Oi, eu sou a Sol! Quer descobrir quanto cobrar pelo que você faz?','financeiro-pro.html':'Oi, eu sou a Sol! Vocês são em quantos pra dividir as contas?','light-studio.html':'Oi, eu sou a Sol! Seu computador anda devagar?','sob-medida.html':'Oi, eu sou a Sol! Qual trabalho repetido você queria nunca mais fazer?','afiliados.html':'Oi, eu sou a Sol! Quer saber como funciona a comissão?'};
var OI=SAUDA[pag]||'Oi, eu sou a Sol! O que tá te dando trabalho hoje?',IDEIAS=['Me perco no estoque','Não dá tempo de postar no Instagram','O que é de graça?','Você é uma pessoa de verdade?'];
var bt=cria('button','sol-bt');bt.type='button';bt.setAttribute('aria-label','Conversar com a Sol, assistente virtual');bt.setAttribute('aria-expanded','false');bt.innerHTML='<span class="sol-disco"><span class="sol-mini"></span></span>';
var ba=cria('button','sol-balao',OI);ba.type='button';ba.hidden=true;
var j=cria('section','sol-j');j.hidden=true;j.setAttribute('role','dialog');j.setAttribute('aria-label','Conversa com a Sol');
j.innerHTML='<div class="sol-palco"><div class="sol-gr"></div><p class="sol-nome"><b>Sol</b>assistente virtual</p><button type="button" class="sol-x" aria-label="Fechar a conversa"></button></div><div class="sol-msgs" role="log" aria-live="polite"></div><form class="sol-f"><label class="sol-so" for="sol-t">Sua mensagem</label><input id="sol-t" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Escreve pra Sol"><button aria-label="Enviar"></button></form><p class="sol-av">A Sol é uma inteligência artificial e pode errar. Não mande senha nem dado de cartão.</p>';
document.body.append(ba,bt,j);var ms=j.querySelector('.sol-msgs'),cp=j.querySelector('input'),fo=j.querySelector('form');
mini=SolRosto(bt.querySelector('.sol-mini'));mini.rosto({sorriso:.8,alegre:.1,corar:.4});
document.addEventListener('pointermove',function(e){var a=(aberta?j:bt).getBoundingClientRect(),x=(e.clientX-a.left-a.width/2)/420,y=(e.clientY-a.top-(aberta?120:30))/420;(aberta?grande:mini).olhar(x,y)},{passive:true});
var desce=function(){ms.scrollTop=ms.scrollHeight};
var balao=function(q,t){var p=cria('p','sol-m '+(q==='sol'?'dela':'meu'),t);ms.append(p);desce();return p};
var botoes=function(l){if(!l||!l.length)return;var d=cria('div','sol-bts');l.forEach(function(b){if(b.u!=='zap'&&!/^[a-z-]+\.html$/.test(b.u))return;if(b.u===pag)return;var a=cria('a','',b.t);a.href=b.u==='zap'?ZAP:b.u;if(b.u==='zap'){a.target='_blank';a.rel='noopener';a.className='z'}d.append(a)});if(d.children.length){ms.append(d);desce()}};
var ideias=function(){var d=cria('div','sol-ideias');IDEIAS.forEach(function(t){var b=cria('button','',t);b.type='button';b.onclick=function(){envia(t)};d.append(b)});ms.append(d)};
// se a IA mandar só a fala, o rosto sai do próprio texto
var palpite=function(t){var x=function(a,b){return a+Math.random()*(b-a)};if(/infelizmente|desculpa|que pena|não sei|sinto/i.test(t))return{sorriso:x(-.3,.1),sobrancelha:x(.4,.7),olhos:.75,inclina:x(.2,.6)};if(/!/.test(t))return{sorriso:x(.8,1),alegre:x(.1,.5),sobrancelha:x(.3,.7),corar:x(.3,.7),inclina:x(-.4,.4)};if(/\?$/.test(t))return{sorriso:x(.5,.8),sobrancelha:x(.4,.8),inclina:x(-.6,.6),vira:x(-.3,.3)};return{sorriso:x(.5,.8),sobrancelha:x(0,.3),inclina:x(-.2,.3)}};
var diz=function(t,rosto,bts,fim){var r=rosto&&Object.keys(rosto).length>1?rosto:palpite(t),p=balao('sol','');p.setAttribute('aria-label',t);grande.pensar(false);grande.rosto(r);grande.falar(t,function(x){p.textContent=x;desce()},function(){ocup=false;j.classList.remove('ocup');botoes(bts);fim&&fim();clearTimeout(tNada);tNada=setTimeout(function(){grande.rosto({sorriso:.6,inclina:(Math.random()-.5)*.5})},5000)})};
var envia=function(t){t=(t||'').trim();if(!t||ocup)return;ocup=true;j.classList.add('ocup');var i=ms.querySelector('.sol-ideias');i&&i.remove();conv.push({q:'eu',t:t});guarda();balao('eu',t);cp.value='';grande.pensar(true);var pt=cria('p','sol-m dela pts');pt.innerHTML='<i></i><i></i><i></i>';pt.setAttribute('aria-label','A Sol está pensando');ms.append(pt);desce();ev('mensagem_sol');
var c=new AbortController(),tm=setTimeout(function(){c.abort()},30000);
fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pagina:pag,mensagens:conv.slice(-9)}),signal:c.signal}).then(function(r){return r.json()}).then(function(d){if(!d.fala)throw 0;return d}).catch(function(){return{fala:'Minha conexão falhou agora. Tenta de novo daqui a pouco, ou chama o Felipe no WhatsApp.',rosto:{sorriso:-.2,sobrancelha:.6,olhos:.7,corar:.4,inclina:.4},botoes:[{t:'Chamar no WhatsApp',u:'zap'}],aviso:1}}).then(function(d){clearTimeout(tm);pt.remove();if(d.aviso)conv.pop();else conv.push({q:'sol',t:d.fala,b:d.botoes});guarda();diz(d.fala,d.rosto,d.botoes)})};
var abre=function(){if(aberta)return;aberta=true;ba.hidden=true;j.hidden=false;void j.offsetWidth;j.classList.add('ve');document.documentElement.classList.add('sol-aberta');bt.setAttribute('aria-expanded','true');if(!grande)grande=SolRosto(j.querySelector('.sol-gr'));ev('abriu_sol');
if(!ms.children.length){if(conv.length){conv.forEach(function(m){balao(m.q,m.t)});botoes((conv[conv.length-1]||{}).b);grande.rosto({sorriso:.9,alegre:.3,corar:.5})}else{ocup=true;setTimeout(function(){diz(OI,{sorriso:.95,alegre:.35,corar:.55,sobrancelha:.5,inclina:.35,brilho:.6},null,ideias)},350)}}
if(matchMedia('(min-width:700px)').matches)cp.focus({preventScroll:true})};
var fecha=function(){if(!aberta)return;aberta=false;j.classList.remove('ve');document.documentElement.classList.remove('sol-aberta');bt.setAttribute('aria-expanded','false');setTimeout(function(){if(!aberta)j.hidden=true},260);bt.focus({preventScroll:true})};
bt.onclick=function(){aberta?fecha():abre()};ba.onclick=abre;j.querySelector('.sol-x').onclick=fecha;fo.onsubmit=function(e){e.preventDefault();envia(cp.value)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')fecha()});
// convite: uma vez por visita
var viu;try{viu=sessionStorage.getItem('sol_convite')}catch(e){}
if(!viu&&!conv.length)setTimeout(function(){if(aberta)return;ba.hidden=false;mini.rosto({sorriso:1,alegre:.5,corar:.6,inclina:.4});mini.falar(OI);try{sessionStorage.setItem('sol_convite',1)}catch(e){}setTimeout(function(){ba.hidden=true;mini.rosto({sorriso:.8,corar:.4})},9000)},3500);
window.Sol={abrir:abre,falar:envia};
})();
