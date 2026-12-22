const cfg={rows:10,seats:16,screenW:12,screenY:4,first:6,rowGap:1.1,seatGap:.85,rise:.12,eye:1.2};
let chosen={r:5,s:7},compare=[];
const $=id=>document.getElementById(id),letter=r=>String.fromCharCode(65+r),id=(r,s)=>letter(r)+String(s+1).padStart(2,'0');
function pos(r,s){return{x:(s-(cfg.seats-1)/2)*cfg.seatGap,z:cfg.first+r*cfg.rowGap,y:r*cfg.rise};}
function metrics(r,s){const p=pos(r,s),ey=p.y+cfg.eye,dx=p.x,dz=p.z;
 const horizontal=Math.atan2(dx,dz)*180/Math.PI,dist=Math.hypot(dx,dz,cfg.screenY-ey);
 const vertical=Math.atan2(cfg.screenY-ey,Math.hypot(dx,dz))*180/Math.PI;
 const apparent=2*Math.atan((cfg.screenW/2)/dist)*180/Math.PI;
 return{dist,horizontal,vertical,apparent,...p,ey};}
function drawSeats(){const root=$('seatgrid');root.innerHTML='';
 for(let r=0;r<cfg.rows;r++){const row=document.createElement('div');row.className='row';const lab=document.createElement('span');lab.className='rowname';lab.textContent=letter(r);row.append(lab);
 for(let s=0;s<cfg.seats;s++){const b=document.createElement('button');b.className='seat'+(chosen.r===r&&chosen.s===s?' sel':'');b.title='Seat '+id(r,s);b.setAttribute('aria-label','Seat '+id(r,s));b.addEventListener('click',()=>{chosen={r,s};render();});row.append(b);}root.append(row);}
 $('selectedSeat').textContent=letter(chosen.r)+' · '+String(chosen.s+1).padStart(2,'0');$('seatTag').textContent=id(chosen.r,chosen.s);}
function renderStats(){const m=metrics(chosen.r,chosen.s);$('distance').textContent=m.dist.toFixed(1)+' m';$('horizontal').textContent=(m.horizontal>=0?'+':'')+m.horizontal.toFixed(1)+'°';$('vertical').textContent=m.vertical.toFixed(1)+'°';$('width').textContent=m.apparent.toFixed(1)+'°';}
function canvasView(){const c=$('view'),rect=c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);c.width=Math.max(1,Math.floor(rect.width*dpr));c.height=Math.max(1,Math.floor(rect.height*dpr));const x=c.getContext('2d');x.scale(dpr,dpr);const w=rect.width,h=rect.height;
 x.fillStyle='#111925';x.fillRect(0,0,w,h);
 const m=metrics(chosen.r,chosen.s),cx=w/2, horizon=h*.37;
 // Subtle auditorium side walls and floor perspective.
 const grad=x.createLinearGradient(0,horizon,0,h);grad.addColorStop(0,'#202d40');grad.addColorStop(1,'#080c13');x.fillStyle=grad;x.beginPath();x.moveTo(0,horizon);x.lineTo(w,horizon);x.lineTo(w,h);x.lineTo(0,h);x.fill();
 x.strokeStyle='#35445a';x.lineWidth=1;x.beginPath();x.moveTo(0,horizon);x.lineTo(cx,h*.15);x.lineTo(w,horizon);x.stroke();
 // Screen apparent size uses angular width and vertical angle, normalized for a clean preview.
 const ang=Math.min(105,m.apparent),sw=Math.min(w*.78,Math.max(w*.2,(ang/90)*w*.66)),sh=sw*.42;
 const sy=Math.max(h*.13,Math.min(h*.42,horizon-(m.vertical*.55)));
 x.shadowColor='#a9c9f5';x.shadowBlur=18;x.fillStyle='#dce8f7';x.fillRect(cx-sw/2,sy,sw,sh);x.shadowBlur=0;
 const sg=x.createLinearGradient(cx-sw/2,sy,cx+sw/2,sy+sh);sg.addColorStop(0,'#c7d8ef');sg.addColorStop(.5,'#f1f4f8');sg.addColorStop(1,'#b8cce7');x.fillStyle=sg;x.fillRect(cx-sw/2,sy,sw,sh);
 x.fillStyle='#65768d';x.font='10px system-ui';x.textAlign='center';x.fillText('SCREEN',cx,sy+sh/2+3);
 // Seat backs in front: simple perspective silhouettes, illustrative only.
 for(let i=0;i<7;i++){const yy=h*.58+i*13,scale=.48+i*.105,count=7;for(let j=0;j<count;j++){const xx=cx+(j-(count-1)/2)*28*scale;const ww=16*scale,hh=14*scale;x.fillStyle=i%2?'#303d50':'#3a485d';x.beginPath();x.roundRect(xx-ww/2,yy-hh/2,ww,hh,3);x.fill();}}
 // vignette and selected seat marker
 const vg=x.createRadialGradient(cx,h*.48,Math.min(w,h)*.18,cx,h*.48,Math.max(w,h)*.7);vg.addColorStop(0,'#00000000');vg.addColorStop(1,'#00000088');x.fillStyle=vg;x.fillRect(0,0,w,h);
 x.fillStyle='#edbd73';x.font='10px system-ui';x.textAlign='left';x.fillText('VIEW FROM '+id(chosen.r,chosen.s),12,18);
}
function renderCompare(){const root=$('compareList');root.innerHTML='';compare.forEach(q=>{const m=metrics(q.r,q.s),b=document.createElement('span');b.className='chip';b.textContent=id(q.r,q.s)+' · '+m.dist.toFixed(1)+'m · '+m.horizontal.toFixed(1)+'° H';root.append(b);});}
function render(){drawSeats();renderStats();canvasView();renderCompare();}
$('addCompare').addEventListener('click',()=>{if(compare.some(q=>q.r===chosen.r&&q.s===chosen.s))return;if(compare.length===3)compare.shift();compare.push({...chosen});renderCompare();});
$('clearCompare').addEventListener('click',()=>{compare=[];renderCompare();});
$('apply').addEventListener('click',()=>{const pairs=[['sw','screenW'],['sh','screenY'],['fd','first'],['rs','rowGap'],['ss','seatGap'],['fr','rise']];for(const [el,key] of pairs){const v=Number($(el).value);if(Number.isFinite(v)&&v>0)cfg[key]=v;}render();});
window.addEventListener('resize',canvasView);render();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
