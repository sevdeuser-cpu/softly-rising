import subprocess as sp,numpy as np,sys
p=sp.Popen(['ffmpeg','-nostdin','-v','error','-i',sys.argv[1],'-vn','-f','f32le','-ac','2','-ar','48000','-'],stdout=sp.PIPE)
t=0;L=[]
while b:=p.stdout.read(48000*8*5):
    x=np.abs(np.frombuffer(b,np.float32).reshape(-1,2)).max(1)
    for i in np.where(x>.95)[0][::50]:L.append((round(t+i/48000,3),round(float(x[i]),2)))
    m=x.max()
    if m>.95:print('t',t,'max %.2f'%m,'adet',int((x>.95).sum()),'ilk',round(t+int(np.argmax(x))/48000,3))
    t+=5
print('sn',t)
