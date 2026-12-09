import os
import bpy

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SOURCE_DIR = os.path.join(ROOT, "public", "source-assets")
OUTPUT_DIR = os.path.join(ROOT, "public", "models")
os.makedirs(OUTPUT_DIR, exist_ok=True)

JOBS = [
    ("cctv.blend", "cctv-camera.glb"),
    ("Siren.blend", "siren.glb"),
    ("siren (TOA).blend", "siren-toa.glb"),
]

for source_name, output_name in JOBS:
    source = os.path.join(SOURCE_DIR, source_name)
    output = os.path.join(OUTPUT_DIR, output_name)
    if not os.path.isfile(source):
        raise FileNotFoundError(source)

    bpy.ops.wm.open_mainfile(filepath=source)
    # Export the complete scene to preserve object hierarchy and materials.
    bpy.ops.export_scene.gltf(
        filepath=output,
        export_format="GLB",
        export_apply=True,
        export_animations=True,
        export_lights=True,
        export_cameras=False,
    )
    if not os.path.isfile(output) or os.path.getsize(output) < 1024:
        raise RuntimeError(f"GLB export failed or is unexpectedly small: {output}")
    print(f"Exported {source_name} -> {output} ({os.path.getsize(output)} bytes)")
