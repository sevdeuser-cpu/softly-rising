"""sheets/<sign>.(webp|png|jpg) (6 waist-up poses, 3x2, on green) -> lit/lv_<sign>1..6.png on the 1004x898 seat canvas of format_dinner.html. usage: python cut.py scorpio ..."""
import sys,os,glob,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
D=os.path.dirname(os.path.abspath(__file__));CW,CH=1300,898
ZS=dict(virgo=1.8,gemini=2.25,leo=2.15,aries=2.5,pisces=2.0,aquarius=2.05,cancer=2.1,sagittarius=2.15,taurus=2.15,capricorn=1.95,libra=2.2,scorpio=2.0)
def run(s,Z=None,warm=(1.02,.97,.98),cool=(.84,.78,1.02),rim=.5):
    im=Image.open(glob.glob(f'{D}/sheets/{s}.*')[0]).convert('RGB');W,H=im.size;a=np.asarray(im).astype(float)/255
    bg=(a[...,1]-np.maximum(a[...,0],a[...,2]))>.5;L,n=nd.label(~bg);ar=nd.sum(~bg,L,range(1,n+1));big=[i for i in range(n) if ar[i]>W*H*.02];assert len(big)==6,(s,len(big))
    cm=nd.center_of_mass(~bg,L,range(1,n+1));ys=sorted(big,key=lambda i:cm[i][0]);order=sorted(ys[:3],key=lambda i:cm[i][1])+sorted(ys[3:],key=lambda i:cm[i][1]);fo=nd.find_objects(L);z=(Z or ZS[s])*1024/H
    for k,i in enumerate(order):
        sl=fo[i];y0=max(0,sl[0].start-6);sk=L[sl]==i+1;top=sk[:int(.36*sk.shape[0])];cx=sl[1].start+(np.where(top.any(0))[0][[0,-1]].mean()+sk.shape[1]/2)/2   # between head centre and body centre
        w,h=CW/z,CH/z;x0=cx-w/2;box=(int(x0),y0,int(x0+w),int(y0+h));c=np.zeros((box[3]-box[1],box[2]-box[0],3));c[...,1]=1
        xa,xb,ya,yb=max(0,box[0]),min(W,box[2]),box[1],min(H,box[3]);p=a[ya:yb,xa:xb].copy();o=(L[ya:yb,xa:xb]>0)&(L[ya:yb,xa:xb]!=i+1);p[nd.binary_dilation(o,iterations=3)]=(0,1,0);p[sl[0].stop-ya-2:]=(0,1,0);c[:yb-ya,xa-box[0]:xb-box[0]]=p
        c=np.asarray(Image.fromarray((c*255).astype('uint8')).resize((CW,CH),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,80,2))).astype(float)/255
        g=c[...,1]-np.maximum(c[...,0],c[...,2]);lo=.26 if s=='taurus' else .13;edge=np.clip(1-(nd.distance_transform_edt(g<.45)-3)/4,0,1);al=(1-np.clip((g-.05)/.5,0,1))*edge+(1-np.clip((g-lo)/.5,0,1))*(1-edge);m=np.maximum(c[...,0],c[...,2]);sp=np.maximum(edge,np.clip((g-lo+.02)/.06,0,1));c[...,1]=np.minimum(c[...,1],m)*sp+c[...,1]*(1-sp)      # green cloth keeps its colour, only edges and glass lose the spill
        al=np.asarray(Image.fromarray((al*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)))/255.
        x=np.linspace(0,1,CW)[None,:,None];r=c*(np.array(warm)*(1-x)+np.array(cool)*x);inn=lambda dx:np.clip(al-nd.gaussian_filter(np.roll(al,dx,1),5),0,1)[...,None]
        r=r+inn(10)*np.array([1,.72,.4])*rim+inn(-10)*np.array([.62,.42,1])*rim*.8;Image.fromarray((np.dstack([np.clip(r,0,1),al])*255).astype('uint8')).save(f'{D}/lit/lv_{s}{k+1}.png')
    print(s,'ok',round(z,2))
for s in sys.argv[1:]: run(s)
