"""북극성의 숲 · Forest of the North Star — original 6/8 miniature in D, 72 dotted beats/minute.
Optional asset generation: numpy, scipy and ffmpeg. Run from package root.
"""
import numpy as np, subprocess
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
from pathlib import Path
from tempfile import TemporaryDirectory
rng=np.random.default_rng(333)
sr=32000
beat=60/72/3
n=round(32*6*beat*sr)
mix=np.zeros((n,2))
pi=np.pi
freq=lambda m:440*2**((m-69)/12)
def voice(start,m,dur,level,pan,kind):
 t=np.arange(int(sr*dur))/sr;f=freq(m)
 p=2*pi*f*t
 if kind=='harp':
  a=np.zeros_like(t)
  for k,wt in enumerate([1,.45,.24,.09,.045,.055,.018],1):
   a+=wt*np.sin(k*p*(1+.00009*k*k))*np.exp(-(1.9+k*.89)*t)
  a*=(1-np.exp(-240*t))
 elif kind=='wind':
  breath=sosfilt(butter(2,[950,4100],fs=sr,btype='bandpass',output='sos'),rng.normal(size=len(t)))
  p+=.14*np.sin(2*pi*4.85*t)*np.minimum(t*3,1)+.37*np.exp(-t*34)
  a=(np.sin(p)+.14*np.sin(2*p+.14)+.037*np.sin(3*p)+.034*breath)
  a*=np.minimum(t/.085,1)*np.clip((dur-t)/.21,0,1)*(.85+.15*np.cos(4*t))
 elif kind=='chime':
  a=(np.sin(p)+.27*np.sin(2.008*p)*np.exp(-3*t)+.13*np.sin(3.97*p)*np.exp(-6*t))*np.exp(-2.3*t)*np.minimum(1,t*220)
 else:
  a=(np.sin(p)+.52*np.sin(p*1.003)+.19*np.sin(2*p)+.09*np.sin(3*p))*np.sin(pi*t/dur)**1.7
 a*=level*np.minimum(1,(dur-t)*30)
 pos=round(sr*start*beat)%n
 for j,g in enumerate([np.sqrt((1-pan)/2),np.sqrt((1+pan)/2)]):
  end=min(len(t),n-pos)
  mix[pos:pos+end,j]+=a[:end]*g
  if end<len(t):mix[:len(t)-end,j]+=a[end:]*g
chords={
 'D':[38,45,54,57,62,66],'A':[37,45,52,57,61,64],'Bm':[35,42,50,54,59,62],
 'G':[31,43,50,55,59,62],'Em':[40,47,52,55,59,64],'F':[30,42,49,54,57,61],
 'As':[33,45,52,57,62,64],'D/F':[42,45,50,54,57,62]}
harmony='D A Bm G D/F Em G As D A Bm F G D/F Em As Bm F G D Em Bm G A D A Bm G Em D/F As D'.split()
melody=[
 [],[(4,69,2)],[(0,74,3),(3,73,1),(4,71,2)],[(0,69,4),(4,67,2)],
 [(0,66,3),(3,64,1),(4,62,2)],[(0,64,4)],[(0,67,2),(2,71,1),(3,74,3)],[(0,76,4),(5,73,1)],
 [(0,74,4),(4,69,2)],[(0,76,3),(3,73,2),(5,69,1)],[(0,71,2),(2,74,1),(3,78,3)],[(0,76,2),(2,73,1),(3,69,3)],
 [(0,71,3),(3,74,2),(5,76,1)],[(0,78,4),(4,74,2)],[(0,71,3),(3,67,1),(4,69,2)],[(0,69,4)],
 [],[(3,61,1),(4,66,2)],[(0,67,3),(3,71,2),(5,69,1)],[(0,66,4),(4,62,2)],
 [(0,64,3),(3,67,2),(5,69,1)],[(0,71,4)],[(0,74,3),(3,71,2),(5,67,1)],[(0,69,3),(4,73,2)],
 [(0,74,3),(3,78,2),(5,76,1)],[(0,73,3),(3,69,3)],[(0,71,2),(2,73,1),(3,74,2),(5,78,1)],[(0,79,3),(3,78,1),(4,74,2)],
 [(0,76,3),(3,71,3)],[(0,69,2),(2,66,1),(3,62,2)],[(0,64,2),(2,69,1),(3,73,3)],[(0,74,4)]]
for i,key in enumerate(harmony):
 notes=chords[key];s=6*i
 for j in range(4):voice(s-.6,notes[j],beat*8.7,[.062,.042,.025,.025][j],[-.05,.07,-.45,.45][j],'pad')
 for j,k in enumerate(([1,2,4,3,5,4],[1,3,4,5,4,2],[1,2,3,5,4,3],[1,3,4,2,3,4])[i%4]):
  if i in [7,15,31] and j>=4:continue
  voice(s+j+rng.uniform(-.017,.017),notes[k],2.7,[.137,.08,.102,.111,.083,.061][j],-.33+j*.097,'harp')
 for j,m,l in melody[i]:voice(s+j,m,l*beat+.105,.104,.12,'wind')
 if i%4==0 or i in [6,14,22,30]:
  for k,j in enumerate([0,3,4.5]):voice(s+j,notes[[4,5,3][k]]+12,2.4,.037 if k else .055,.53-k*.48,'chime')
dry=mix.copy()
for j in range(2):
 ir=rng.normal(size=2*sr)*np.exp(-np.arange(2*sr)/(sr*.38))
 ir[:int(sr*.048)]=0;ir*=.23/np.linalg.norm(ir)
 mix[:,j]+=np.fft.irfft(np.fft.rfft(dry[:,j])*np.fft.rfft(ir,n),n)
 mix[:,j]+=.1*np.roll(dry[:,1-j],round(sr*beat*1.5))
mix*=.79/np.max(abs(mix))
with TemporaryDirectory() as temp:
 wav=Path(temp)/'score.wav';write(wav,sr,(mix*32767).astype('int16'))
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(wav),'-b:a','80k','-metadata','title=북극성의 숲','assets/forest-theme.mp3'],check=True)
