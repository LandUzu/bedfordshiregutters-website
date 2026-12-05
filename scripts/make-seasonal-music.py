# Original acoustic-style seasonal tracks for BFGR: Karplus-Strong plucked guitar, soft piano, shaker, room.
# Includes acoustic arrangements of out-of-copyright carols (Silent Night 1818, Deck the Halls trad., God Rest Ye trad.).
import numpy as np, wave, re
from scipy.signal import butter, lfilter
SR=44100; rng=np.random.default_rng(3)
def lp(x,fc): b,a=butter(2,fc/(SR/2)); return lfilter(b,a,x)
def hp(x,fc): b,a=butter(2,fc/(SR/2),'high'); return lfilter(b,a,x)
def mf(m): return 440*2**((m-69)/12)
def pluck(m,dur,vel=1.0,bright=0.5):
    f=mf(m); N=int(SR/f); n=int(SR*(dur+1.8))
    buf=(rng.random(N)*2-1); buf=lp(buf,1500+bright*4000)
    out=np.zeros(n); decay=0.996+0.003*min(1,110/f)
    idx=0; prev=0
    for i in range(n):
        v=buf[idx]; nv=decay*0.5*(v+prev); prev=v; buf[idx]=nv; out[i]=v; idx=(idx+1)%N
    body=lp(out,5000)+0.3*hp(out,180)
    return vel*body*np.minimum(1,np.arange(n)/(SR*0.002))
def piano(m,dur,vel):
    n=int(SR*(dur+2)); t=np.arange(n)/SR; f=mf(m); s=np.zeros(n)
    for k,a in enumerate([1,.5,.28,.16,.09,.05],1):
        fk=f*k*np.sqrt(1+0.0004*k*k); s+=a*np.sin(2*np.pi*fk*t)*np.exp(-(1.1+0.6*k)*t)
    rel=np.ones(n); kk=int(SR*dur); rel[kk:]=np.exp(-np.arange(n-kk)/SR*5)
    return vel*s*rel*np.minimum(1,t/0.003)
def shaker():
    n=int(SR*.09); return hp(lp(rng.standard_normal(n),9000),3500)*np.exp(-np.arange(n)/SR*55)*.12
def place(o,x,t,g=1):
    i=int(t*SR); e=min(len(o),i+len(x))
    if 0<=i<len(o): o[i:e]+=g*x[:e-i]
def room(x):
    y=x.copy()
    for d,g in [(0.019,.3),(0.027,.26),(0.041,.2),(0.059,.16),(0.083,.12),(0.121,.08),(0.173,.05)]:
        k=int(d*SR); y[k:]+=g*x[:-k]
    return y
def finish(o):
    o=room(o); o/=np.max(np.abs(o))*1.12; f=int(SR*3); o[-f:]*=np.linspace(1,0,f); return o
def humanize(t,amt=0.012): return t+rng.normal(0,amt)
CH={'C':[48,52,55,60,64],'G':[43,47,50,55,59],'Am':[45,48,52,57,60],'F':[41,48,53,57,60],'Em':[40,47,52,55,59],'Dm':[50,53,57,62],'D':[50,54,57,62,66],'Cmaj7':[48,52,55,59,64],'Fmaj7':[41,48,52,57,60],'G7':[43,47,50,53,59],'A7':[45,49,52,55,61],'Bm':[47,50,54,59]}
def strum_track(prog,bpm,bars,melody_fn=None,pattern='fingerpick'):
    spb=60/bpm; o=np.zeros(int(SR*(bars*4*spb+4)))
    for b in range(bars):
        ch=CH[prog[b%len(prog)]]; t0=b*4*spb
        if pattern=='fingerpick':
            order=[0,2,3,1,4,2,3,1]
            for k,ix in enumerate(order):
                place(o,pluck(ch[ix%len(ch)]+12*(ix>0),1.2*spb,.5 if k%2 else .7,0.35),humanize(t0+k*spb/2))
        else:
            for k,st in enumerate([0,1.5,2,3]):
                for j,m in enumerate(ch): place(o,pluck(m+12,1.5*spb,.32,0.6),humanize(t0+st*spb+j*0.012,0.006))
        if b>=2:
            for k in range(8): place(o,shaker(),humanize(t0+k*spb/2,0.008),1 if k%2==0 else .6)
    if melody_fn: melody_fn(o,spb)
    return finish(o)
NOTE={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
def midi(n): m=re.match(r'([A-G]#?)(\d)',n); return NOTE[m[1]]+12*(int(m[2])+1)
def parse(s): return [(a,float(b)) for a,b in (x.split(':') for x in s.split())]
def mel_on(mel,inst='piano',start_beats=8,oct=0):
    def f(o,spb):
        t=start_beats
        for n,d in mel:
            if n!='R':
                x=piano(midi(n)+oct,d*spb,.22) if inst=='piano' else pluck(midi(n)+oct,d*spb,.6,0.7)
                place(o,x,humanize(t*spb,0.008))
            t+=d
    return f
def orig_melody(seed,keyroot,bars,start=8):
    r=np.random.default_rng(seed); scale=[0,2,4,7,9]; out=[]; t=0
    motif=[]; tt=0
    while tt<8:
        d=float(r.choice([0.5,1,1,1.5,2])); d=min(d,8-tt); deg=int(r.integers(0,7)); motif.append((keyroot+12+scale[deg%5]+12*(deg//5),d)); tt+=d
    seq=[]
    for rep in range((bars-4)//2):
        for m,d in motif: seq.append((m+(2 if rep%4==2 else 0),d))
    def f(o,spb):
        t=start
        for m,d in seq: place(o,piano(m,d*spb,.2),humanize(t*spb,0.01)); t+=d
    return f
silent=parse('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6')
dl='D5:1.5 C5:.5 B4:1 A4:1 G4:1 A4:1 B4:1 G4:1 A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 G4:1 F#4:1 G4:2 '
deck=parse(dl+dl+'A4:1.5 B4:.5 C5:1 A4:1 B4:1.5 C5:.5 D5:1 A4:1 B4:.5 C#5:.5 D5:1 E5:.5 F#5:.5 G5:1 F#5:1 E5:1 D5:2 '+dl)
tracks=[]
# 1-4 original acoustic pieces
tracks.append(strum_track(['C','Am','F','G'],76,24,orig_melody(1,60,24)))
tracks.append(strum_track(['G','Em','C','D'],84,24,orig_melody(2,55,24),'strum'))
tracks.append(strum_track(['Fmaj7','G','Em','Am'],70,22,orig_melody(3,53,22)))
tracks.append(strum_track(['D','Bm','G','A7'],92,24,orig_melody(4,62,24),'strum'))
# 5 Silent Night (3/4 feel approximated: melody over fingerpicking, 4 bars per 3-bar phrase handled by long chords)
def silent_track():
    spb=60/72; tot=sum(d for _,d in silent); bars3=int(np.ceil(tot/3))+3
    harm=['C','C','G','C','F','C','F','C','G','C','C','C','G','C','C','C','G','G','C','C','C','G','C','C']
    o=np.zeros(int(SR*((bars3*3+4)*spb+4)))
    for b in range(bars3):
        ch=CH[harm[b%len(harm)]]; t0=(b*3)*spb
        for k,ix in enumerate([0,2,3,4,3,2]): place(o,pluck(ch[ix%len(ch)]+12*(ix>0),1.3*spb,.55,0.35),humanize(t0+k*spb/2))
    t=3
    for n,d in silent:
        place(o,piano(midi(n),d*spb,.24),humanize(t*spb,0.01)); t+=d
    return finish(o)
tracks.append(silent_track())
# 6 Deck the Halls on guitar melody with strummed backing
tracks.append(strum_track(['G','D','G','D','C','G','D','G'],100,22,mel_on(deck,'guitar',8,0),'strum'))
for i,x in enumerate(tracks,1):
    with wave.open(f'/home/claude/xmas/a{i}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
    print(i, round(len(x)/SR),'s')
