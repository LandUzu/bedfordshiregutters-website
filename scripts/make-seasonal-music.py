# Original seasonal lo-fi tracks for BFGR (no samples, no third-party material): warm keys, pad, sleigh bells, soft beat.
import numpy as np, wave, sys
from scipy.signal import butter, lfilter
SR=44100
def lp(x,fc,o=2): b,a=butter(o,fc/(SR/2)); return lfilter(b,a,x)
def hp(x,fc,o=2): b,a=butter(o,fc/(SR/2),'high'); return lfilter(b,a,x)
def bp(x,lo,hi): b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a,x)
def mf(m): return 440*2**((m-69)/12)
def keys(m,dur,vel):  # soft electric-piano: FM bell + sine body
    n=int(SR*(dur+1.5)); t=np.arange(n)/SR; f=mf(m)
    mod=np.sin(2*np.pi*f*t)*1.2*np.exp(-6*t)
    s=np.sin(2*np.pi*f*t+mod)*np.exp(-1.3*t)+.35*np.sin(2*np.pi*2*f*t)*np.exp(-3*t)
    rel=np.ones(n); k=int(SR*dur); rel[k:]=np.exp(-np.arange(n-k)/SR*4)
    return vel*s*rel*np.minimum(1,t/0.006)
def pad(ms,dur):
    n=int(SR*dur); t=np.arange(n)/SR; s=np.zeros(n)
    for m in ms:
        for d in (-0.08,0.0,0.07):
            ph=np.random.rand()*6.28; s+=np.sin(2*np.pi*mf(m)*(1+d/100)*t+ph)+.3*np.sin(2*np.pi*mf(m)*2*(1+d/100)*t+ph)
    env=np.minimum(1,t/0.8)*np.minimum(1,(dur-t)/0.8).clip(0,1)
    return lp(s*env,1400)*.05
def sleigh(n):
    x=np.random.randn(n)*np.exp(-np.arange(n)/SR*28); return hp(bp(x,6000,12000),5000)*.5
def kick():
    n=int(SR*.35); t=np.arange(n)/SR; f=55+70*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)*.9
def brush():
    n=int(SR*.25); t=np.arange(n)/SR; return lp(hp(np.random.randn(n),1500),6000)*np.exp(-t*18)*.25
def place(out,x,t,g=1.0):
    i=int(t*SR); e=min(len(out),i+len(x));
    if i<len(out): out[i:e]+=g*x[:e-i]
# chord progressions in semitones from key root (7th-ish voicings for warmth)
PROGS=[[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],
       [[0,4,7,14],[5,9,12,16],[9,12,16,19],[7,11,14,17]],
       [[5,9,12,16],[7,11,14,17],[4,7,11,14],[9,12,16,19]],
       [[0,4,7,11],[2,5,9,12],[5,9,12,16],[7,11,14,17]],
       [[9,12,16,19],[5,9,12,16],[0,4,7,11],[7,11,14,17]]]
SCALE=[0,2,4,7,9]  # major pentatonic: warm, never clashes
def track(seed,key,bpm,prog,bars=24,swing=0.08,with_beat=True):
    rng=np.random.default_rng(seed); np.random.seed(seed)
    spb=60/bpm; dur=bars*4*spb+3; out=np.zeros(int(SR*dur))
    root=48+key
    # motif: 2-bar melody, repeated with variation
    def motif():
        notes=[]; t=0
        while t<8:
            d=rng.choice([0.5,0.5,1,1,1.5,2]); d=min(d,8-t)
            deg=rng.integers(0,8); octv=deg//5; m=root+24+SCALE[deg%5]+12*octv
            notes.append((t,m,d,rng.random()<0.2)); t+=d
        return notes
    A=motif(); B=motif()
    for bar in range(bars):
        ch=prog[bar%4]; t0=bar*4*spb
        place(out,pad([root+c for c in ch],4*spb+0.9),t0)
        for j,c in enumerate(ch):  # rolled chord on keys
            place(out,keys(root+12+c,3.2*spb,.16),t0+j*0.025)
        place(out,keys(root-12+ch[0],3.5*spb,.22),t0)  # bass
        section=bar//8
        if bar>=2 and section!=2 or bar%8 in (0,1,2,3) and section==2:
            mel=A if (bar//2)%2==0 else B
            off=(bar%2)*4
            for (bt,m,d,rest) in mel:
                if off<=bt<off+4 and not rest:
                    sw=swing*spb if (bt*2)%2==1 else 0
                    place(out,keys(m,d*spb,.20+.05*rng.random()),t0+(bt-off)*spb+sw)
        for k8 in range(8):  # sleigh bells on 8ths, softer offbeats
            if bar>=1: place(out,sleigh(int(SR*.2)),t0+k8*spb/2+(swing*spb if k8%2 else 0),.55 if k8%2==0 else .3)
        if with_beat and 4<=bar<bars-2:
            for b in range(4):
                if b in (0,) or (b==2 and rng.random()<.5): place(out,kick(),t0+b*spb,.7)
                if b in (1,3): place(out,brush(),t0+b*spb)
    # lo-fi warmth: gentle tape wobble + lowpass + room
    t=np.arange(len(out))/SR; idx=np.clip(np.arange(len(out))+ (0.0018*SR*np.sin(2*np.pi*0.4*t)).astype(int),0,len(out)-1)
    out=out[idx]; out=lp(out,7500)
    for d,g in [(0.029,.22),(0.043,.18),(0.067,.14),(0.101,.1),(0.157,.07)]:
        k=int(d*SR); out[k:]+=g*out[:-k]
    out/=np.max(np.abs(out))*1.15
    f=int(SR*2.5); out[-f:]*=np.linspace(1,0,f); out[:int(SR*.5)]*=np.linspace(0,1,int(SR*.5))
    return out
specs=[(11,0,78,0,True),(23,5,72,1,True),(37,7,84,2,True),(41,2,68,3,False),(59,9,76,4,True),(67,3,70,1,False)]
for i,(seed,key,bpm,p,beat) in enumerate(specs,1):
    x=track(seed,key,bpm,PROGS[p],with_beat=beat)
    pcm=(x*32767).astype(np.int16)
    with wave.open(f'/home/claude/xmas/t{i}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(i, round(len(x)/SR),'s')
