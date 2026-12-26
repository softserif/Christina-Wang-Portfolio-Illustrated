"""Build the approved Version 2 Japanese capsule machine as a real, detachable-part GLB.
Run blender -b -t 8 --python source/build_machine_v2.py -- <gacha-directory>.
Blender Z-up; glTF export converts to Y-up and faces +Z.
"""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
from math import sin, cos, pi
ROOT=Path(sys.argv[sys.argv.index('--')+1]).resolve()
exec((ROOT/'source/build_figures.py').read_text().split('for entry in COLLECTIBLES:')[0])
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
OUT=ROOT/'assets/machine'
cream=mat('Warm ivory matte resin','F7E9D4',.73)
capcream=mat('Lid porcelain','FFF1DD',.76)
seam=mat('Warm ink edge','9A826D',.84)
warm=mat('Inner cabinet','D7CCB9',.8)
blue=mat('Powder blue','9DBED1',.65)
blue_dark=mat('Inside pickup bay','506471',.78)
coral=mat('Peach coral','EEA88C',.65)
mint=mat('Pastel mint','B7D8C9',.69)
ink=mat('Coin slot','62554D',.6)
silver=mat('Coin return metal','CAC3B2',.52,.17)
ivory=mat('Pearl cream','FFF4DF',.70)
# Overall footprint: 2.18w * 1.55d * 3.85h.
def empty(name,loc):
 o=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(o);o.location=loc;return o
def attach(o,p):
 bpy.context.view_layer.update();w=o.matrix_world.copy();o.parent=p;o.matrix_world=w;return o
def front_cyl(name,x,y,z,r,d,m):return cyl(name,(x,y,z),r,d,m,(pi/2,0,0),min(.04,d*.35))
def front_box(name,x,y,z,w,d,h,m,r=.04):return cube(name,(x,y,z),(w,d,h),m,r)
def round_rect(w,h,r,cx=0,cz=0,n=10):
 pts=[]
 for ax,az,ang in [(1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)]:
  for j in range(n+1):
   a=math.radians(ang+j*90/n);pts.append((cx+ax*(w/2-r)+r*cos(a),cz+az*(h/2-r)+r*sin(a)))
 return pts
def profile_y(z):
 return -.845-.105*(1-((z-2.55)/.92)**2)
def frame(name,w,h,r,cx,cz,depth,radius,m):
 pts=round_rect(w,h,r,cx,cz)
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=radius;c.resolution_u=12;c.bevel_resolution=4
 sp=c.splines.new('POLY');sp.points.add(len(pts)-1)
 for p,(x,z) in zip(sp.points,pts):p.co=(x,profile_y(z)+depth,z,1)
 sp.use_cyclic_u=True;o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);o.data.materials.append(m)
 return o
# Rounded two-storey cabinet: base, chassis, broad window, generous cream lid.
cube('Bottom seam', (0,0,.105),(2.13,1.52,.15),seam,.066)
cube('Rounded foot',(0,0,.18),(2.21,1.60,.20),cream,.09)
cube('Lower cabinet',(0,.025,.90),(2.18,1.48,1.39),cream,.13)
# A softly sloped control ledge in the reference.
cube('Sloped control ledge',(0,-.33,1.51),(2.16,.83,.27),cream,.095,(math.radians(16),0,0))
cube('Hopper lower lip',(0,0,1.67),(2.17,1.50,.20),cream,.075)
cube('Upper back wall',(0,.65,2.54),(2.14,.18,1.77),cream,.060)
cube('Upper left wall',(-.985,.02,2.56),(.19,1.43,1.77),cream,.069)
cube('Upper right wall',(.985,.02,2.56),(.19,1.43,1.77),cream,.069)
cube('Internal back',(0,.535,2.55),(1.81,.06,1.64),warm,.035)
cube('Upper lid seam',(0,0,3.42),(2.13,1.52,.105),seam,.041)
cube('Upper headband',(0,0,3.52),(2.22,1.62,.34),cream,.112)
cube('Rounded crown',(0,.03,3.73),(2.08,1.49,.27),capcream,.13)
# Powder blue name plate; understated original brand.
front_box('Blue plaque',0,-.819,3.55,1.17,.12,.22,blue,.074)
def label(text,x,y,z,size,m):
 bpy.ops.object.text_add(location=(x,y,z),rotation=(pi/2,0,0));o=bpy.context.object;o.data.body=text;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.extrude=.001;o.data.bevel_depth=.0007;o.data.materials.append(m);return o
label('little wonders',0,-.891,3.55,.085,ivory)
# 4 raised salmon buttons and blue accent on the sloped ledge.
cube('Control panel',(-.41,-.745,1.51),(1.10,.17,.245),capcream,.04,(math.radians(14),0,0))
for i,x in enumerate([-.79,-.54,-.29,-.04]):
 cube('Peach control '+str(i),(x,-.848,1.55),(.157,.069,.105),coral,.035,(math.radians(14),0,0))
cube('Blue control strip',(-.41,-.84,1.465),(.91,.054,.065),blue,.022,(math.radians(14),0,0))
cube('Coin slot surround',(.27,-.765,1.515),(.15,.16,.25),capcream,.032,(math.radians(14),0,0))
cube('Coin slot recess',(.27,-.854,1.53),(.049,.033,.16),ink,.015,(math.radians(14),0,0))
front_cyl('Coin return rim',.62,-.815,1.48,.103,.05,silver)
front_cyl('Coin return inset',.62,-.847,1.48,.075,.022,warm)
# Independent crank group, local Y axis facing outward (glTF local Z).
knob=empty('CrankAssembly',(-.52,-.79,.93))
attach(front_cyl('Coral dial',-.52,-.83,.93,.405,.135,coral),knob)
attach(front_cyl('Mint center knob',-.52,-.948,.93,.258,.15,mint),knob)
attach(front_cyl('Mint rounded face',-.52,-1.028,.93,.225,.06,mint),knob)
# Very small embossed marker so the rotation is readable.
attach(cube('Knob marker',(-.52,-1.064,1.078),(.055,.019,.075),ivory,.009),knob)
# Recessed collection bay and separate hinged blue pickup flap.
front_box('Hatch beveled rim',.55,-.758,.74,.56,.13,.57,capcream,.068)
front_box('Hatch recess',.55,-.838,.74,.46,.06,.46,blue_dark,.033)
hatch=empty('HatchAssembly',(.55,-.898,.966))
attach(front_box('Blue hinged flap',.55,-.903,.745,.427,.055,.437,blue,.028),hatch)
front_box('Hatch bottom lip',.55,-.87,.48,.50,.12,.064,cream,.025)
# Store-style capsules, real split shells with pastel palette and a shallow seam.
palette=[('C3DCCB','BDD4C1'),('D9E6DA','BBD5C3'),('E6B2A0','F0B39F'),('F5DCA5','E9D49E'),('AFCFE5','9DBFD7'),('E3C4B6','EFC0AA')]
def shell_material(i,j):return mat('Pastel shell '+str(i)+'-'+str(j),palette[i%len(palette)][j],.64)
def add_cap(i,x,y,z,r):
 p=empty('ReservoirCapsule_%02d'%i,(x,y,z));p.rotation_euler=(0,0,0)
 o=sphere('Capsule sphere %02d'%i,(x,y,z),(r,r,r),shell_material(i,0),segments=32,rings=24)
 o.data.materials.append(shell_material(i,1))
 for poly in o.data.polygons:
  val=sum(o.data.vertices[v].co.z for v in poly.vertices)/len(poly.vertices)
  poly.material_index=0 if val>=0 else 1
 attach(o,p)
 bpy.ops.mesh.primitive_torus_add(major_segments=36,minor_segments=8,location=(x,y,z),major_radius=r*.994,minor_radius=r*.011)
 o=bpy.context.object;o.name='Capsule seam %02d'%i;finish(o,shell_material(i,1));attach(o,p)
 p.rotation_euler=(.15*(i%5-2),.58*(i%4-1.5),.73*i)
 return p
front=[(-.67,-.31,1.96,.265),(-.13,-.34,1.95,.27),(.42,-.34,1.96,.27),(.70,-.30,2.39,.255),(.15,-.34,2.47,.27),(-.42,-.30,2.45,.27),(-.68,-.27,2.91,.255),(-.10,-.34,3.00,.26),(.45,-.28,2.96,.265),(.71,-.20,3.18,.22)]
back=[(-.59,.22,1.96,.27),(-.02,.27,2.00,.27),(.55,.25,1.97,.26),(-.67,.29,2.48,.27),(-.11,.25,2.53,.27),(.46,.24,2.48,.27),(-.47,.25,3.02,.27),(.08,.26,3.07,.26),(.62,.29,3.00,.26)]
for i,(x,y,z,r) in enumerate(front+back):add_cap(i,x,y,z,r)
# Actual front artwork is the printed panel taken from the selected Midjourney concept.
card_mat=mat('Wonderland illustrated display card','FFFFFF',.86)
nodes=card_mat.node_tree.nodes;bsdf=nodes.get('Principled BSDF');tex=nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(OUT/'display-card.jpg'));card_mat.node_tree.links.new(tex.outputs['Color'],bsdf.inputs['Base Color'])
# Curved transparent window; card sits inside it.
verts=[(-.87,-.82,1.79),(.19,-.82,1.79),(.19,-.899,3.15),(-.87,-.899,3.15)]
me=bpy.data.meshes.new('Printed card plane');me.from_pydata(verts,[],[(0,1,2,3)]);me.update()
uv=me.uv_layers.new(name='UVMap')
for loop,coord in zip(uv.data,[(0,0),(1,0),(1,1),(0,1)]):loop.uv=coord
o=bpy.data.objects.new('Actual Wonderland artwork',me);bpy.context.collection.objects.link(o);o.data.materials.append(card_mat)
# Delicate clear acrylic rim with a lightly transparent face.
glass=bpy.data.materials.new('Clear acrylic front');glass.use_nodes=True;gp=glass.node_tree.nodes.get('Principled BSDF');gp.inputs['Base Color'].default_value=(.87,.94,.99,1);gp.inputs['Alpha'].default_value=.095;gp.inputs['Roughness'].default_value=.2;gp.inputs['Metallic'].default_value=0;glass.diffuse_color=(.87,.94,.99,.095);glass.surface_render_method='DITHERED'
rim=mat('Acrylic bevel rim','CDBFAD',.44)
frame('Window outer dark seam',1.93,1.79,.22,0,2.54,.012,.033,seam)
frame('Acrylic rounded border',1.89,1.75,.22,0,2.54,-.018,.025,rim)
frame('Light reflected rounded border',1.83,1.69,.20,0,2.54,-.035,.012,ivory)
pts=round_rect(1.86,1.72,.22,0,2.54)
vs=[(0,profile_y(2.54)-.045,2.54)]+[(x,profile_y(z)-.045,z) for x,z in pts]
fs=[(0,1+i,1+(i+1)%len(pts)) for i in range(len(pts))]
me=bpy.data.meshes.new('Curved acrylic');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('Transparent window',me);bpy.context.collection.objects.link(o);finish(o,glass)
# Export the solid cabinet including individual moving nodes.
# Convert curves and lettering to meshes before glTF export.
bpy.ops.object.select_all(action='DESELECT')
for ob in list(bpy.context.scene.objects):
 if ob.type in {'CURVE','FONT'}:
  ob.select_set(True);bpy.context.view_layer.objects.active=ob;bpy.ops.object.convert(target='MESH');ob.select_set(False)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(OUT/'machine-v2.glb'),export_format='GLB',export_apply=True,export_materials='EXPORT',export_yup=True)
# High-quality transparent actual geometry render for no-WebGL browsers.
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=112;sc.cycles.use_denoising=False
sc.render.film_transparent=True;sc.render.resolution_x=860;sc.render.resolution_y=860;sc.render.resolution_percentage=100;sc.world.color=(.27,.27,.27);sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
def area(loc,energy,size):
 bpy.ops.object.light_add(type='AREA',location=loc);ob=bpy.context.object;ob.data.energy=energy;ob.data.shape='DISK';ob.data.size=size;ob.rotation_euler=(Vector((0,0,1.95))-ob.location).to_track_quat('-Z','Y').to_euler()
area((-4,-5,6),850,5);area((4,-2,4.4),350,4);area((1,4,5.5),450,4)
bpy.ops.object.camera_add(location=(3.2,-8.5,4.0));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,1.94))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.65;sc.camera=cam
sc.render.filepath=str(OUT/'machine-v2.png');bpy.ops.render.render(write_still=True)
print('MACHINE_V2_READY',flush=True)
