const $=s=>document.querySelector(s), audio=$('audio'), track=$('#track'), play=$('#play'), seek=$('#seek'), volume=$('#volume');
let en=false,auto=true;
const clock=()=>$('#live-tashkent-time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tashkent'})+' UZT';
clock();setInterval(clock,1000);
const labels=[...document.querySelectorAll('[data-en]')];
labels.forEach(el=>el.dataset.uz=el.textContent);
$('#lang-toggle-btn').onclick=()=>{
 en=!en;
 const lang=en?'en':'uz';
 document.documentElement.lang=lang;
 labels.forEach(el=>el.textContent=el.dataset[lang]);
 document.querySelectorAll('[data-lang]').forEach(el=>el.classList.toggle('active',el.dataset.lang===lang));
};
let timer;
$('#copy').onclick=async()=>{
 const number=$('#copy .btn-subtext').textContent.replaceAll(' ','');
 const status=$('#feedback');
 try{await navigator.clipboard.writeText(number);status.textContent=en?'Copied ✓':'Nusxalandi ✓'}
 catch{prompt('HUMO',number)}
 clearTimeout(timer);timer=setTimeout(()=>status.textContent=status.dataset[en?'en':'uz'],2000);
};
function paintRange(input){
 input.style.setProperty('--fill',100*input.value/input.max+'%');
}
volume.oninput=()=>{audio.volume=volume.value/100;paintRange(volume)};
paintRange(seek);
volume.oninput();
function start(){
 audio.play().catch(e=>{if(e.name==='NotSupportedError') play.title='Audio yuklanmadi'});
}
function change(step){
 auto=false;
 track.selectedIndex=(track.selectedIndex+step+track.length)%track.length;
 audio.src='musics/'+track.value+'.mp3';
 seek.value=0;paintRange(seek);start();
}
track.onchange=()=>change(0);
$('#prev').onclick=()=>change(-1);
$('#next').onclick=audio.onended=()=>change(1);
play.onclick=()=>{auto=false;if(audio.paused)start();else audio.pause()};
audio.onplay=audio.onpause=()=>{
 play.querySelector('path').setAttribute('d',audio.paused?'M5 2v16l13-8z':'M4 3h4v14H4zM12 3h4v14h-4z');
 play.setAttribute('aria-label',audio.paused?'Ijro / Play':'Pauza / Pause');
};
seek.oninput=()=>{paintRange(seek);if(audio.duration)audio.currentTime=audio.duration*seek.value/1000};
audio.ontimeupdate=()=>{if(audio.duration)seek.value=1000*audio.currentTime/audio.duration;paintRange(seek)};
document.addEventListener('click',()=>{if(auto&&audio.paused)start();auto=false},{once:true});
start();
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
audio.addEventListener('timeupdate',()=>$('#elapsed').textContent=stamp(audio.currentTime));
audio.addEventListener('durationchange',()=>$('#duration').textContent=stamp(audio.duration||0));
for(const event of ['play','pause'])audio.addEventListener(event,()=>$('.player').classList.toggle('playing',!audio.paused));
$('.player').classList.toggle('playing',!audio.paused);
if(audio.duration) document.getElementById("duration").textContent=stamp(audio.duration);
