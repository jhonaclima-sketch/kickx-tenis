
var COLORS=[
 {id:'preto',name:'Preto Ônix',hex:'#171717',img:'tenis-preto.jpg'},
 {id:'volt',name:'Volt Neon',hex:'#c9f31d',img:'tenis-volt.jpg'},
 {id:'vermelho',name:'Vermelho Fogo',hex:'#e8232a',img:'tenis-vermelho.jpg'},
 {id:'azul',name:'Azul Maré',hex:'#2f7fd0',img:'tenis-azul.jpg'},
 {id:'laranja',name:'Laranja Solar',hex:'#ff7a1a',img:'tenis-laranja.jpg'},
 {id:'branco',name:'Branco Gelo',hex:'#f2f2f2',img:'tenis-branco.jpg'}
];
var PRODUCTS=[
 {id:1,name:'Air Motion Volt',cat:'corrida',catLabel:'Corrida · placa de carbono',price:749.9,old:999.9,img:'tenis-volt.jpg',tag:'Lançamento',desc:'Placa de propulsão e espuma ultraleve para dias de prova. O queridinho de quem busca recorde pessoal.'},
 {id:2,name:'Air Motion Preto Ônix',cat:'corrida',catLabel:'Corrida · amortecimento máximo',price:649.9,old:899.9,img:'tenis-preto.jpg',tag:'Mais vendido',desc:'Bolsa de ar visível de ponta a ponta e cabedal respirável para rodagens longas com conforto.'},
 {id:3,name:'Velocity Vermelho Fogo',cat:'treino',catLabel:'Treino · estabilidade',price:499.9,old:649.9,img:'tenis-vermelho.jpg',tag:'-23%',desc:'Base larga e solado firme para musculação, funcional e treinos de alta intensidade.'},
 {id:4,name:'Flow Azul Maré',cat:'corrida',catLabel:'Corrida · leveza diária',price:549.9,old:699.9,img:'tenis-azul.jpg',tag:'',desc:'Transição suave do calcanhar à ponta, ideal para treinos diários de 5 a 15 km.'},
 {id:5,name:'Ignite Laranja Solar',cat:'treino',catLabel:'Treino · energia',price:479.9,old:599.9,img:'tenis-laranja.jpg',tag:'',desc:'Espuma responsiva e ajuste firme no médio-pé para acelerar sem perder o controle.'},
 {id:6,name:'Court Branco Gelo',cat:'casual',catLabel:'Casual · couro premium',price:429.9,old:549.9,img:'tenis-branco.jpg',tag:'Novo',desc:'O clássico branco repaginado: couro macio, sola alta e conforto para o dia todo.'}
];
var LAYERS=[
 {n:'Cabedal respirável',d:'Mesh técnico de peça única que abraça o pé e ventila a cada passada, sem costuras que machucam.',v:94,l:'Ventilação'},
 {n:'Cadarços que travam',d:'Sistema de amarração assimétrico que distribui a pressão e mantém o calcanhar no lugar, mesmo no sprint final.',v:88,l:'Ajuste'},
 {n:'Bolsa de ar visível',d:'A câmara de ar de ponta a ponta absorve o impacto e devolve até 92% da energia para o próximo passo.',v:92,l:'Retorno de energia'},
 {n:'Sola de alta tração',d:'Borracha com desenho em espinha de peixe: aderência no asfalto seco e molhado, com desgaste lento.',v:90,l:'Tração'}
];
var SIZES=[34,35,36,37,38,39,40,41,42,43,44];
var money=function(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})};
var $=function(id){return document.getElementById(id)};

/* marquee */
(function(){var words='Feito para ir além ✦ Frete grátis acima de R$ 399 ✦ 6x sem juros ✦ Troca grátis em 30 dias ✦ ';
$('marquee').innerHTML='<span>'+words.repeat(3)+'</span><span>'+words.repeat(3)+'</span>'})();

/* hero tilt */
var stage=$('heroStage'),card=$('heroCard');
function tilt(x,y){card.style.transform='rotateY('+x+'deg) rotateX('+(-y)+'deg)'}
stage.addEventListener('pointermove',function(e){var r=stage.getBoundingClientRect();tilt(((e.clientX-r.left)/r.width-.5)*16,((e.clientY-r.top)/r.height-.5)*12)});
stage.addEventListener('pointerleave',function(){tilt(0,0)});

/* counters */
document.querySelectorAll('[data-count]').forEach(function(el){
 var target=+el.dataset.count,t0=null;
 function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step);
});

/* configurator */
var curColor=COLORS[0],curSize=40,curQty=1;
var sw=$('swatches');
COLORS.forEach(function(c){
 var b=document.createElement('button');b.type='button';b.className='swatch'+(c===curColor?' on':'');
 b.setAttribute('aria-label','Cor '+c.name);b.innerHTML='<i style="background:'+c.hex+'"></i>';
 b.onclick=function(){curColor=c;sw.querySelectorAll('.swatch').forEach(function(s){s.classList.remove('on')});b.classList.add('on');
  var img=$('stageImg');img.style.opacity=0;setTimeout(function(){img.src=c.img;img.style.opacity=1},220);
  $('colorName').textContent='Cor: '+c.name;};
 sw.appendChild(b);
});
function buildSizes(el,get,set){
 el.innerHTML='';
 SIZES.forEach(function(s){var b=document.createElement('button');b.type='button';b.className='size'+(get()===s?' on':'');b.textContent=s;
  b.onclick=function(){set(s);el.querySelectorAll('.size').forEach(function(x){x.classList.remove('on')});b.classList.add('on')};el.appendChild(b)});
}
buildSizes($('sizes'),function(){return curSize},function(s){curSize=s});
$('qMinus').onclick=function(){curQty=Math.max(1,curQty-1);$('qVal').textContent=curQty};
$('qPlus').onclick=function(){curQty=Math.min(9,curQty+1);$('qVal').textContent=curQty};

/* drag rotate */
var drag=null,deg=0;
var st=$('stage');
st.addEventListener('pointerdown',function(e){drag={x:e.clientX,d:deg};st.setPointerCapture(e.pointerId)});
st.addEventListener('pointermove',function(e){if(!drag)return;deg=drag.d+(e.clientX-drag.x)*.7;
 var img=$('stageImg');var norm=((deg%360)+360)%360;
 img.style.transform='rotateY('+(Math.sin(deg*Math.PI/180)*24)+'deg) scale('+(1-Math.abs(Math.sin(deg*Math.PI/180))*.06)+')';
 $('degLabel').textContent=Math.round(norm)+'°'});
['pointerup','pointercancel'].forEach(function(ev){st.addEventListener(ev,function(){drag=null})});

/* layers */
var layersEl=$('layers');
LAYERS.forEach(function(l,i){
 var b=document.createElement('button');b.type='button';b.className='layer'+(i===0?' on':'');
 b.innerHTML='<b><span>0'+(i+1)+'</span>'+l.n+'</b><p>'+l.d+'</p><span class="bar"><i data-w="'+l.v+'"></i></span><p style="display:none"></p>';
 b.onclick=function(){layersEl.querySelectorAll('.layer').forEach(function(x){x.classList.remove('on')});b.classList.add('on');animateBars()};
 layersEl.appendChild(b);
});
function animateBars(){layersEl.querySelectorAll('.layer.on .bar i').forEach(function(i){i.style.width='0';requestAnimationFrame(function(){i.style.width=i.dataset.w+'%'})})}
animateBars();

/* collection */
var grid=$('grid');
function renderGrid(f){
 grid.innerHTML='';
 PRODUCTS.filter(function(p){return f==='todos'||p.cat===f}).forEach(function(p){
  var d=document.createElement('article');d.className='card reveal in';
  d.innerHTML='<div class="ph">'+(p.tag?'<span class="tag">'+p.tag+'</span>':'')+'<img src="'+p.img+'" alt="Tênis '+p.name+'"></div>'+
   '<div class="body"><h3>'+p.name+'</h3><p class="cat">'+p.catLabel+'</p>'+
   '<div class="row"><span class="p">'+money(p.price)+'<small>6x de '+money(p.price/6)+' sem juros</small></span>'+
   '<button class="add" type="button">Ver detalhes</button></div></div>';
  d.querySelector('.add').onclick=function(){openModal(p)};
  d.querySelector('.ph').onclick=function(){openModal(p)};
  grid.appendChild(d);
 });
}
renderGrid('todos');
$('filters').addEventListener('click',function(e){
 var b=e.target.closest('.filter');if(!b)return;
 document.querySelectorAll('.filter').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
 renderGrid(b.dataset.f);
});

/* cart */
var cart=[];
function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)}
function addToCart(name,price,img,size,qty){
 var key=name+'|'+size;
 var found=cart.filter(function(i){return i.key===key})[0];
 if(found)found.qty+=qty;else cart.push({key:key,name:name,price:price,img:img,size:size,qty:qty});
 renderCart();toast(name+' (tam. '+size+') no carrinho ✓');
}
function renderCart(){
 var count=cart.reduce(function(a,i){return a+i.qty},0);
 var total=cart.reduce(function(a,i){return a+i.price*i.qty},0);
 $('cartCount').textContent=count;
 $('total').textContent=money(total);
 var goal=399;
 $('shipText').innerHTML=total>=goal?'Você ganhou <b style="color:var(--volt)">frete grátis</b> 🎉':'Faltam <b>'+money(goal-total)+'</b> para frete grátis';
 $('shipBar').style.width=Math.min(total/goal*100,100)+'%';
 var box=$('items');box.innerHTML='';
 if(!cart.length){box.innerHTML='<div class="empty">Seu carrinho está vazio.<br>Escolha um tênis e comece a correr.</div>';return}
 cart.forEach(function(i,idx){
  var d=document.createElement('div');d.className='item';
  d.innerHTML='<img src="'+i.img+'" alt=""><div><b>'+i.name+'</b><small>Tamanho '+i.size+' · '+money(i.price)+'</small>'+
   '<span class="qty"><button type="button" data-a="-" aria-label="Diminuir">−</button><b>'+i.qty+'</b><button type="button" data-a="+" aria-label="Aumentar">+</button></span></div>'+
   '<div style="text-align:right"><b>'+money(i.price*i.qty)+'</b><br><button class="rm" type="button">Remover</button></div>';
  d.querySelector('[data-a="-"]').onclick=function(){i.qty--;if(i.qty<1)cart.splice(idx,1);renderCart()};
  d.querySelector('[data-a="+"]').onclick=function(){i.qty=Math.min(9,i.qty+1);renderCart()};
  d.querySelector('.rm').onclick=function(){cart.splice(idx,1);renderCart()};
  box.appendChild(d);
 });
}
renderCart();
function openDrawer(o){$('drawer').classList.toggle('open',o);$('overlay').classList.toggle('open',o)}
$('openCart').onclick=function(){openDrawer(true)};
$('closeCart').onclick=function(){openDrawer(false)};
$('overlay').onclick=function(){openDrawer(false);closeModalFn()};
$('addConfig').onclick=function(){addToCart('KICKX Air Motion '+curColor.name,649.9,curColor.img,curSize,curQty);openDrawer(true)};
$('checkout').onclick=function(){
 if(!cart.length){toast('Adicione um tênis primeiro');return}
 var lines=cart.map(function(i){return '• '+i.qty+'x '+i.name+' (tam. '+i.size+') — '+money(i.price*i.qty)});
 var total=cart.reduce(function(a,i){return a+i.price*i.qty},0);
 var msg='Olá, KICKX! Quero finalizar meu pedido:\n'+lines.join('\n')+'\nTotal: '+money(total);
 window.open('https://wa.me/5542999999999?text='+encodeURIComponent(msg),'_blank');
};

/* modal */
var mProduct=null,mSize=40,mQty=1;
function openModal(p){
 mProduct=p;mSize=40;mQty=1;$('mqVal').textContent=1;
 $('mImg').src=p.img;$('mImg').alt='Tênis '+p.name;
 $('mCat').textContent=p.catLabel;$('mName').textContent=p.name;$('mDesc').textContent=p.desc;
 $('mPrice').innerHTML='<s>'+money(p.old)+'</s>'+money(p.price)+'<small>ou 6x de '+money(p.price/6)+' sem juros · Pix com 10% off</small>';
 buildSizes($('mSizes'),function(){return mSize},function(s){mSize=s});
 $('modal').classList.add('open');$('overlay').classList.add('open');
}
function closeModalFn(){$('modal').classList.remove('open');if(!$('drawer').classList.contains('open'))$('overlay').classList.remove('open')}
$('closeModal').onclick=closeModalFn;
$('modal').addEventListener('click',function(e){if(e.target===$('modal'))closeModalFn()});
$('mqMinus').onclick=function(){mQty=Math.max(1,mQty-1);$('mqVal').textContent=mQty};
$('mqPlus').onclick=function(){mQty=Math.min(9,mQty+1);$('mqVal').textContent=mQty};
$('mAdd').onclick=function(){if(!mProduct)return;addToCart(mProduct.name,mProduct.price,mProduct.img,mSize,mQty);closeModalFn();openDrawer(true)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){openDrawer(false);closeModalFn()}});

/* reveal + parallax */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var px=[[$('techImg'),.06],[$('storeImg'),.06]];
window.addEventListener('scroll',function(){
 px.forEach(function(pair){var img=pair[0];if(!img)return;var r=img.parentElement.getBoundingClientRect();
  if(r.bottom>0&&r.top<innerHeight)img.style.transform='translateY('+((r.top+r.height/2-innerHeight/2)*-pair[1])+'px)'});
},{passive:true});
