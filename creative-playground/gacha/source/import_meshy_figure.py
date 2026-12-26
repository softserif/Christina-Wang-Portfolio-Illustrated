"""Prepare a selected Meshy GLB for the browser and render its eight fallback views.
Usage: blender -b -t 4 --python source/import_meshy_figure.py -- input.glb assets/models/id.glb assets/fallbacks
The original file is not modified.
"""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector
src, dest, out = map(lambda p: Path(p).resolve(), sys.argv[sys.argv.index('--')+1:])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(src))
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
if not meshes: raise RuntimeError("No mesh geometry")
for ob in meshes:
    bpy.context.view_layer.objects.active=ob
    ob.select_set(True)
    count=len(ob.data.polygons)
    if count>60000:
        dec=ob.modifiers.new('Web mesh simplification','DECIMATE')
        dec.ratio=60000/count
        bpy.ops.object.modifier_apply(modifier=dec.name)
    print('MESH',ob.name,len(ob.data.polygons),flush=True)
    ob.select_set(False)
for im in bpy.data.images:
    if im.source not in {'FILE','GENERATED'} or not im.has_data: continue
    w,h=im.size
    maxsize=2048 if im.colorspace_settings.name=='sRGB' else 1024
    if max(w,h)>maxsize:
        im.scale(round(w*maxsize/max(w,h)),round(h*maxsize/max(w,h)))
        im.pack()
# Normalize with Blender Z up, based on exact transformed bounds.
bpy.context.view_layer.update()
points=[ob.matrix_world @ Vector(c) for ob in meshes for c in ob.bound_box]
lo=Vector(tuple(min(p[i] for p in points) for i in range(3)))
hi=Vector(tuple(max(p[i] for p in points) for i in range(3)))
center=(lo+hi)/2
scale=2.5/max(hi-lo)
roots=[o for o in bpy.context.scene.objects if o.parent is None]
for ob in roots:
    ob.location=(ob.location-Vector((center.x,center.y,lo.z)))*scale
    ob.scale*=scale
bpy.context.view_layer.update()
dest.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',export_apply=True,export_image_format='AUTO')
print("OPTIMIZED",dest, dest.stat().st_size,flush=True)
# Render coherent views from exactly the published geometry and materials.
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=448;sc.render.resolution_percentage=100;sc.world=bpy.data.worlds.new('Studio');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[0].default_value=(.6,.6,.6,1);sc.world.node_tree.nodes['Background'].inputs[1].default_value=.55;sc.view_settings.view_transform='AgX';sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
target=Vector((0,0,(hi.z-lo.z)*scale/2))
for loc,e,size in [((3.5,-4.5,5.5),550,4),((-3,-2,3),245,3),((1,3,4.5),330,3)]:
    bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=e;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(target-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO';cam.data.ortho_scale=3.2;sc.camera=cam
out.mkdir(parents=True,exist_ok=True)
for i in range(8):
    angle=math.radians(14)+i*math.pi/4;cam.location=(math.sin(angle)*8.5,-math.cos(angle)*8.5,target.z+2.1);cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();sc.render.filepath=str(out/(dest.stem+'-turn-'+str(i)+'.png'));bpy.ops.render.render(write_still=True)
    print('RENDER_DONE',i,flush=True)
