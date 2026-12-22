# Draws the cover subjects in text characters, for the wall behind the bookshelf: data/book-art.js.
#   python wall.py RENDERS data/book-art.js [name ...]     the same names, in the same order, as engrave.py
# Each cell takes the character of JetBrains Mono whose ink sits most like the picture's light in that cell.
import sys, io, json, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
from engrave import C, hexc, H
COLS,ROWS,SX,SY=78,46,3,5
def font():
    from fontTools.ttLib import TTFont
    p=next(q for q in (f"{H}/../../fonts/jetbrains-mono.woff2",f"{H}/../../ds/fonts/jetbrains-mono.woff2") if os.path.exists(q)); f=TTFont(p); f.flavor=None; b=io.BytesIO(); f.save(b); b.seek(0); return ImageFont.truetype(b,40)
def glyphs():
    f=font(); w,h=24,40; g=[]; S=[chr(c) for c in range(32,127) if chr(c) not in '"\\`$<&']
    for ch in S:
        im=Image.new("L",(w,h)); ImageDraw.Draw(im).text((w/2,h*.77),ch,255,f,anchor="ms"); g.append(np.asarray(im.resize((SX,SY),Image.BOX),np.float32).ravel()/255)
    g=np.array(g); return S,g/g.max()
def art(d,i,S,G):
    n=C[i][0]; light=hexc(C[i][4]).mean()<hexc(C[i][3]).mean(); W,Hh=COLS*SX,ROWS*SY
    a=lambda k: np.asarray(Image.open(f"{d}/{n}_{k}.png").convert("RGBA"),np.float32)/255
    c,nn=a("c"),a("n"); m=c[...,3]; t=c[...,:3].mean(-1); v=t[m>.5]; lo,hi=np.percentile(v,4),np.percentile(v,97); t=np.clip((t-lo)/(hi-lo),0,1)
    if light: t=1-t
    e=sum(nd.gaussian_gradient_magnitude(nn[...,k]*m,2.2) for k in range(3)); e=np.clip(e/.12,0,1)
    t=(.10+.62*t**1.15)*m; t=np.maximum(t,e*.8*(m>.1)); im=Image.fromarray(t.astype(np.float32)).resize((W,Hh),Image.BOX); t=np.asarray(im)
    q=t.reshape(ROWS,SY,COLS,SX).transpose(0,2,1,3).reshape(ROWS,COLS,-1); k=((q[:,:,None,:]-G[None,None]*.9)**2).sum(-1).argmin(-1); k[q.max(-1)<.05]=0
    return "\n".join("".join(S[j] for j in r).rstrip() for r in k)
if __name__=="__main__":
    d,out,*only=sys.argv[1:]; names=[c[0] for c in C]; S,G=glyphs(); idx=[names.index(n) for n in only]
    open(out,"w",encoding="utf8",newline="\n").write("// Drawn by tools/covers/wall.py: the subject of each cover in text characters, 78 by 46, in the order of COVERS (the spare one last)\nconst BOOK_ART="+json.dumps([art(d,i,S,G) for i in idx]).replace('", "','",\n"')+";\n"); print(os.path.getsize(out)//1024,"KB")
