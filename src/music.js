// Forest of the North Star. Reuse the chime context and one looping source.
let musicSource, musicGain, loadingTrack, musicStarted=false, volume=32, previousVolume=32
try {
 const saved=localStorage.getItem('hanil33-volume')
 if(saved!==null&&/^\d{1,3}$/.test(saved))volume=Math.min(100,Number(saved))
 if(volume)previousVolume=volume
}catch{}
function showVolume(){
 for(const el of document.querySelectorAll('[data-volume]'))el.value=volume
 for(const el of document.querySelectorAll('[data-level]'))el.textContent=volume+'%'
 for(const el of document.querySelectorAll('[data-toggle]')){
  el.textContent=volume?'♫':'♪̸'
  el.title=volume?'배경음악 끄기':'배경음악 켜기'
  el.setAttribute('aria-label',el.title)
  el.setAttribute('aria-pressed',String(!!volume))
 }
}
function mixMusic(){
 if(!musicGain)return
 const gain=musicGain.gain,now=audioCtx.currentTime
 gain.cancelScheduledValues(now)
 gain.setTargetAtTime(volume*.007*($('task').open?.34:1),now,.06)
}
function playMusic(){
 musicStarted=true
 if(document.hidden||!volume)return
 try{
  audioCtx??=new (window.AudioContext||window.webkitAudioContext)()
  if(audioCtx.state!=='running')audioCtx.resume().catch(()=>{})
  if(!musicGain){musicGain=audioCtx.createGain();musicGain.gain.value=0;musicGain.connect(audioCtx.destination)}
  mixMusic()
  if(musicSource||loadingTrack)return
  loadingTrack=fetch('forest-theme.mp3').then(res=>{
   if(!res.ok)throw Error('audio unavailable')
   return res.arrayBuffer()
  }).then(data=>audioCtx.decodeAudioData(data)).then(buffer=>{
   const loop=audioCtx.createBufferSource()
   loop.buffer=buffer;loop.loop=true;loop.connect(musicGain)
   musicGain.gain.value=0;loop.start();musicSource=loop;mixMusic()
  }).catch(()=>{volume=0;showVolume()}).finally(()=>{loadingTrack=null})
 }catch{volume=0;showVolume()}
}
function setVolume(value){
 volume=Number(value)
 if(volume)previousVolume=volume
 try{localStorage.setItem('hanil33-volume',String(volume))}catch{}
 showVolume();mixMusic()
 if(volume)playMusic()
}
for(const el of document.querySelectorAll('[data-toggle]'))el.onclick=()=>setVolume(volume?0:previousVolume)
for(const el of document.querySelectorAll('[data-volume]'))el.oninput=()=>setVolume(el.value)
showVolume()
new MutationObserver(mixMusic).observe($('task'),{attributes:true,attributeFilter:['open']})
function pauseSound(){if(audioCtx?.state==='running')audioCtx.suspend().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)pauseSound()
 else if(musicStarted)playMusic()
})
addEventListener('pagehide',pauseSound)
addEventListener('pageshow',()=>{if(musicStarted)playMusic()})
