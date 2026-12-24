#!/usr/bin/env python3
"""Optimize the Mint "Formula Race Car" GLB for Drive mode.

Source: https://mint.gg/free-3d-models/formula-race-car
Licence: CC0 1.0 Universal (page states: free under CC0 1.0, no account,
no attribution, commercial use allowed) - checked 2026-12-25.

The source is a single merged mesh (1.71 MB, 18,402 tris, 3x 2048px
textures, ground not at y=0). This script:
  - splits the four wheels into named nodes by spatial clustering around
    the measured axle centres (front z=+0.535, rear z=-0.687, y=-0.087,
    tyre radius 0.131, inner sidewall |x|~0.20; nose is +z), storing each
    axle centre in node extras so the game can spin/steer them;
  - shifts the car so the tyres touch y=0;
  - resizes diffuse 2048->1024 and normal 2048->512, drops the ORM map
    (material factors set instead);
  - quantizes positions/normals/UVs (KHR_mesh_quantization) and uses
    uint16 indices.
Result: src/models/race-car.glb, 459 KB, same 18,402 tris.

Usage: python3 scripts/optimize-race-car.py <source.glb> [output.glb]
Requires: numpy, Pillow.
"""
import json, struct, io, sys
import numpy as np
from PIL import Image
src=sys.argv[1]
dst=sys.argv[2] if len(sys.argv)>2 else "src/models/race-car.glb"
d=open(src,'rb').read(); ln=struct.unpack('<I',d[12:16])[0]; g=json.loads(d[20:20+ln])
off=20+ln; blen=struct.unpack('<I',d[off:off+4])[0]; buf=d[off+8:off+8+blen]
def acc(i):
 a=g['accessors'][i]; bv=g['bufferViews'][a['bufferView']]
 dt={5126:'f4',5125:'u4'}[a['componentType']]; n={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
 return np.frombuffer(buf,dtype=dt,count=a['count']*n,offset=bv.get('byteOffset',0)).reshape(-1,n).copy()
pos=acc(0).astype(np.float64); nrm=acc(1).astype(np.float64); uv=acc(2).astype(np.float64)
idx=acc(3).ravel().reshape(-1,3).astype(np.int64)
cent=pos[idx].mean(1)
# Axles measured from geometry: front z .535, rear z -.687, centre y -.087, r .131, inner sidewall |x|~.20
GROUND=0.21839413046836853  # -min.y
wheels=[("wheel-front-left",1,0.535),("wheel-front-right",-1,0.535),
        ("wheel-rear-left",1,-0.687),("wheel-rear-right",-1,-0.687)]
assign=np.full(len(idx),-1)  # -1 body, else wheel index
for wi,(name,side,zc) in enumerate(wheels):
    r=np.hypot(cent[:,1]+0.087, cent[:,2]-zc)
    m=(cent[:,0]*side>=0.195)&(r<0.142)&(np.abs(cent[:,2]-zc)<0.145)
    assign[m]=wi
    print(name,'tris',int(m.sum()))
print('body tris',int((assign<0).sum()),'total',len(idx))

parts=[]  # (name, translation, tri_indices, origin)
parts.append(("body",[0,GROUND,0],np.where(assign<0)[0],np.array([0.0,0,0])))
for wi,(name,side,zc) in enumerate(wheels):
    origin=np.array([0,-0.087,zc])  # axle centre; x kept absolute (spin axis = x through origin)
    parts.append((name,[0,GROUND-0.087,zc],np.where(assign==wi)[0],origin))

# textures: diffuse 1024, normal 512, drop ORM
def tex_bytes(i,size,q):
    bv=g['bufferViews'][g['images'][i]['bufferView']]
    im=Image.open(io.BytesIO(buf[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB')
    im=im.resize((size,size),Image.LANCZOS)
    b=io.BytesIO(); im.save(b,'JPEG',quality=q,optimize=True); return b.getvalue()
diffuse=tex_bytes(0,1024,80); normal=tex_bytes(2,512,80)
print('diffuse',len(diffuse),'normal',len(normal))

out=bytearray(); views=[]; accessors=[]
def add_view(data,target=None):
    while len(out)%4: out.append(0)
    views.append({'buffer':0,'byteOffset':len(out),'byteLength':len(data),**({'target':target} if target else {})})
    out.extend(data); return len(views)-1
def add_acc(view,ctype,count,typ,normalized=False,mn=None,mx=None):
    a={'bufferView':view,'componentType':ctype,'count':int(count),'type':typ}
    if normalized: a['normalized']=True
    if mn is not None: a['min']=mn; a['max']=mx
    accessors.append(a); return len(accessors)-1

meshes=[]; nodes=[]
for name,trans,tris,origin in parts:
    tri_idx=idx[tris]
    used,inv=np.unique(tri_idx,return_inverse=True)
    pf=(pos[used]-origin)
    mn=pf.min(0); extent=float((pf.max(0)-mn).max())
    p=np.clip(np.round((pf-mn)/extent*65535),0,65535).astype(np.uint16)
    n=np.clip(np.round(nrm[used]*127),-127,127).astype(np.int8)
    u=np.clip(np.round(uv[used]*65535),0,65535).astype(np.uint16)
    ii=inv.reshape(-1,3).astype(np.uint16)
    assert len(used)<65536
    pa=add_acc(add_view(p.tobytes(),34962),5123,len(used),'VEC3',normalized=True,mn=[0,0,0],mx=[1,1,1])
    na=add_acc(add_view(n.tobytes(),34962),5120,len(used),'VEC3',normalized=True)
    ua=add_acc(add_view(u.tobytes(),34962),5123,len(used),'VEC2',normalized=True)
    ia=add_acc(add_view(ii.tobytes(),34963),5123,ii.size,'SCALAR')
    meshes.append({'name':name,'primitives':[{'attributes':{'POSITION':pa,'NORMAL':na,'TEXCOORD_0':ua},'indices':ia,'mode':4,'material':0}]})
    node={'name':name,'mesh':len(meshes)-1,'translation':[float(trans[i]+mn[i]) for i in range(3)],'scale':[extent,extent,extent]}
    if name.startswith('wheel-'): node['extras']={'axle':[float(x) for x in trans]}
    nodes.append(node)
    print(name,'verts',len(used),'tris',len(tris),'bounds min',(pf.min(0)+trans).round(3),'max',(pf.max(0)+trans).round(3),'extent',round(extent,3))
dv=add_view(diffuse); nv=add_view(normal)
gltf={
 'asset':{'version':'2.0','generator':'Mint Formula Race Car (CC0 1.0, mint.gg) - wheels split, textures resized'},
 'scene':0,'scenes':[{'nodes':list(range(len(nodes)))}],'nodes':nodes,'meshes':meshes,
 'materials':[{'name':'livery','pbrMetallicRoughness':{'baseColorFactor':[1,1,1,1],'metallicFactor':0.12,'roughnessFactor':0.55,'baseColorTexture':{'index':0}},'normalTexture':{'index':1},'doubleSided':False}],
 'textures':[{'source':0},{'source':1}],
 'images':[{'mimeType':'image/jpeg','bufferView':dv,'name':'diffuse'},{'mimeType':'image/jpeg','bufferView':nv,'name':'normal'}],
 'accessors':accessors,'bufferViews':views,'buffers':[{'byteLength':len(out)}],
 'extensionsUsed':['KHR_mesh_quantization'],'extensionsRequired':['KHR_mesh_quantization'],
}
js=json.dumps(gltf,separators=(',',':')).encode()
while len(js)%4: js+=b' '
while len(out)%4: out.append(0)
total=12+8+len(js)+8+len(out)
with open(dst,'wb') as f:
    f.write(struct.pack('<III',0x46546C67,2,total))
    f.write(struct.pack('<II',len(js),0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II',len(out),0x004E4942)); f.write(out)
print('wrote',dst,total)
