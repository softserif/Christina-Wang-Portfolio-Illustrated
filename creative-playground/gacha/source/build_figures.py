"""Create original, stylized matte resin prototypes for the six Wonderland figures.
Run: blender -b -t 6 --python source/build_figures.py -- <gacha directory>
No external character assets are used. Replace the GLBs with final Tripo exports when ready.
"""
import bpy, math, sys, os, random
from mathutils import Vector
from math import sin,cos,pi
from pathlib import Path
ROOT = Path(sys.argv[sys.argv.index('--')+1]).resolve() if '--' in sys.argv else Path.cwd()
MD=ROOT/'assets/models'; IM=ROOT/'assets/figures'; MD.mkdir(parents=True,exist_ok=True);IM.mkdir(parents=True,exist_ok=True)
COLLECTIBLES=[
('white-rabbit','F4E1AE','7F9F91','E07360','B9C9A1','rabbit'),
('rabbit-hole','BFD3D9','7896A6','EFCBA2','A5B8CF','watch'),
('mushroom','E7DFB7','8D9A6C','CD795D','C3B98A','mushroom'),
('tea-party','EFCDC6','A67791','D7A45A','D6B9C4','tea'),
('rose-garden','F1D7BA','AF514D','B34E4B','CDA992','rose'),
('secret-garden','F6E7C4','A79ABD','E5B75F','C7B5D4','book')]

def color(hex):
 s=hex.strip('#'); rgb=[int(s[i:i+2],16)/255 for i in (0,2,4)];return tuple((x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4) for x in rgb)+(1,)
def mat(name,hex,rough=.79,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=color(hex);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=color(hex);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;return m

def finish(obj,m):
 obj.data.materials.append(m)
 if obj.type=='MESH':
  for f in obj.data.polygons:f.use_smooth=True
 return obj

def sphere(name,loc,scale,m,rot=None,segments=24,rings=16):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=rings,location=loc);o=bpy.context.object;o.name=name;o.scale=scale
 if rot:o.rotation_euler=rot
 return finish(o,m)
def cube(name,loc,scale,m,bevel=.045,rot=None):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if rot:o.rotation_euler=rot
 mod=o.modifiers.new('Rounded corners','BEVEL');mod.width=bevel;mod.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return finish(o,m)
def cyl(name,loc,rad,depth,m,rot=None,bevel=.025):
 bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=rad,depth=depth,location=loc);o=bpy.context.object;o.name=name
 if rot:o.rotation_euler=rot
 mod=o.modifiers.new('Soft rounded rim','BEVEL');mod.width=bevel;mod.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return finish(o,m)
def capsule(name,a,b,r,m,scaleB=1):
 a,b=Vector(a),Vector(b);d=b-a;o=sphere(name,(a+b)/2,(r,r,(d.length/2+r)*scaleB),m);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o

def tube(name,points,r,m):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.resolution_u=12;c.bevel_depth=r;c.bevel_resolution=3
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
 for p,loc in zip(sp.bezier_points,points):p.co=loc;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);o.data.materials.append(m);return o

def lathe(name,levels,m,pleats=0,stretch=.78):
 n=80;v=[];f=[]
 for z,r in levels:
  for i in range(n):
   a=2*pi*i/n;rr=r*(1+pleats*cos(10*a)*(r/.55));v.append((rr*cos(a),stretch*rr*sin(a),z))
 for k in range(len(levels)-1):
  for i in range(n):j=(i+1)%n;f.append((k*n+i,k*n+j,(k+1)*n+j,(k+1)*n+i))
 f.extend([tuple(range(n-1,-1,-1)),tuple((len(levels)-1)*n+i for i in range(n))]);mesh=bpy.data.meshes.new(name);mesh.from_pydata(v,[],f);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);return finish(o,m)

def flower(name,center,petal,core,scale=1,front=True):
 x,y,z=center
 for i in range(5):
  a=2*pi*i/5+pi/2;dx,dz=sin(a)*.087*scale,cos(a)*.087*scale
  if front:sphere(name+' petal',(x+dx,y,z+dz),(.060*scale,.030*scale,.086*scale),petal,(0,a,0),20,12)
  else:sphere(name+' petal',(x+dx,y+dz,z),(.060*scale,.086*scale,.029*scale),petal,(0,0,-a),20,12)
 sphere(name+' center',(x,y-.024*scale,z) if front else (x,y,z+.025*scale),(.037*scale,.030*scale,.037*scale),core,segments=20,rings=12)

def build_figure(entry):
 slug,dresshex,sashhex,flowerhex,basehex,theme=entry
 skin=mat('Warm porcelain','E6AF89',.77);blush=mat('Rose cheeks','D8887F');hair=mat('Espresso waves','3B2B2A',.74);hairhi=mat('Handpainted hair glints','5A3C34');ink=mat('Dark details','322626',.68);white=mat('Ivory','FFF5DE');iris=mat('Chestnut','69443A',.55);gold=mat('Warm brass','D1A64A',.64,.18);dress=mat('Dress',dresshex);sash=mat('Silk sash',sashhex);petals=mat('Flower',flowerhex);base=mat('Diorama colour',basehex);leaf=mat('Leaf','6D8B6F');cream=mat('Bone','FAE8CF');pink=mat('Dusty blush','DCA1A0')
 # Small textured plinth and rim. Rounded like a vintage capsule figure.
 cyl('Pedestal', (0,0,.105),.78,.18,base,bevel=.055);cyl('Ivory inlay',(0,0,.205),.735,.045,cream,bevel=.016);cyl('Lower foil ring',(0,0,.034),.74,.025,gold,bevel=.01)
 # Legs and shoes: one slightly stepped forward, white socks with button straps.
 for i,x in enumerate([-.166,.166]):
  y=-.045 if i==0 else .035
  capsule('Leg',(x,y,.33),(x*.93,y,.77),.092,skin)
  capsule('Sock',(x,y,.30),(x,y,.49),.102,white)
  sphere('Mary Jane shoe',(x,y-.065,.285),(.145,.194,.095),ink)
  sphere('Cream instep',(x,y-.075,.354),(.105,.120,.048),white)
  cube('Shoe strap',(x,y-.088,.388),(.185,.042,.027),ink,.013)
  sphere('Tiny buckle',(x+.075,y-.111,.392),(.018,.007,.018),gold,segments=12,rings=8)
 # Full petal skirt, slightly exaggerated toy proportions; ivory collar and tied sash.
 lathe('Pleated bell skirt',[(.69,.51),(.72,.55),(.78,.56),(.90,.48),(1.04,.36),(1.17,.25),(1.22,.23)],dress,.065)
 lathe('Petticoat edge',[(.67,.49),(.69,.52),(.72,.53)],white,.052)
 lathe('Bodice',[(1.16,.23),(1.23,.235),(1.38,.27),(1.48,.25),(1.53,.18)],dress,.016)
 lathe('Waist sash',[(1.15,.255),(1.18,.254),(1.25,.243),(1.29,.242)],sash,.009)
 # back bow visible in 360 degrees
 sphere('Bow left',(-.125,.22,1.25),(.16,.065,.10),sash,(0,.25,-.3));sphere('Bow right',(.125,.22,1.25),(.16,.065,.10),sash,(0,-.25,.3));sphere('Bow knot',(0,.25,1.25),(.065,.055,.065),sash)
 for x in [-.10,.10]:cube('Ribbon tail',(x,.24,1.09),(.11,.036,.25),sash,.022,(0,x*1.6,0))
 capsule('Neck',(0,0,1.50),(0,0,1.64),.12,skin)
 sphere('Peter Pan collar L',(-.109,-.173,1.49),(.122,.065,.060),white,(0,-.28,0));sphere('Peter Pan collar R',(.109,-.173,1.49),(.122,.065,.060),white,(0,.28,0));sphere('Collar clasp',(0,-.237,1.46),(.026,.018,.027),gold,segments=16,rings=8)
 # Soft stylized head, carefully separated hair mass and face on the negative-Y side.
 sphere('Hair back',(0,.12,1.922),(.484,.355,.546),hair)
 sphere('Face',(0,-.047,1.935),(.401,.328,.421),skin)
 sphere('Top crown',(0,.022,2.235),(.427,.317,.226),hair)
 sphere('Swept fringe left',(-.205,-.205,2.217),(.266,.154,.159),hair,(0,.40,-.16))
 sphere('Side swept fringe',(.182,-.19,2.251),(.261,.146,.144),hair,(0,-.27,.11))
 for side in [-1,1]:
  x=side*.37;sphere('Side hair',(x,.022,1.928),(.144,.26,.37),hair,(0,side*.08,0));sphere('Hair wave',(side*.398,.05,1.70),(.168,.244,.202),hair,(0,side*.35,0));sphere('Hair curl',(side*.416,.075,1.55),(.156,.207,.150),hair,(0,-side*.27,0));sphere('Ear',(side*.385,-.04,1.90),(.068,.055,.083),skin)
  tube('Wave ripple',[(side*.39,-.08,2.10),(side*.43,-.09,1.88),(side*.48,-.02,1.71),(side*.435,.035,1.56)],.012,hairhi)
 tube('Fringe painted curved highlight',[(-.35,-.281,2.23),(-.18,-.342,2.30),(.02,-.291,2.35)],.011,hairhi)
 tube('Fringe painted arc',[(.08,-.292,2.34),(.27,-.298,2.29),(.35,-.20,2.22)],.010,hairhi)
 # Face has inset chestnut eyes and little raised glints; not a reproduction of another character.
 for s in [-1,1]:
  x=s*.148;ey=-.349
  sphere('Eye white',(x,ey,1.968),(.083,.033,.092),white,(0,s*.08,0),24,16)
  sphere('Chestnut iris',(x+s*.004,ey-.028,1.966),(.052,.022,.071),iris,segments=24,rings=16)
  sphere('Pupil',(x+s*.006,ey-.043,1.97),(.028,.010,.053),ink,segments=20,rings=14)
  sphere('Eye catchlight',(x-.017,ey-.054,1.998),(.015,.006,.017),white,segments=16,rings=12)
  tube('Upper eye line',[(x-.079,ey-.013,1.981),(x,ey-.032,2.051),(x+.076,ey-.012,1.981)],.011,ink)
  tube('Eyebrow',[(x-.063,-.327,2.086),(x,-.354,2.105),(x+.062,-.327,2.087)],.014,hair)
  sphere('Soft painted cheek',(s*.236,-.319,1.844),(.075,.012,.036),blush, (0,0,s*.18),24,14)
 sphere('Small nose',(0,-.378,1.91),(.046,.036,.039),skin,segments=20,rings=12)
 tube('Little smile',[(-.052,-.358,1.805),(0,-.379,1.792),(.052,-.358,1.805)],.011,mat('Lip','A65F59'))
 flower('Signature hair flower',(-.34,-.282,2.185),petals,gold,.94,True)
 # Arms: right hand gently curves forward to hold a tiny chapter object.
 for s in [-1,1]:
  sphere('Cap sleeve',(s*.269,-.004,1.424),(.133,.126,.13),dress,(0,s*.25,0))
  if s<0:
   a=(-.299,-.005,1.38);b=(-.365,-.068,1.15);c=(-.382,-.15,1.02)
  else:
   a=(.299,-.012,1.38);b=(.43,-.075,1.25);c=(.397,-.235,1.26)
  capsule('Upper arm',a,b,.074,skin);capsule('Forearm',b,c,.069,skin);sphere('Hand',c,(.078,.067,.083),skin);sphere('Thumb',(c[0]-.035*s,c[1]-.04,c[2]+.022),(.037,.04,.044),skin)
 # Decorative miniature themed props on the right or at foot of mannequin.
 if theme=='rabbit':
  x=-.50;y=-.23
  sphere('Rabbit body',(x,y,.38),(.13,.14,.18),white);sphere('Rabbit head',(x,y-.075,.57),(.145,.13,.125),white);sphere('Rabbit ear L',(x-.064,y-.045,.765),(.052,.047,.15),white,(0,-.21,0));sphere('Rabbit ear R',(x+.057,y-.045,.756),(.052,.047,.147),white,(0,.15,0))
  for k in [-1,1]:sphere('Pink inner ear',(x+k*.06,y-.085,.768),(.024,.018,.098),pink,(0,k*.1,0));sphere('Rabbit eye',(x+k*.055,y-.19,.588),(.020,.013,.022),ink);sphere('Rabbit feet',(x+k*.084,y-.08,.257),(.061,.083,.045),white)
  sphere('Rabbit nose',(x,y-.206,.551),(.021,.012,.017),pink);sphere('Rabbit tail',(x,y+.14,.37),(.067,.067,.067),white)
 elif theme=='watch':
  cyl('Pocket watch',(.40,-.295,1.23),.145,.058,gold,(pi/2,0,0),.013);cyl('Watch face',(.40,-.334,1.23),.121,.014,white,(pi/2,0,0),.007)
  for k in range(12):a=k*pi/6;sphere('Hour mark',(.4+sin(a)*.095,-.347,1.23+cos(a)*.095),(.010,.006,.010),ink,segments=12,rings=8)
  tube('Minute hand',[(.40,-.349,1.23),(.40,-.349,1.301)],.008,ink);tube('Hour hand',[(.40,-.351,1.23),(.447,-.351,1.205)],.009,ink);sphere('Crown',(.40,-.30,1.38),(.046,.031,.035),gold)
  tube('Watch loop',[(.36,-.277,1.38),(.40,-.277,1.436),(.44,-.277,1.38)],.012,gold)
 elif theme=='mushroom':
  for x,y,z,r in [(-.49,-.14,.40,.18),(.52,.12,.33,.12)]:
   capsule('Mushroom stem',(x,y,.25),(x,y,z+.11),r*.3,cream);sphere('Mushroom cap',(x,y,z+.14),(r,r,.10),petals)
   for a in range(5):sphere('Gouache cap dot',(x+cos(a*2*pi/5)*r*.57,y+sin(a*2*pi/5)*r*.57,z+.21),(.029,.026,.012),white,segments=16,rings=8)
  sphere('Moss pebble',(-.52,.35,.26),(.14,.12,.05),leaf)
 elif theme=='tea':
  cyl('Teacup saucer',(.40,-.276,1.215),.151,.028,white,bevel=.012);sphere('Teacup',(.40,-.276,1.285),(.108,.105,.086),cream);cyl('Tea surface',(.40,-.276,1.346),.078,.012,mat('Tea','A9764E'),bevel=.008);tube('Cup handle',[(.49,-.276,1.32),(.563,-.276,1.31),(.55,-.276,1.25),(.49,-.276,1.249)],.018,gold)
  flower('Cup floral motif',(.40,-.377,1.285),petals,gold,.25)
 elif theme=='rose':
  for i,(x,y,z) in enumerate([(.42,-.26,1.53),(.52,-.17,1.43),(.36,-.26,1.39)]):
   tube('Rose stem',[(.397,-.235,1.26),(x*.94,y,z-.12),(x,y,z)],.016,leaf);sphere('Rose bud',(x,y,z),(.079,.065,.074),petals);flower('Rose petals',(x,y-.04,z),petals,mat('Rose heart','792F3A'),.63);sphere('Rose leaf',(x+.04,y,z-.10),(.073,.023,.033),leaf,(0,-.55,0))
 elif theme=='book':
  # A book and tiny gold stars distinguish the secret chapter.
  cube('Wonder book',(.406,-.285,1.28),(.26,.075,.29),sash,.017,(0,-.18,0));cube('Gilt page block',(.421,-.286,1.283),(.228,.069,.254),white,.009,(0,-.18,0));cube('Book cover',(.405,-.329,1.28),(.26,.019,.29),sash,.014,(0,-.18,0));flower('Book medallion',(.405,-.345,1.28),petals,gold,.44)
  for x,y,z in [(-.51,.22,.48),(.49,.19,.52),(-.54,-.05,.37)]:
   sphere('Enchanted seed', (x,y,z),(.063,.063,.063),gold);tube('Seed stem',[(x,y,.22),(x,y,z)],.014,leaf)
 # Floral diorama edging, individual hand-painted leaf shapes.
 for i,a in enumerate([-.2,.62,1.7,2.8,3.7,5.1]):
  x=.61*cos(a);y=.61*sin(a)
  sphere('Petal leaf',(x,y,.249),(.085,.048,.022),leaf,(0,0,a),18,12)
  if i%2==0:flower('Tiny plinth blossom',(x,y,.267),petals,gold,.39,False)
 # export only mesh figure incl curve converted via GLTF exporter
 bpy.ops.object.select_all(action='SELECT');bpy.ops.export_scene.gltf(filepath=str(MD/(slug+'.glb')),export_format='GLB',export_apply=True,export_materials='EXPORT',export_yup=True)
 # product-photo look: softly lit matte painted vinyl, transparent background.
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=False
 sc.render.resolution_x=512;sc.render.resolution_y=512;sc.render.resolution_percentage=100;sc.render.film_transparent=True
 sc.world.color=(.24,.24,.24)
 def area(name,loc,energy,size):
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=energy;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((0,0,1.25))-o.location).to_track_quat('-Z','Y').to_euler()
 area('Warm softbox',(3.5,-4.5,5.5),550,4);area('Cream fill',(-3,-2,3),245,3);area('Rim',(1,3,4.5),330,3)
 bpy.ops.object.camera_add(location=(3.0,-8,3.35));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,1.23))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=3.04;sc.camera=cam
 sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.filepath=str(IM/(slug+'.png'));bpy.ops.render.render(write_still=True)
 print('FIGURE_DONE',slug,flush=True)

for entry in COLLECTIBLES:
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 for m in list(bpy.data.materials):
  if m.users==0:bpy.data.materials.remove(m)
 build_figure(entry)
