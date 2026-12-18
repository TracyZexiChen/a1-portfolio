const peaks = {"overview": [58, 77, 76, 73, 44, 64, 71, 69, 71, 68, 64, 67, 69, 57, 61, 72, 62, 25, 10, 6, 6, 1, 1, 1, 1, 9, 45, 69, 69, 65, 63, 70, 67, 43, 58, 66, 59, 48, 26, 6, 7, 1, 1, 1, 67, 72, 71, 61, 67, 61, 76, 77, 76, 68, 39, 8, 10, 3, 1, 1, 64, 71, 55, 66, 64, 62, 20, 64, 67, 61, 29, 57, 74, 73, 59, 72, 65, 46, 14, 1, 1, 1, 64, 65, 63, 67, 60, 10, 68, 66, 57, 35, 69, 66, 55, 25, 1, 1, 1, 70, 69, 33, 76, 76, 76, 61, 34, 61, 75, 79, 77, 61, 45, 11, 2, 1, 1, 1, 72, 71, 61, 67, 65, 64, 73, 73, 68, 54, 41, 10, 2, 1, 1, 61, 70, 64, 68, 68, 67, 67, 69, 76, 77, 76, 59, 14, 48, 76, 76, 69, 68, 71, 67, 61, 46, 13], "left": [44, 53, 65, 67, 67, 66, 66, 65, 58, 43, 20, 8, 7, 2, 8, 5, 1, 1, 1, 1, 1, 1, 1, 6, 54, 60, 60, 52, 53, 69, 68, 68, 59, 60, 50, 26, 38, 58, 61, 66, 67, 62, 63, 65, 61, 58, 55, 42, 51, 61, 63, 60, 33, 36, 56, 67, 66, 58, 55, 38, 13, 55, 61, 67, 68, 66, 63, 49, 31, 10, 56, 62, 57, 56, 38, 16, 21, 57, 59, 55, 40, 37, 66, 68, 61, 55, 56, 45, 57, 67, 69, 65, 52, 32, 24, 24, 62, 60, 59, 45, 23, 32, 61, 61, 33, 16, 7, 13, 11, 17, 54, 67, 57, 60, 60, 58, 63, 68, 67, 56, 57, 52, 62, 61, 66, 67, 56, 23, 16, 20, 51, 61, 62, 60, 58, 25, 9, 14, 54, 72, 71, 72, 68, 65, 64, 34, 62, 66, 62, 61, 58, 50, 44, 32, 17, 4], "center": [5, 9, 71, 64, 65, 38, 61, 68, 60, 44, 17, 1, 1, 1, 13, 41, 63, 61, 24, 64, 59, 14, 47, 69, 75, 73, 51, 12, 56, 69, 64, 63, 74, 74, 63, 56, 58, 75, 62, 62, 74, 77, 61, 23, 32, 68, 69, 58, 66, 70, 74, 72, 68, 68, 75, 75, 62, 68, 72, 73, 22, 66, 66, 20, 60, 72, 68, 49, 73, 75, 63, 60, 74, 74, 44, 17, 10, 67, 65, 25, 12, 11, 63, 68, 72, 75, 70, 65, 28, 33, 79, 77, 72, 69, 72, 70, 66, 54, 28, 2, 1, 1, 1, 40, 66, 65, 58, 49, 8, 54, 69, 69, 70, 66, 58, 69, 70, 75, 57, 15, 32, 72, 76, 65, 71, 71, 36, 27, 72, 74, 69, 64, 71, 41, 21, 65, 65, 51, 75, 66, 62, 70, 78, 66, 26, 11, 71, 68, 67, 71, 71, 64, 66, 58, 44, 16], "right": [40, 55, 65, 66, 67, 62, 58, 52, 46, 41, 17, 2, 10, 3, 1, 1, 1, 1, 1, 1, 1, 4, 5, 10, 51, 67, 68, 67, 65, 63, 59, 42, 57, 62, 62, 61, 53, 56, 61, 60, 38, 20, 4, 24, 62, 60, 31, 20, 56, 61, 59, 52, 30, 15, 59, 59, 62, 62, 64, 61, 35, 12, 4, 5, 3, 26, 67, 69, 68, 67, 66, 64, 58, 49, 40, 25, 14, 1, 1, 1, 1, 1, 1, 7, 51, 61, 61, 42, 18, 9, 9, 15, 62, 65, 65, 64, 62, 40, 56, 57, 58, 34, 11, 18, 57, 62, 57, 32, 9, 8, 61, 63, 57, 59, 51, 41, 36, 60, 62, 33, 19, 21, 62, 60, 53, 42, 60, 60, 61, 59, 56, 22, 21, 17, 8, 9, 15, 60, 63, 61, 56, 33, 12, 56, 66, 60, 55, 45, 15, 2, 7, 4, 5, 5, 5, 2]};
const player = document.querySelector('audio');
const transcript = document.querySelector('#transcript');
const scripts = {
  overview: transcript.textContent,
  left: 'Left. The library had 1,200 visits from Monday through Friday.',
  center: 'Center. Visits rose from 120 on Monday to 360 on Friday. Wednesday and Thursday were tied at 270.',
  right: 'Right. Friday was the busiest day, with 30 percent of the week’s visits.'
};
const $ = selector => document.querySelector(selector);
const ribbon = $('.ribbon g');
for(let i=0;i<54;i++){
  const t=i/53;
  const strand=document.createElementNS(ribbon.namespaceURI,'path');
  strand.setAttribute('d',`M0 218 C160 ${430-390*t} 210 ${-180+690*t} 384 ${180+45*t} S535 ${500-820*t} 780 ${92+225*t}`);
  strand.setAttribute('opacity',.3+.52*t);
  ribbon.append(strand);
}
const play=$('#play'), slider=$('.wave input'), graph=$('.wave svg'), time=$('#time');
const choices=document.querySelectorAll('[data-part]');
let key='overview';
function draw(){
  graph.innerHTML=peaks[key].map((v,i)=>`<rect x="${4*i}" y="${50-Math.max(v,6)/2}" width="2.6" height="${Math.max(v,6)}" rx="1.3"/>`).join('');
  update();
}
const clock = n=>'0:'+String(Math.floor(n)).padStart(2,'0');
function update(){
  const pos=player.currentTime/(player.duration||1);
  slider.value=Math.round(1000*pos);
  slider.setAttribute('aria-valuetext',clock(player.currentTime)+' of '+clock(player.duration||0));
  time.textContent=clock(player.currentTime)+' / '+clock(player.duration||0);
  [...graph.children].forEach((bar,i)=>bar.classList.toggle('played',i<pos*156));
}
const speeds=document.querySelectorAll('[data-rate]');
function setSpeed(rate){
  player.defaultPlaybackRate=rate;
  player.playbackRate=rate;
  speeds.forEach(btn=>btn.setAttribute('aria-pressed', Number(btn.dataset.rate)===rate));
}
speeds.forEach(btn=>btn.onclick=()=>setSpeed(Number(btn.dataset.rate)));
function start(){
  player.play().catch(err=>{
    if(err.name!=='AbortError') player.controls=true;
  });
}
function toggle(){if(player.paused)start();else player.pause();}
function state(){
  play.setAttribute('aria-label',player.paused?'Play description':'Pause description');
  play.querySelector('path').setAttribute('d',player.paused?'M7 4v16l13-8z':'M5 4h5v16H5zM14 4h5v16h-5z');
  $('.console').classList.toggle('playing',!player.paused);
}
choices.forEach(button=>button.onclick=()=>{
  key=button.dataset.part;
  choices.forEach(b=>b.setAttribute('aria-pressed',b===button));
  $('.console').dataset.active=key;
  transcript.textContent=scripts[key];
  player.src='media/meeting-'+key+'.mp3';
  player.playbackRate=player.defaultPlaybackRate;
  draw();
  start();
});
$('.console').addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.repeat)return;
  if(/^[0-3]$/.test(e.key)){
    e.preventDefault();
    const btn=choices[(Number(e.key)+3)%4];
    btn.focus({preventScroll:true});btn.click();
  }else if(e.code==='Space'&&e.target===slider){e.preventDefault();toggle();}
});
play.onclick=toggle;
slider.oninput=()=>{if(player.duration)player.currentTime=slider.value*player.duration/1000;};
player.onloadedmetadata=player.ontimeupdate=update;
player.onplay=player.onpause=player.onended=state;
draw();
player.controls=false;
$('.transport').hidden=false;
