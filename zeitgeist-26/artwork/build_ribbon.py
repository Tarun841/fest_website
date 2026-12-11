"""Create the editable Zeitgeist ribbon with Blender 4.5."""
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector


def ribbon(u, v, time, layer):
    x = (u - 0.5) * 21
    phase = x * 0.548 - time + layer * 0.53
    twist = 0.60 * math.sin(x * 0.55 + time) + 0.46 * math.cos(phase)
    across = v * 2 - 1
    span = (0.67 + 0.38 * math.sin(u * math.pi)) * (1.12 - 0.29 * layer)
    fold = (0.28 * math.cos(across * math.pi) + 0.17 * math.sin(across * 7 + phase)) * span
    offset = across * span
    rise = 0.7 * math.exp(-((x - 2.1) * 0.36) ** 2)
    return (
        x + offset * 0.17 * math.sin(phase),
        -1.30 * math.cos(phase) - offset * math.sin(twist) - fold * math.cos(twist) + 2.30 * layer,
        0.75 * math.sin(phase) + 0.29 * math.sin(phase * 2) + offset * math.cos(twist)
        - fold * math.sin(twist) + 0.42 * layer + rise,
    )


def aim(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


def create_ribbon(name, layer, poses, frame_step):
    length, breadth = 150, 24
    samples = [(i / length, j / breadth) for i in range(length + 1) for j in range(breadth + 1)]
    stride = breadth + 1
    starts = [i * stride + j for i in range(length) for j in range(breadth)]
    faces = [(n, n + stride, n + stride + 1, n + 1) for n in starts]
    mesh = bpy.data.meshes.new("Ribbon surface")
    mesh.from_pydata([ribbon(u, v, 0, layer) for u, v in samples], [], faces)
    mesh.update()
    wave = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(wave)
    for face in mesh.polygons:
        face.use_smooth = True

    material = bpy.data.materials.new(name + " atmosphere")
    material.use_nodes = True
    nodes, links = material.node_tree.nodes, material.node_tree.links
    surface = nodes.get("Principled BSDF")
    surface.inputs["Roughness"].default_value = 0.82
    surface.inputs["Emission Strength"].default_value = 0.4
    cloud = nodes.new("ShaderNodeTexNoise")
    cloud.inputs["Scale"].default_value = 7
    cloud.inputs["Detail"].default_value = 3
    color = nodes.new("ShaderNodeValToRGB")
    color.color_ramp.elements[0].position = 0.20
    color.color_ramp.elements[0].color = (0.03, 0.07, 0.42, 1)
    color.color_ramp.elements[1].position = 0.78
    color.color_ramp.elements[1].color = (0.04, 0.58, 0.90, 1)
    color.color_ramp.elements.new(0.54).color = (0.48, 0.04, 0.40, 1)
    opacity = nodes.new("ShaderNodeMapRange")
    opacity.inputs["From Min"].default_value = 0.24
    opacity.inputs["From Max"].default_value = 0.85
    opacity.inputs["To Max"].default_value = 0.69
    links.new(cloud.outputs["Fac"], color.inputs["Fac"])
    links.new(cloud.outputs["Fac"], opacity.inputs["Value"])
    links.new(color.outputs["Color"], surface.inputs["Base Color"])
    links.new(color.outputs["Color"], surface.inputs["Emission Color"])
    links.new(opacity.outputs["Result"], surface.inputs["Alpha"])
    material.diffuse_color = (0.1, 0.024, 0.38, 1)
    mesh.materials.append(material)

    wave.shape_key_add(name="Basis")
    for index in range(1, poses):
        pose = wave.shape_key_add(name=f"Wave phase {index:02}")
        for vertex, (u, v) in zip(pose.data, samples):
            vertex.co = ribbon(u, v, math.tau * index / poses, layer)
        peak = 1 + index * frame_step
        for frame, weight in ((peak - frame_step, 0), (peak, 1), (peak + frame_step, 0)):
            pose.value = weight
            pose.keyframe_insert(data_path="value", frame=frame)
    for curve in wave.data.shape_keys.animation_data.action.fcurves:
        for point in curve.keyframe_points:
            point.interpolation = "LINEAR"
    return wave


def main():
    output = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    poses, frame_step = 42, 15
    wave = create_ribbon("Front wisp", 0, poses, frame_step)
    create_ribbon("Middle wisp", 0.55, poses, frame_step)
    create_ribbon("Distant wisp", 1, poses, frame_step)
    scene = bpy.context.scene
    scene.world.color = (0.08, 0.045, 0.14)
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.fps = 30
    scene.frame_start, scene.frame_end = 1, poses * frame_step
    scene.render.resolution_x, scene.render.resolution_y = 1600, 900
    for name, location, color, energy in [
        ("Cyan softbox", (-3, -5, 4), (0.24, 0.79, 1), 2700),
        ("Magenta fill", (5, 2, 4), (0.68, 0.15, 1), 2300),
    ]:
        data = bpy.data.lights.new(name, type="AREA")
        data.energy, data.color, data.size = energy, color, 8
        light = bpy.data.objects.new(name, data)
        bpy.context.collection.objects.link(light)
        light.location = location
        aim(light, (0, 0, 0))

    bpy.ops.object.camera_add(location=(0, -13, 2))
    scene.camera = bpy.context.object
    scene.camera.data.lens = 36
    aim(scene.camera, (0, 0, 0))
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = wave
    wave.select_set(True)
    scene.frame_set(1)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(output))


if __name__ == "__main__":
    main()
