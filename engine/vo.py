"""Narration + timing. usage: python3 vo.py episodes/epNN
script.json: {"scenes":[{"lines":[["N","text",pre_gap_s],["B","Bro line",0.4]],"tail":0.6,"min":4.5}, ...],
              "say": {"written":"spoken respelling"}}
Optional 4th item per line: {"gain":0.5,"size":52} = loudness 0..1 (default 0.75) and caption font size (px).
N = narrator (bm_george, dry British documentary). B = Bro (am_puck).
Writes timing.json (dur per scene, absolute caption lines, local line times LT, total T) and vo.wav.
Needs /home/claude/tts/kokoro.onnx + voices.bin (see RUNBOOK setup)."""
import json, sys, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
ep=sys.argv[1]; M=os.environ.get('KOKORO_DIR','/home/claude/tts')
k=Kokoro(M+'/kokoro.onnx',M+'/voices.bin'); sc=json.load(open(os.path.join(ep,'script.json')))
say=sc.get('say',{}); SR=24000
def gen(sp,txt):
    t=txt
    for a,b in say.items(): t=t.replace(a,b)
    a,_=(k.create(t,voice='bm_george',speed=1.08,lang='en-gb') if sp=='N' else k.create(t,voice='am_puck',speed=1.0,lang='en-us'))
    nz=np.where(np.abs(a)>0.01)[0]; return a[max(0,nz[0]-240):nz[-1]+480]
lines=[];dur=[];clips=[];LT=[];start=0
for s in sc['scenes']:
    t=0;lt=[]
    for ln in s['lines']:
        sp,txt,pre=ln[:3];o=ln[3] if len(ln)>3 else {}
        t+=pre;c=gen(sp,txt);c=c/np.abs(c).max()*0.9*o.get('gain',0.75);clips.append(c);d=len(c)/SR
        lines.append([round(start+t,2),round(start+t+d,2),txt,sp]+([o['size']] if 'size' in o else []));lt.append([round(t,2),round(t+d,2)]);t+=d
    D=round(max(s.get('min',4.5),t+s.get('tail',0.6)),2);dur.append(D);LT.append(lt);start+=D
T=round(start,2);vo=np.zeros(int(T*SR)+SR)
for ln_,c in zip(lines,clips): i=int(ln_[0]*SR);vo[i:i+len(c)]+=c
vo=vo[:int(T*SR)];vo=vo/max(1.0,np.abs(vo).max());sf.write(os.path.join(ep,'vo.wav'),vo,SR)
json.dump({'dur':dur,'lines':lines,'LT':LT,'T':T},open(os.path.join(ep,'timing.json'),'w'))
print('durations',dur,'total',T)
