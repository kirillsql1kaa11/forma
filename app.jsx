import React from 'react'
import {createRoot} from 'react-dom/client'
import {BorderBeam} from 'border-beam'
const $=s=>document.querySelector(s),root=createRoot($('#root')),reduce=matchMedia('(prefers-reduced-motion: reduce)'),c=$('canvas'),ctx=c.getContext('2d'),{sin,cos,PI}=Math,colors=['#ff5018','#5569ed','#288673'],range=$('input'),modal=$('dialog')
let m=0,playing=false,a,g,voices=[],deadline=0,phase=0,last=0,visible=true
function render(){
const button=<button className="play" onClick={toggle}><svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d={playing?'M3 2h4v14H3zM11 2h4v14h-4z':'M3 1L17 9L3 17Z'}/></svg>{playing?'Пауза':'Слушать'}</button>
root.render(reduce.matches?button:<BorderBeam colorVariant={['sunset','ocean','forest'][m]} duration={5} borderRadius={35} active={visible}>{button}</BorderBeam>)}
function volume(){if(g)g.gain.setTargetAtTime(playing?range.value*.00085:0,a.currentTime,.08)
$('#waves').style.display=+range.value?'':'none';$('#mute').ariaLabel=+range.value?'Выключить звук':'Включить звук'}
range.oninput=volume
let old=40
$('#mute').onclick=()=>{if(+range.value){old=range.value;range.value=0}else range.value=old;volume()}
function tune(){voices.forEach((o,i)=>o.frequency.setTargetAtTime([110,87.31,73.42][m]*[1,1.002,1.5,2,2.005,2.997,4][i],a.currentTime,.2))}
function toggle(){
if(!a){a=new AudioContext();g=a.createGain();g.gain.value=0;g.connect(a.destination)
for(let i=0;i<7;i++){let o=a.createOscillator(),v=a.createGain(),l=a.createOscillator(),d=a.createGain();l.frequency.value=.028+i*.011;d.gain.value=v.gain.value=.55/(i+1);l.connect(d).connect(v.gain);o.connect(v).connect(g);l.start();o.start();voices.push(o)}tune()}
playing=!playing;if(playing)a.resume();else setTimeout(()=>{if(!playing)a.suspend()},600);volume();render()}
function draw(){
let w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.setTransform(w/740,0,0,w/740,w/2,h/2);ctx.rotate(-.48);ctx.strokeStyle=colors[m];ctx.lineWidth=1.35;ctx.globalAlpha=.87
for(let j=0;j<245;j++){let t=j*2*PI/245,k=sin(3*t+phase),r=209+24*k,rx=94+26*cos(3*t+phase)+m*7,ry=rx*(.32+.66*Math.abs(sin(t*2+phase*.4)))
ctx.beginPath();ctx.ellipse(r*cos(t),(.76*r)*sin(t)+28*sin((2+m)*t+phase),rx,ry,t+.55*sin(3*t+phase),0,2*PI);ctx.stroke()}
ctx.resetTransform()}
new ResizeObserver(()=>{c.width=Math.round(c.clientWidth*Math.min(devicePixelRatio,2));c.height=Math.round(c.width/1.16);draw()}).observe(c)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;render()}).observe(c)
function loop(t){if(visible&&!reduce.matches&&t-last>40){phase+=playing?.023:.006;last=t;draw()}requestAnimationFrame(loop)}requestAnimationFrame(loop);reduce.onchange=render
c.onpointermove=e=>{if(e.buttons){phase+=e.movementX*.011;draw()}}
function select(i){m=i;document.body.style.setProperty('--c',colors[i]);$('#word').textContent=['фокуса','отдыха','сна'][i];$('#number').textContent='0'+(i+1)+' / 03';document.querySelectorAll('.modes button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.lastChild.textContent=j===i?'✓':'↗'});tune();draw();render()}
;['Фокус','Отдых','Сон'].forEach((name,i)=>{let b=document.createElement('button'),s=''
for(let j=0;j<16;j++)s+='<ellipse cx="'+(17+j*3.2)+'" cy="'+(30+7*sin(j*.35+i*2))+'" rx="13" ry="'+(17+4*cos(j*.4+i))+'" transform="rotate('+(-24+i*17)+' 42 30)"/>'
b.innerHTML='<svg viewBox="0 0 84 60" fill="none" stroke="'+colors[i]+'">'+s+'</svg>'+name+'<span></span>';b.onclick=()=>select(i);$('.modes').append(b)})
select(0)
function tick(){let t=Math.ceil((deadline-Date.now())/1000);if(deadline&&t<=0){deadline=0;if(playing)toggle()}$('#time').textContent=deadline?Math.floor(t/60)+':'+String(t%60).padStart(2,'0'):'Таймер'}
setInterval(tick,500)
$('#timer').onclick=()=>{modal.innerHTML='<h2>Остановить звук через</h2>';for(let n of [15,30,60,0]){let b=document.createElement('button');b.textContent=n?n+' мин':'Отключить таймер';b.onclick=()=>{deadline=n?Date.now()+60000*n:0;tick();modal.close()};modal.append(b)}modal.showModal()}
$('#about').onclick=()=>{modal.innerHTML='<h2>Форма</h2><p>Семь тонов звучат с разной громкостью и медленно переплетаются. Выберите режим, нажмите «Слушать» и потяните звуковую форму в сторону, чтобы изменить рисунок. Звук создаётся прямо в браузере.</p><button>Понятно</button>';modal.querySelector('button').onclick=()=>modal.close();modal.showModal()}
modal.onclick=e=>{if(e.target===modal)modal.close()}

