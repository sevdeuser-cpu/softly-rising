# look.sh TIMELINE_DIR OUT name id+off ...   -> contact sheet OUT/name.jpg
V=$1; O=$2; N=$3; shift 3; mkdir -p "$O/$N"; rm -f "$O/$N"/t*.jpg
T=$(python -c "
import json,sys,re
G={s['id']:s for s in json.load(open('$V/timeline.json'))['segments']};r=[]
for a in sys.argv[1:]:
    m=re.match(r'(\w+?)(?:@([a-z]+))?([+-][\d.]+)?$',a);s=G[m[1]];b=s['start']
    if m[2]: b=next(w['t'] for w in s['words'] if re.sub('[^a-z]','',w['w'].lower())==m[2])
    r.append(round(b+float(m[3] or 0),2))
print(','.join(map(str,sorted(r))))" "$@")
CASTB=all timeout 170 node out/house/dinner.js $V "$O/$N" $T | tail -1 | grep -o 'dur.*'
python - "$O" "$N" <<'P'
import sys,glob;from PIL import Image,ImageDraw
O,N=sys.argv[1:];L=sorted(glob.glob(f'{O}/{N}/t*.jpg'),key=lambda f:float(f.replace('\\','/').split('/t')[-1][:-4]));n=len(L);c=Image.new('RGB',(3*640,-(-n//3)*362))
for i,f in enumerate(L):
    m=Image.open(f).resize((638,359));ImageDraw.Draw(m).text((6,4),f.replace('\\','/').split('/t')[-1][:-4],fill='yellow');c.paste(m,((i%3)*640,(i//3)*362))
c.save(f'{O}/{N}.jpg',quality=88)
P
