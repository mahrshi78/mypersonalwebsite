const nav=document.querySelector('nav'),btn=document.querySelector('#toggle');
function menu(show){nav.classList.toggle('open',show);btn.setAttribute('aria-expanded',show)}
btn.onclick=()=>menu(!nav.classList.contains('open'));
document.onclick=e=>{if(!btn.contains(e.target))menu(false)};
document.onkeydown=e=>{if(e.key==='Escape')menu(false)};

const form=document.querySelector('.mail');
if(form)form.onsubmit=e=>{
 e.preventDefault();
 const f=new FormData(form);
 location.href='mailto:mahrshiupadhyay99@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+f.get('name'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('email'));
};
if(document.querySelector('canvas')){
const oldPage=location.hash.slice(1);
if(['skills','projects','experience','education','contact'].includes(oldPage))location.replace(oldPage+'.html');
const c=document.querySelector('canvas'),g=c.getContext('2d');g.scale(2,2);g.translate(300,300);
let seed=123;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
for(let i=0;i<2100;i++){let t=rand()*6.28,r=105+rand()*187;dot(Math.cos(t)*r,Math.sin(t)*r,rand()*1.15,'rgba(30,108,209,'+rand()*.56+')')}
for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.strokeStyle='#397dd990';g.lineWidth=1.6;g.beginPath();g.moveTo(-200,-236);g.lineTo(-232,-236);g.lineTo(-232,-204);g.stroke()}
g.rotate(.36);
function ridge(x,y,k,t){
 x+=17*Math.sin(y/56+.5)+7*Math.sin(y/32+x/75)+.0005*y*y;
 y+=8*Math.sin(x/61)+4*Math.sin(y/40+x/30);
 let edge=1-(x/177)**2-(y/224)**2;
 if(edge<-.12)return;
 let a=Math.min(1,Math.max(.02,(edge+.12)*4))*(.66+.34*Math.sin(t*3+k*.5)**2);
 if(edge<.08&&rand()<.55){x+=rand()*26-13;y+=rand()*26-13}
 let col=y>65?'15,68,179':x>65?'19,110,215':'0,144,182';
 dot(x,y,4,'rgba('+col+','+a*.1+')');dot(x,y,1.55+rand()*.6,'rgba('+col+','+a+')');
}
for(let k=0;k<21;k++){
 let r=6+10*k,h=1.16*r+8;
 for(let t=0;t<Math.PI;t+=4.7/(r+4)){if(k%4===2&&t>1.95&&t<2.13)continue;ridge(-r*Math.cos(t),-24-h*Math.sin(t),k,t)}
 for(let side of [-1,1])for(let y=-24;y<234;y+=4.6){
 let v=(y+24)/250,x=side*r-64*v*v+20*Math.sin(v*5)*v;
 if((k%5===2&&y>66&&y<81&&side===1)||(k%6===3&&y>10&&y<27&&side===-1))continue;
 ridge(x,y,k,y/60)}
}
}