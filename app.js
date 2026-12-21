const menu=document.querySelector('.menu'), nav=document.querySelector('#navigation');
const setMenu=open=>{menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');nav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);};
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});
window.matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
document.querySelector('#inquiry').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const txt=['Hola, quiero solicitar una propuesta a PEPAPAN.','Nombre: '+data.get('nombre'),'Correo: '+data.get('correo'),'Servicio: '+data.get('motivo'),'Mensaje: '+data.get('mensaje')].join('\n');const a=document.createElement('a');a.href='https://wa.me/5491158604440?text='+encodeURIComponent(txt);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove();document.querySelector('#form-status').textContent='Se abrió WhatsApp con tu consulta. Enviá el mensaje para que llegue a PEPAPAN.';});
document.querySelector('#copy-cuit').addEventListener('click',async e=>{try{await navigator.clipboard.writeText('30-71703595-6');e.target.textContent='Copiado';}catch{e.target.textContent='No disponible';}});
const serviceInfo={
medios:['Planificación y compra de medios','Propuesta de estrategia de difusión para conectar los objetivos de comunicación con canales y formatos pertinentes.',['Análisis de objetivos y audiencia','Plan de medios y presupuesto','Selección de formatos y calendario','Seguimiento y evaluación'],'Planificación de medios'],
digital:['Publicidad digital y paid media','Campañas orientadas a visibilidad, interacción y conversión en canales digitales.',['Planificación de Meta Ads y Google Ads','Definición de audiencias y presupuestos','Evaluación de anuncios y métricas','Propuestas de mejora'],'Publicidad digital'],
captacion:['Captación de clientes y performance','Acciones orientadas a obtener consultas y oportunidades comerciales.',['Mensajes y propuestas comerciales','Campañas de generación de prospectos','Segmentación de público objetivo','Seguimiento de conversiones'],'Captación comercial'],
estrategia:['Estrategia y posicionamiento','Definición del enfoque de comunicación para una mayor claridad y diferenciación de marca.',['Análisis de contexto y audiencia','Definición de mensajes','Planificación de lanzamientos y promociones'],'Marketing estratégico'],
creatividad:['Creatividad y producción','Propuestas creativas para materiales publicitarios y contenidos de marca.',['Concepto y dirección de arte','Diseño de anuncios','Propuestas de producción audiovisual','Adaptación a formatos digitales'],'Creatividad y contenido audiovisual'],
redes:['Comunicación y redes sociales','Planificación de contenidos con una presencia consistente de marca.',['Calendario editorial','Contenidos institucionales y comerciales','Adaptación a plataformas','Evaluación de alcance e interacción'],'Comunicación institucional y redes']
};
const dialog=document.querySelector('#service-dialog');let selectedService;
document.querySelectorAll('.service-open').forEach(btn=>btn.addEventListener('click',()=>{selectedService=serviceInfo[btn.dataset.service];document.querySelector('#service-title').textContent=selectedService[0];document.querySelector('#service-detail').textContent=selectedService[1];const list=document.querySelector('#service-points');list.replaceChildren(...selectedService[2].map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));dialog.showModal();}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.querySelector('#service-contact').addEventListener('click',()=>{if(selectedService)document.querySelector('#topic').value=selectedService[3];dialog.close();document.querySelector('#contacto').scrollIntoView({behavior:'smooth'});});
const mediaSets={digital:[['Buscadores','Publicidad en momentos de búsqueda activa.'],['Redes sociales','Difusión segmentada y generación de demanda.'],['Video digital','Formatos audiovisuales y alcance online.'],['Display y portales','Formatos de visibilidad publicitaria.']],tradicional:[['Televisión','Formatos de difusión audiovisual.'],['Radio','Comunicación a públicos locales y regionales.'],['Vía pública','Visibilidad en espacios físicos.'],['Prensa','Espacios y formatos editoriales.']],contenido:[['Contenido de marca','Piezas visuales y mensajes comerciales.'],['Comunidades','Comunicación con audiencias relevantes.'],['Creadores','Formatos de colaboración a evaluar.'],['Eventos','Experiencias de marca y difusión promocional.']]};
document.querySelectorAll('.media-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.media-tab').forEach(other=>{other.classList.toggle('active',other===btn);other.setAttribute('aria-pressed',String(other===btn));});document.querySelector('#media-panel').replaceChildren(...mediaSets[btn.dataset.media].map(([name,desc])=>{const div=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=name;p.textContent=desc;div.append(h,p);return div;}));}));
// Keep the branded opening brief and remove it even if an asset is slow.
(()=>{const root=document.documentElement;const finish=()=>{const delay=Math.max(0,1050-performance.now());setTimeout(()=>{root.classList.remove('loading-intro');setTimeout(()=>root.classList.add('ready'),180);},delay);};if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});window.addEventListener('pageshow',e=>{if(e.persisted){root.classList.remove('loading-intro');root.classList.add('ready');}});setTimeout(()=>root.classList.add('ready'),3200);})();

// Header: transparent over the hero, frosted after scrolling, hidden while scrolling down.
(()=>{const header=document.querySelector('.header');let last=window.scrollY,ticking=false;
const update=()=>{const y=window.scrollY;header.classList.toggle('scrolled',y>30);
header.classList.toggle('hidden',y>last&&y>window.innerHeight*.8&&!document.body.classList.contains('menu-open'));last=y;ticking=false;};
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});update();})();
// Reveal sections on scroll.
(()=>{const items=document.querySelectorAll('[data-reveal]');
if(!('IntersectionObserver' in window)){items.forEach(el=>el.classList.add('in'));return;}
const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{rootMargin:'0px 0px -8% 0px',threshold:.12});
items.forEach(el=>io.observe(el));})();
// Pointer-follow light on service cards.
document.querySelectorAll('.service-grid article').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--mx',(e.clientX-r.left)+'px');card.style.setProperty('--my',(e.clientY-r.top)+'px');}));
// Subtle ambient particles in the hero.
(()=>{const canvas=document.getElementById('hero-particles');if(!canvas||!canvas.getContext)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const ctx=canvas.getContext('2d');let w,h,dpr,parts=[],running=true,raf;
const resize=()=>{dpr=Math.min(window.devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
const n=Math.round(Math.min(110,Math.max(36,w*h/14000)));
parts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.3,vx:(Math.random()-.5)*.12,vy:-(Math.random()*.22+.04),a:Math.random()*.55+.15,t:Math.random()*Math.PI*2}));};
const draw=()=>{ctx.clearRect(0,0,w,h);
for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.t+=.015;if(p.y<-5){p.y=h+5;p.x=Math.random()*w;}if(p.x<-5)p.x=w+5;if(p.x>w+5)p.x=-5;
const alpha=p.a*(.6+.4*Math.sin(p.t));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(180,220,255,'+alpha+')';ctx.shadowBlur=p.r>1.2?8:0;ctx.shadowColor='rgba(124,196,255,.8)';ctx.fill();}
if(running)raf=requestAnimationFrame(draw);};
resize();draw();let rt;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(resize,150);});
new IntersectionObserver(([en])=>{const vis=en.isIntersecting&&!document.hidden;if(vis&&!running){running=true;draw();}else if(!vis){running=false;cancelAnimationFrame(raf);}}).observe(canvas);
document.addEventListener('visibilitychange',()=>{if(document.hidden){running=false;cancelAnimationFrame(raf);}else if(!running&&canvas.getBoundingClientRect().bottom>0){running=true;draw();}});})();

// Highlight the nav link of the section in view.
(()=>{const links=[...document.querySelectorAll('#navigation a:not(.navcontact)')];const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const io=new IntersectionObserver(es=>es.forEach(e=>{const a=map.get(e.target.id);if(a&&e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l===a));}}),{rootMargin:'-45% 0px -50% 0px'});
map.forEach((a,id)=>{const el=document.getElementById(id);if(el)io.observe(el);});
new IntersectionObserver(([e])=>{if(e.isIntersecting)links.forEach(l=>l.classList.remove('active'));},{threshold:.4}).observe(document.querySelector('.vhero'));})();
