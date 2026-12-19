const businesses=[['Next Studio','Websites · AI · Technology','Webs · IA · Tecnología','#39d9ff','studio','https://www.nextstudio.agency',36],['Next Print NY','Printing · Signs · Branding','Impresión · Rótulos · Marca','#ca80ff','print','https://nextprintnyc.com',42],['Next Custom Shirts','Design · Customize · Shop','Diseña · Personaliza · Compra','#39efba','shirts','https://www.nextcustomshirts.com',48],['Next Pro Plumbing & Maintenance','Plumbing · Maintenance','Plomería · Mantenimiento','#ffb65d','pro','https://www.nextproplumbing.com/',54]];let es=location.pathname.startsWith("/es/"),paused=matchMedia('(prefers-reduced-motion: reduce)').matches;const $=id=>document.getElementById(id);function render(){document.querySelectorAll('[data-en]').forEach(el=>el.textContent=es?el.dataset.es:el.dataset.en);localStorage.setItem('nv-lang',es?'es':'en');document.documentElement.lang=es?'es-US':'en-US';$('lang').textContent=es?'EN':'ES';if($('tag'))$('tag').textContent=es?'EL FUTURO ESTÁ CONECTADO':'THE FUTURE IS CONNECTED';if($('title'))$('title').textContent=es?'Un mundo. Infinitas posibilidades.':'One world. Infinite possibilities.';if($('intro'))$('intro').textContent=es?'Explora nuestro universo de negocios.':'Explore our connected business universe.';if($('heading'))$('heading').textContent=es?'Seis mundos. Una visión.':'Six worlds. One vision.';if($('explore'))$('explore').textContent=es?'Explorar ↓':'Explore ↓';motionLabel()}function motionLabel(){document.body.classList.toggle('paused',paused);$('motion').textContent=paused?(es?'Reanudar':'Play motion'):(es?'Pausar':'Pause motion')}$('lang').addEventListener('click',()=>localStorage.setItem('nv-lang',es?'en':'es'));$('motion').onclick=()=>{paused=!paused;motionLabel()};render();const c=$('planet');if(c){const x=c.getContext('2d');let t=0,last=0;function draw(ms){let dt=Math.min(50,ms-last||0);last=ms;if(!paused)t+=dt/1000;const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);let cx=w/2,cy=h/2,r=Math.min(w*.26,h*.29);let glow=x.createRadialGradient(cx,cy,r*.5,cx,cy,r*1.9);glow.addColorStop(0,'#0874c755');glow.addColorStop(1,'#0874c700');x.fillStyle=glow;x.fillRect(0,0,w,h);for(let i=0;i<160;i++){x.fillStyle=`rgba(120,210,255,${.15+.35*(i%5)/5})`;x.fillRect((i*137.51)%w,(i*73.17)%h,1.3,1.3)}let g=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.08,cx,cy,r);g.addColorStop(0,'#226c9e');g.addColorStop(.75,'#08284c');g.addColorStop(1,'#03101f');x.fillStyle=g;x.shadowColor='#21c8ff';x.shadowBlur=28;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.shadowBlur=0;for(let i=0;i<1800;i++){let y=1-2*(i+.5)/1800,k=Math.sqrt(1-y*y),a=i*2.399963+t*Math.PI/30,z=k*Math.sin(a);if(z>0){x.fillStyle=`rgba(77,211,255,${.12+z*.7})`;x.beginPath();x.arc(cx+k*Math.cos(a)*r,cy+y*r,Math.max(.5,r/160),0,7);x.fill()}}businesses.forEach((b,i)=>{x.save();x.translate(cx,cy);x.rotate(i*.75+t*.018);x.strokeStyle=b[3]+'99';x.lineWidth=1.5;x.beginPath();x.ellipse(0,0,r*1.65,r*.63,0,0,7);x.stroke();let a=t*.25+i*1.57;x.fillStyle=b[3];x.shadowColor=b[3];x.shadowBlur=15;x.beginPath();x.arc(Math.cos(a)*r*1.65,Math.sin(a)*r*.63,4,0,7);x.fill();x.restore()});requestAnimationFrame(draw)}requestAnimationFrame(draw);
}
const form=$('contactForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const subject='NextVersa — '+$('division').value;const body=`${es?'Nombre':'Name'}: ${$('name').value}\nEmail: ${$('email').value}\n${es?'Teléfono':'Phone'}: ${$('phone').value}\n\n${$('message').value}`;location.href='mailto:nextversa.com@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
const stage=document.querySelector('.cinematic main');if(stage){const reduce=matchMedia('(prefers-reduced-motion: reduce)');stage.addEventListener('pointermove',e=>{if(paused||reduce.matches||e.pointerType==='touch')return;const b=stage.getBoundingClientRect();stage.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5)*18+'px');stage.style.setProperty('--my',((e.clientY-b.top)/b.height-.5)*12+'px');});stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--mx','0px');stage.style.setProperty('--my','0px')});}

// V6: honor the existing motion toggle for the animated artwork.
const editorArt=document.querySelector(".editor-pro-scene img");if(editorArt){const syncEditorArt=()=>{const next=paused||matchMedia("(prefers-reduced-motion: reduce)").matches?"/assets/editor-pro.webp":"/assets/editor-pro.gif";if(editorArt.getAttribute("src")!==next)editorArt.setAttribute("src",next)};syncEditorArt();$("motion").addEventListener("click",syncEditorArt);matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",syncEditorArt)}

// Keep desktop copy intact when the viewport changes.
{
  const mobile = matchMedia('(max-width:600px)');
  const labels = {
    'Next Studio':['Website Design','Diseño de sitios web'],
    'Next Print NY':['Printing & Signs','Impresión y letreros'],
    'Next Custom Shirts':['Custom T-Shirts','Camisetas personalizadas'],
    'Next QR Barcode':['Free QR & Barcode Generator','Generador de QR y códigos de barras'],
    'NextPrint Editor Pro':['Design for Print','Diseños para imprimir']
  };
  const changes = [];
  function mobileText(node, text) {
    const original = node.textContent;
    changes.push(() => {node.textContent = mobile.matches ? text : original});
  }
  document.querySelectorAll('#cards .info').forEach(info => {
    const label = labels[info.querySelector('h3').textContent.trim()];
    if (label) mobileText(info.querySelector('p'), label[es ? 1 : 0]);
  });
  if ($('heading')) mobileText($('heading'), es ? 'Nuestros servicios' : 'Our services');
  document.querySelectorAll('p[data-en*="plumbing"]').forEach(p => {
    mobileText(p,p.textContent.replace('custom apparel, plumbing and maintenance','and custom apparel')
      .replace('ropa personalizada, plomería y mantenimiento','y ropa personalizada'));
  });
  const plumbing = [...document.querySelectorAll('option')].find(o => o.textContent.includes('Next Pro Plumbing'));
  if (plumbing) {
    const marker = document.createComment('desktop service');
    plumbing.before(marker);
    changes.push(() => mobile.matches ? plumbing.remove() : marker.after(plumbing));
  }
  const updateMobile = () => changes.forEach(apply => apply());
  mobile.addEventListener('change',updateMobile);
  updateMobile();
}
