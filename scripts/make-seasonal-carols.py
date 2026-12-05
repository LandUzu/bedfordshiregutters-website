# Lo-fi arrangements (original) of out-of-copyright carol melodies: Silent Night (1818), Deck the Halls (trad.)
import numpy as np, wave, re, sys
sys.argv=['x']; exec(open('/home/claude/xmas/lofi.py').read().split('specs=')[0])
NOTE={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
def midi(n): m=re.match(r'([A-G]#?)(\d)',n); return NOTE[m[1]]+12*(int(m[2])+1)
def parse(s): return [(a,float(b)) for a,b in (x.split(':') for x in s.split())]
def carol(mel,bpm,bpb,key,seed):
    np.random.seed(seed); spb=60/bpm; total=sum(d for _,d in mel); dur=total*spb+4
    out=np.zeros(int(SR*dur)); root=48+key
    CH={0:[0,4,7,11],5:[5,9,12,16],7:[7,11,14,17],9:[9,12,16,19],2:[2,5,9,12]}
    t=0; bars={}
    for n,d in mel:
        if n!='R':
            place(out,keys(midi(n)+12,d*spb,.24),t*spb)
            bars.setdefault(int(t//bpb),[]).append((midi(n)-root)%12)
        t+=d
    nb=int(np.ceil(total/bpb))
    for b in range(nb):
        pcs=bars.get(b,[0]); best=max(CH,key=lambda c: sum(p%12 in [x%12 for x in CH[c]] for p in pcs)+(.5 if c==0 else 0))
        t0=b*bpb*spb; ch=CH[best]
        place(out,pad([root+c for c in ch],bpb*spb+.9),t0)
        for j,c in enumerate(ch): place(out,keys(root+c,bpb*.8*spb,.11),t0+j*.03)
        place(out,keys(root-12+ch[0],bpb*.9*spb,.2),t0)
        for k in range(bpb*2):
            if b>=1: place(out,sleigh(int(SR*.2)),t0+k*spb/2,.45 if k%2==0 else .25)
    tt=np.arange(len(out))/SR; idx=np.clip(np.arange(len(out))+(0.0018*SR*np.sin(2*np.pi*.4*tt)).astype(int),0,len(out)-1)
    out=lp(out[idx],7500)
    for d,g in [(0.029,.22),(0.043,.18),(0.067,.14),(0.101,.1),(0.157,.07)]:
        k=int(d*SR); out[k:]+=g*out[:-k]
    out/=np.max(np.abs(out))*1.15; f=int(SR*2.5); out[-f:]*=np.linspace(1,0,f); return out
silent=parse('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 '
             'A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6')
dl='D5:1.5 C5:.5 B4:1 A4:1 G4:1 A4:1 B4:1 G4:1 A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 G4:1 F#4:1 G4:2 '
deck=parse(dl+dl+'A4:1.5 B4:.5 C5:1 A4:1 B4:1.5 C5:.5 D5:1 A4:1 B4:.5 C#5:.5 D5:1 E5:.5 F#5:.5 G5:1 F#5:1 E5:1 D5:2 '+dl)
for name,(mel,bpm,bpb,key) in {'t7':(silent+silent,66,3,0),'t8':(deck+deck,96,4,7)}.items():
    x=carol(mel,bpm,bpb,key,7)
    with wave.open(f'/home/claude/xmas/{name}.wav','wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
    print(name, round(len(x)/SR),'s')
