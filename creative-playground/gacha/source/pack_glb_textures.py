import struct,json,sys
from PIL import Image
from io import BytesIO
from pathlib import Path
p=Path(sys.argv[1]);b=p.read_bytes();n=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+n]);d=b[28+n:]
images={im['bufferView']:im for im in j['images']}
base={j['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']]['source'] for m in j['materials'] if 'baseColorTexture' in m.get('pbrMetallicRoughness',{})}
baseviews={j['images'][i]['bufferView'] for i in base}
buf=bytearray()
for i,v in enumerate(j['bufferViews']):
    start=v.get('byteOffset',0);data=d[start:start+v['byteLength']]
    if i in images:
        im=Image.open(BytesIO(data)).convert('RGB');maxsize=1536 if i in baseviews else 1024;im.thumbnail((maxsize,maxsize),Image.Resampling.LANCZOS)
        bio=BytesIO()
        if i in baseviews: im.save(bio,format='JPEG',quality=91,subsampling=0,optimize=True);images[i]['mimeType']='image/jpeg'
        else: im.save(bio,format='PNG',optimize=True);images[i]['mimeType']='image/png'
        data=bio.getvalue()
    v['byteOffset']=len(buf);v['byteLength']=len(data); buf+=data;buf+=b'\0'*((-len(buf))%4)
j['buffers'][0]['byteLength']=len(buf)
jj=json.dumps(j,separators=(',',':')).encode();jj+=b' '*((-len(jj))%4)
p.write_bytes(struct.pack('<III',0x46546c67,2,28+len(jj)+len(buf))+struct.pack('<II',len(jj),0x4e4f534a)+jj+struct.pack('<II',len(buf),0x004e4942)+buf)
print('Optimized web GLB',p.stat().st_size)
