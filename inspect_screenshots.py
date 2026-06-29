from PIL import Image
import os
p='d:/workspace/websites/reference_images'
for fname in sorted(os.listdir(p)):
    if fname.lower().endswith(('.png','.jpg','.jpeg')):
        path=os.path.join(p,fname)
        img=Image.open(path).convert('RGB')
        w,h=img.size
        print('FILE:', fname)
        print('SIZE:', w, h)
        bw=w//8; bh=h//8
        for yy in range(8):
            row=[]
            for xx in range(8):
                block=img.crop((xx*bw, yy*bh, min(w, (xx+1)*bw), min(h, (yy+1)*bh)))
                pixels=list(block.getdata())
                avg=[sum(c)/len(pixels) for c in zip(*pixels)]
                lum=sum(avg)/3
                if lum<80:
                    ch='@'
                elif lum<130:
                    ch='#'
                elif lum<170:
                    ch='*'
                elif lum<210:
                    ch=':'
                else:
                    ch='.'
                row.append(ch)
            print(''.join(row))
        colors=img.resize((100,100)).getcolors(10000)
        colors=sorted(colors, key=lambda x: x[0], reverse=True)[:10]
        print('TOP COLORS:')
        for cnt,col in colors:
            print(' ', cnt, col)
        print('----')
