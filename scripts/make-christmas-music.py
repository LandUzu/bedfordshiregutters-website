# Original music-box rendering of traditional public-domain carol melodies (no third-party recording or arrangement used).
import numpy as np, wave, re
SR=44100
NOTE={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
def freq(n):
    m=re.match(r'([A-G]#?)(\d)',n); return 440*2**((NOTE[m[1]]+12*(int(m[2])+1)-69)/12)
def pc(n): return NOTE[re.match(r'([A-G]#?)',n)[1]]
def tone(f,dur,vel=1.0):
    n=int(SR*(dur+1.2)); t=np.arange(n)/SR
    s=np.zeros(n)
    for k,(mult,amp,dec) in enumerate([(1,1,2.2),(2.0,.45,3.5),(3.01,.25,5),(4.17,.12,7),(5.43,.06,9)]):
        s+=amp*np.sin(2*np.pi*f*mult*t)*np.exp(-dec*t)
    att=np.minimum(1,t/0.004); return vel*s*att
def bass(f,dur):
    n=int(SR*(dur+0.6)); t=np.arange(n)/SR
    return .35*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.exp(-1.6*t)*np.minimum(1,t/0.01)
def parse(s): return [(a,float(b)) for a,b in (x.split(':') for x in s.split())]
def song(mel,bpm,beats_per_bar,key,pickup=0):
    spb=60/bpm; total=sum(d for _,d in mel)*spb+3
    out=np.zeros(int(SR*total))
    root=NOTE[key]; chords={'I':[0,4,7],'IV':[5,9,0],'V':[7,11,2],'vi':[9,0,4]}
    roots={'I':0,'IV':5,'V':7,'vi':9}
    t=0.0; bars={}
    for n,d in mel:
        if n!='R':
            i=int(t*SR); x=tone(freq(n),d*spb); e=min(len(out),i+len(x)); out[i:e]+=x[:e-i]*.5
            b=int((t/spb+(beats_per_bar-pickup)%beats_per_bar)//beats_per_bar); bars.setdefault(b,[]).append((pc(n)-root)%12)
        t+=d*spb
    for b,pcs in bars.items():
        best=max(chords,key=lambda c: sum(p in chords[c] for p in pcs)+(0.5 if c=='I' else 0))
        f=freq('C2')*2**(((root+roots[best])%12)/12)
        bt=(b*beats_per_bar-(beats_per_bar-pickup)%beats_per_bar)*spb
        if bt<0: continue
        i=int(bt*SR); x=bass(f,beats_per_bar*spb); e=min(len(out),i+len(x)); out[i:e]+=x[:e-i]
    return out
jingle=parse('E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 '
             'E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4')
wish=parse('D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:2 R:1')
wish=wish+wish
dline='D5:1.5 C5:.5 B4:1 A4:1 G4:1 A4:1 B4:1 G4:1 A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 G4:1 F#4:1 G4:2 '
deck=parse(dline+dline+'A4:1.5 B4:.5 C5:1 A4:1 B4:1.5 C5:.5 D5:1 A4:1 B4:.5 C#5:.5 D5:1 E5:.5 F#5:.5 G5:1 F#5:1 E5:1 D5:2 '+dline)
silent=parse('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 '
             'A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6')
parts=[song(jingle,132,4,'C'),song(deck,112,4,'G'),song(wish,120,3,'G',pickup=1),song(silent,84,3,'C')]
gap=np.zeros(int(SR*1.0))
mix=np.concatenate(sum([[p,gap] for p in parts],[]))
# gentle room reverb
for d,g in [(0.031,.25),(0.047,.2),(0.071,.15),(0.113,.1)]:
    k=int(d*SR); mix[k:]+=g*mix[:-k]
mix/=np.max(np.abs(mix))*1.12
fade=int(SR*1.5); mix[-fade:]*=np.linspace(1,0,fade)
pcm=(mix*32767).astype(np.int16)
with wave.open('/home/claude/xmas/carols.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print(len(mix)/SR,'seconds')
