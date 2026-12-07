"""Soundtrack + mix. usage: python3 audio.py episodes/epNN
sfx.json: {"music":[[fromScene,toSceneExclusive,gain],...],
           "events":[{"scene":0,"t":1.2,"type":"thunder","gain":1.0,"d":2.0}, ...]}
types: thunder horn pok kick cheer ding alarm splash whistle wahwah sting scratch fanfare
       (with d=seconds) rain wind crowd engine pad kompang sizzle
Writes music.wav and mix.wav (music ducked under vo.wav)."""
import numpy as np, wave, json, sys, os, subprocess
ep=sys.argv[1];tm=json.load(open(os.path.join(ep,'timing.json')));fx=json.load(open(os.path.join(ep,'sfx.json')))
D=tm['dur'];T=tm['T'];ST=np.cumsum([0]+D);SR=44100;N=int(SR*T);rng=np.random.default_rng(3);out=np.zeros((N,2))
def at(t0,sig,g=1.0,pan=0.0):
    i=int(t0*SR)
    if i>=N: return
    s=sig[:N-i]*g;out[i:i+len(s),0]+=s*(1-pan);out[i:i+len(s),1]+=s*(1+pan)
tt=lambda d:np.arange(int(d*SR))/SR
def env(x,a=0.005,r=0.08):
    n=len(x);e=np.ones(n);ai=int(a*SR);ri=int(r*SR)
    if ai: e[:ai]=np.linspace(0,1,ai)
    if 0<ri<n: e[-ri:]=np.linspace(1,0,ri)
    return x*e
noise=lambda d:rng.uniform(-1,1,int(d*SR));lp=lambda x,k:np.convolve(x,np.ones(k)/k,mode='same')
note=lambda m:440*2**((m-69)/12)
def soft(f,d):x=tt(d);return (np.sin(2*np.pi*f*x)+0.3*np.sin(4*np.pi*f*x))*np.exp(-x*3)
def sq(f,d,duty=0.5):x=tt(d);return np.where((x*f)%1<duty,1.0,-1.0)
prog=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])];mel=[72,76,79,76,74,79,74,71,72,76,81,76,77,72,69,72]
def bed(t0,t1,g=1.0):
    t=t0;i=0;g*=0.6
    while t<t1-0.05:
        b,ch=prog[(i//4)%4];at(t,env(soft(note(b),0.45),r=0.05),0.15*g);at(t,env(soft(note(mel[i%16]),0.22),r=0.08),0.10*g,0.3);at(t+0.25,env(soft(note(ch[i%3]),0.15),r=0.06),0.06*g,-0.3);t+=0.5;i+=1
def kick(t0,g=0.5):x=tt(0.18);f=150*np.exp(-x*25)+45;at(t0,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*14),g)
def ev(t0,ty,g=1.0,d=2.0):
    if ty=='thunder':th=lp(noise(1.8),60)*np.exp(-tt(1.8)*2.0);at(t0,th/np.abs(th).max(),0.55*g)
    elif ty=='horn':at(t0,env(sq(392,0.35)*0.5+sq(494,0.35)*0.5,r=0.04),0.06*g)
    elif ty=='pok':x=tt(0.05);at(t0,np.sin(2*np.pi*1800*x)*np.exp(-x*90)+lp(noise(0.05),2)*np.exp(-x*120)*0.6,0.3*g)
    elif ty=='kick':kick(t0,0.5*g)
    elif ty=='cheer':c=lp(noise(2.2),7)*np.exp(-tt(2.2)*1.3);at(t0,env(c,a=0.1,r=0.5),0.25*g)
    elif ty=='ding':[at(t0+k*0.12,env(soft(note(m),0.5),r=0.2),0.22*g) for k,m in enumerate([76,72])]
    elif ty=='alarm':[at(t0+k*0.12,env(sq(1050,0.07),r=0.01),0.09*g if k%2==0 else 0) for k in range(9)]
    elif ty=='splash':x=tt(0.15);at(t0,np.sin(2*np.pi*np.cumsum(300+900*x/0.15)/SR)*np.exp(-x*15),0.25*g)
    elif ty=='whistle':x=tt(0.4);at(t0,env(np.sin(2*np.pi*(2500+250*np.sin(x*70))*x),r=0.08),0.06*g)
    elif ty=='wahwah':[at(t0+k*0.4,env(np.sin(2*np.pi*note(m)*tt(0.4 if k<3 else 1.0)),r=0.15)*0.9,0.13*g) for k,m in enumerate([62,61,60,57])]
    elif ty=='sting':[at(t0+k*0.09,env(soft(note(m),0.7-k*0.09),r=0.3),0.14*g) for k,m in enumerate([72,76,79,84])]
    elif ty=='scratch':x=tt(0.25);at(t0,np.sin(2*np.pi*np.cumsum(900*np.exp(-x*12)+100)/SR)*np.exp(-x*8),0.18*g)
    elif ty=='fanfare':[at(t0+k*0.14,env(sq(note(m),0.5 if k<3 else 1.2,0.25),r=0.2),0.06*g) for k,m in enumerate([67,72,76,79])]
    elif ty=='rain':at(t0,env(lp(noise(d),6),a=0.3,r=0.4),0.2*g)
    elif ty=='wind':w=lp(noise(d),40);at(t0,env(w/np.abs(w).max()*(0.6+0.4*np.sin(tt(d)*1.3)),a=0.4,r=0.4),0.22*g)
    elif ty=='crowd':at(t0,env(lp(noise(d),9),a=0.3,r=0.5),0.15*g)
    elif ty=='sizzle':at(t0,env(lp(noise(d),2)*0.6,a=0.4,r=0.4),0.08*g)
    elif ty=='engine':x=tt(d);saw=((np.cumsum(65+25*np.minimum(1,x)+5*np.sin(x*40))/SR)%1)*2-1;at(t0,env(saw,a=0.1,r=0.3),0.1*g)
    elif ty=='pad':x=tt(d);at(t0,env(sum(np.sin(2*np.pi*note(m)*x) for m in (48,55,60,64))*0.25,a=0.8,r=0.8),0.12*g)
    elif ty=='kompang':
        for bar in range(int(d/2)+1):
            for p in [0,0.25,0.5,0.875,1.0,1.25,1.5,1.75]:
                if bar*2+p<d:x=tt(0.15);at(t0+bar*2+p,np.sin(2*np.pi*np.cumsum(220*np.exp(-x*20)+90)/SR)*np.exp(-x*22),0.22*g)
for a,b,g in fx.get('music',[]): bed(ST[a],ST[min(b,len(D))],g)
for e in fx.get('events',[]): ev(ST[e['scene']]+e['t'],e['type'],e.get('gain',1.0),e.get('d',2.0))
out=np.tanh(out*1.4)*0.85
p=os.path.join(ep,'music.wav');w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',p,'-i',os.path.join(ep,'vo.wav'),'-filter_complex',
 '[1:a]aresample=44100,pan=stereo|c0=c0|c1=c0,volume=1.6,asplit=2[vo1][vo2];[0:a][vo1]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[mus];[mus][vo2]amix=inputs=2:normalize=0,alimiter=limit=0.95[out]',
 '-map','[out]',os.path.join(ep,'mix.wav')],check=True);print('mix.wav ok')
