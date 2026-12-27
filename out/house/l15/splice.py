# put the redrawn seconds back into their 30 s pieces (frame exact)
import subprocess as sp,sys,os
T=sys.argv[1];E='-colorspace bt709 -color_primaries bt709 -color_trc bt709'.split();os.makedirs(T+'/new',exist_ok=True);P={}
for q in open(T+'/ranges.txt').read().split(','):
    a,b=map(int,q.split('-'));P.setdefault(a//720*720,[]).append((a,b))
n=lambda f:int(sp.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().strip(','))
for p,L in sorted(P.items()):
    old=f'{T}/f15/part_{p:05d}.mp4';out=f'{T}/new/part_{p:05d}.mp4';N=n(old);inp=['-i',old];fl=[];seg=[];c=p;k=0
    def keep(a,b):
        if b>a:fl.append(f'[0:v]trim=start_frame={a-p}:end_frame={b-p},setpts=PTS-STARTPTS[o{a}]');seg.append(f'[o{a}]')
    for a,b in L:
        f=f'{T}/fix/part_{a:05d}.mp4';assert n(f)==b-a,(f,n(f),b-a);k+=1;inp+=['-i',f];keep(c,a);fl.append(f'[{k}:v]setpts=PTS-STARTPTS[n{a}]');seg.append(f'[n{a}]');c=b
    keep(c,p+N)
    r=sp.run(['ffmpeg','-nostdin','-y','-v','error',*inp,'-filter_complex',';'.join(fl)+';'+''.join(seg)+f'concat=n={len(seg)}:v=1[v]','-map','[v]','-r','24','-c:v','libx264','-preset','veryfast','-crf','17','-g','48','-pix_fmt','yuv420p',*E,out]);assert r.returncode==0 and n(out)==N,(p,n(out),N);print(p,N,'ok',flush=True)
print('SPLICED')
