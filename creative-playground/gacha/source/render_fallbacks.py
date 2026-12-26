"""Render actual 3D geometry for devices that cannot create WebGL contexts."""
import sys, math, os, bpy
from pathlib import Path
from mathutils import Vector
from math import pi, sin, cos
ROOT=Path(sys.argv[sys.argv.index('--')+1]).resolve()
# Reuse the project's original geometry/material helpers, without running its figure generation.
exec((ROOT/'source/build_figures.py').read_text().split('for entry in COLLECTIBLES:')[0])
OUT=ROOT/'assets/fallbacks';OUT.mkdir(exist_ok=True)
def clear():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 for m in list(bpy.data.materials):
  if m.users==0:bpy.data.materials.remove(m)
def scene_setup(target,campos,ortho,res=640,samples=18):
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=samples;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.render.resolution_x=res;sc.render.resolution_y=res;sc.render.resolution_percentage=100;sc.world.color=(.23,.23,.23);sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
 def area(loc,energy,size):
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=energy;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
 area((-3,-5,7),700 if ortho>4 else 385,4);area((4,-2,5),330 if ortho>4 else 190,3.5);area((1,4,6),440 if ortho>4 else 280,3)
 bpy.ops.object.camera_add(location=campos);cam=bpy.context.object;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=ortho;sc.camera=cam;return sc,cam

def half(name,loc,r,m,top=True):
 n=36;k=15;v=[];faces=[]
 for j in range(k+1):
  a=(j/k)*(pi/2)+(0 if top else pi/2)
  for i in range(n):b=2*pi*i/n;v.append((loc[0]+r*sin(a)*cos(b),loc[1]+r*sin(a)*sin(b),loc[2]+r*cos(a)))
 for j in range(k):
  for i in range(n):u=(i+1)%n;faces.append((j*n+i,j*n+u,(j+1)*n+u,(j+1)*n+i))
 faces.append(tuple((k*n+i if top else n-1-i) for i in range(n)));me=bpy.data.meshes.new(name);me.from_pydata(v,[],faces);me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);return finish(o,m)
def torus(name,loc,r,t,m):
 bpy.ops.mesh.primitive_torus_add(major_segments=48,minor_segments=12,location=loc,major_radius=r,minor_radius=t);o=bpy.context.object;o.name=name;return finish(o,m)
def cap_at(loc,r,base,top,opened=False):
 a=Vector(loc);b=a+Vector((-.54*r,0,1.50*r)) if opened else a;lower=half('Coloured capsule shell',a,r,base,False);upper=half('Ivory capsule shell',b,r,top,True);torus('Capsule gold line',a,r*.987,r*.027,base);torus('Capsule top rim',b,r*.987,r*.020,top)
 # In open shell render inner surfaces too. Top half remains a solid, genuinely sculpted object.
 return lower,upper

def save(sc,name):sc.render.filepath=str(OUT/(name+'.png'));bpy.ops.render.render(write_still=True);print('FALLBACK_DONE',name,flush=True)
clear();sage=mat('Sage enamel','7EAC91');deep=mat('Deep enamel','406B58');gold=mat('Brass','D3A352',.52,.18);cream=mat('Cream resin','F7E5BD');pink=mat('Rose enamel','B96D66');ivory=mat('Ivory plastic','FFF1D3');dark=mat('Chute','293E32');
lathe('Foot',[(.05,.91),(.09,1.03),(.16,1.10),(.25,1.08),(.34,.96),(.43,.93)],deep,stretch=1);lathe('Body',[(.29,.95),(.37,1.03),(.56,1.02),(1.14,.93),(1.48,.90),(1.54,.94)],sage,stretch=1)
torus('Foot brass trim',(0,0,.34),1.018,.033,gold);torus('Neck brass trim',(0,0,1.45),.925,.045,gold)
cyl('Base collar',(0,0,1.54),1.04,.17,cream,bevel=.045);torus('Upper collar brass',(0,0,1.625),1.03,.04,gold)
cube('Panel',(0,-.89,.94),(1.23,.20,.87),cream,.12);cube('Panel border',(0,-1.0,.94),(1.08,.09,.72),deep,.09);cube('Inset',(0,-1.06,.94),(1.0,.06,.64),cream,.08)
# Label with real 3-dimensional letter geometry.
def label(text,x,y,z,size,m):
 bpy.ops.object.text_add(location=(x,y,z),rotation=(pi/2,0,0));o=bpy.context.object;o.data.body=text;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.extrude=.002;o.data.bevel_depth=.001;o.data.materials.append(m)
label('little wonders',0,-1.102,1.145,.120,deep);label('CAPSULE ATELIER',0,-1.105,1.055,.055,deep)
cyl('Crank backing',(0,-1.13,.76),.177,.10,gold,(pi/2,0,0),.022);cyl('Rose crank',(0,-1.20,.76),.133,.08,pink,(pi/2,0,0),.017);cube('Handle',(0,-1.28,.76),(.35,.125,.12),gold,.055);sphere('Crank center',(0,-1.35,.76),(.045,.025,.045),cream)
cube('Dispenser rim',(0,-.975,.445),(.58,.12,.28),deep,.09);cube('Dispenser dark recess',(0,-1.045,.445),(.46,.06,.19),dark,.065);cube('Dispenser gold tray',(0,-1.07,.345),(.55,.18,.065),gold,.027)
for x in [-.68,.68]:flower('Body flower',(x,-.755,.69),pink,gold,.70,True)
palette=['D8A1A4','ACC0A1','D6B175','ABC4D5','C09EC6','D2A28B'];positions=[(-.58,0,2.13),(-.22,-.54,2.04),(.48,-.33,2.13),(.52,.4,2.09),(-.12,.48,2.08),(-.53,-.35,2.56),(.12,-.53,2.61),(.53,-.03,2.66),(-.32,.50,2.68),(.17,.43,2.73),(-.14,-.1,3.12),(.28,-.09,3.03)]
for i,p in enumerate(positions):cap_at(p,.30,mat('Capsule '+str(i),palette[i%len(palette)],.52),ivory)
gl=bpy.data.materials.new('Clear hand-painted glass');gl.use_nodes=True;nodes=gl.node_tree.nodes;nodes.clear();out=nodes.new('ShaderNodeOutputMaterial');mix=nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.17;trans=nodes.new('ShaderNodeBsdfTransparent');glass=nodes.new('ShaderNodeBsdfGlass');glass.inputs['Color'].default_value=(.90,.96,.86,1);glass.inputs['Roughness'].default_value=.13;glass.inputs['IOR'].default_value=1.45;gl.node_tree.links.new(trans.outputs[0],mix.inputs[1]);gl.node_tree.links.new(glass.outputs[0],mix.inputs[2]);gl.node_tree.links.new(mix.outputs[0],out.inputs[0]);sphere('Glass globe',(0,0,2.64),(1.10,1.10,1.19),gl,segments=48,rings=32)
# Perimeter glints and crown cap.
high=mat('Glaze highlight','FFF9E7',.45);sphere('Glass reflective gleam',(-.62,-.81,3.0),(.063,.023,.28),high,(0,-.45,0));sphere('Glass glint',(-.81,-.61,2.77),(.036,.011,.096),high)
lathe('Machine crown',[(3.66,.90),(3.72,.94),(3.79,.94),(3.86,.83),(3.95,.60),(4.0,.35),(4.06,.16),(4.09,0.01)],deep,stretch=1);torus('Crown gold line',(0,0,3.735),.89,.041,gold);sphere('Crown knob',(0,0,4.13),(.19,.19,.15),gold);flower('Crown medallion',(0,-.83,3.85),pink,gold,.80,True)
sc,cam=scene_setup((0,0,2.12),(3.4,-8.5,4.0),4.85,800,25);save(sc,'machine')
for slug,dress,sash,petal,base,theme in COLLECTIBLES:
 clear();capsule_color={'white-rabbit':'A7B997','rabbit-hole':'9DB9CA','mushroom':'D0A77C','tea-party':'C995A7','rose-garden':'C27870','secret-garden':'D1AD65'}[slug];base_m=mat('Painted capsule',capsule_color,.56);top_m=mat('Warm ivory capsule','FFF0D4',.47);cap_at((0,0,.95),.82,base_m,top_m);flower('Capsule flower',(0,-.77,.67),top_m,mat('Center','D3A352'),1.6,True);sc,cam=scene_setup((0,0,.95),(2.4,-5.5,2.8),2.32,400,18);save(sc,slug+'-capsule')
 # pre-rendered open pose for software-only view
 clear();base_m=mat('Painted capsule',capsule_color,.56);top_m=mat('Warm ivory capsule','FFF0D4',.47);cap_at((0,0,.62),.69,base_m,top_m,True);sc,cam=scene_setup((-.12,0,1.05),(2.4,-5.5,2.8),2.70,384,12);save(sc,slug+'-open')
