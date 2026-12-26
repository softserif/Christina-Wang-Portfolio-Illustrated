"""Render six genuine multi-angle preview turntables for non-WebGL browsers."""
import bpy,sys,math
from pathlib import Path
from mathutils import Vector
ROOT=Path(sys.argv[sys.argv.index('--')+1]).resolve()
OUT=ROOT/'assets/fallbacks';OUT.mkdir(exist_ok=True)
for model in sorted((ROOT/'assets/models').glob('*.glb')):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False);bpy.ops.import_scene.gltf(filepath=str(model))
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=12;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=384;sc.render.resolution_percentage=100;sc.world.color=(.23,.23,.23);sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
 target=Vector((0,0,1.23));
 for loc,e,size in [((3.5,-4.5,5.5),550,4),((-3,-2,3),245,3),((1,3,4.5),330,3)]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=e;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO';cam.data.ortho_scale=3.04;sc.camera=cam
 for i in range(8):
  angle=math.radians(19)+i*math.pi/4;cam.location=(math.sin(angle)*8.5,-math.cos(angle)*8.5,3.35);cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();sc.render.filepath=str(OUT/(model.stem+'-turn-'+str(i)+'.png'));bpy.ops.render.render(write_still=True)
 print('TURNTABLE_DONE',model.stem,flush=True)
