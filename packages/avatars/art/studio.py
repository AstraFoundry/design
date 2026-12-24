"""Shared orthographic studio. Coordinates are (right, up, towards camera)."""

from functools import lru_cache
from math import radians, tau

import bpy
from mathutils import Matrix, Vector

INK = "25212a"
MILK = "fff9e9"
SUN = "ffbe05"
RED = "ff5633"
MINT = "57dcaf"
SKY = "479dff"
LILAC = "aea2ff"
PINK = "ff92af"
TEAL = "13616b"
SIDES = (-1, 1)


def rgb(hex_color):
    def linear(i):
        v = int(hex_color[i : i + 2], 16) / 255
        return v / 12.92 if v < 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    return tuple(linear(i) for i in (0, 2, 4)) + (1,)


@lru_cache(None)
def paint(color, rough=0.43, metal=0, glow=0):
    mat = bpy.data.materials.new(color)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF").inputs
    shader["Base Color"].default_value = rgb(color)
    shader["Roughness"].default_value = rough
    shader["Metallic"].default_value = metal
    shader["Specular IOR Level"].default_value = 0.36
    if glow:
        shader["Emission Color"].default_value = rgb(color)
        shader["Emission Strength"].default_value = glow
    return mat


def xyz(p):
    x, z, depth = p
    return x, -depth, z


def place(obj, pos, turn=0, yaw=0, pitch=0, parent=None):
    obj.location = xyz(pos)
    obj.rotation_euler = tuple(map(radians, (pitch, turn, yaw)))
    obj.parent = parent
    return obj


def group(pos=(0, 0, 0), **pose):
    obj = bpy.data.objects.new("Group", None)
    bpy.context.collection.objects.link(obj)
    return place(obj, pos, **pose)


def finish(obj, color):
    obj.data.materials.append(paint(color) if isinstance(color, str) else color)
    if obj.type == "MESH":
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return obj


def ball(color, pos, radius, **pose):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40)
    obj = bpy.context.object
    obj.scale = (
        (radius,) * 3 if isinstance(radius, (float, int)) else (radius[0], radius[2], radius[1])
    )
    return finish(place(obj, pos, **pose), color)


def fillet(obj, edge):
    mod = obj.modifiers.new("Soft edge", "BEVEL")
    mod.width = edge
    mod.segments = 12
    mod.harden_normals = True
    obj.modifiers.new("Normals", "WEIGHTED_NORMAL")
    return obj


def box(color, pos, size, edge, **pose):
    bpy.ops.mesh.primitive_cube_add(size=1)
    obj = bpy.context.object
    w, h, d = size
    obj.data.transform(Matrix.Diagonal((w, d, h, 1)))
    return finish(place(fillet(obj, edge), pos, **pose), color)


def disk(color, pos, radius, depth, edge=0.02, **pose):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=radius, depth=depth)
    pose.setdefault("pitch", 90)
    return finish(place(fillet(bpy.context.object, edge), pos, **pose), color)


def line(color, pts, r, closed=False, parent=None, smooth=False):
    curve = bpy.data.curves.new("Stroke", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = r
    curve.bevel_resolution = 5
    curve.resolution_u = 12
    curve.use_fill_caps = True
    spline = curve.splines.new("BEZIER" if smooth else "POLY")
    nodes = spline.bezier_points if smooth else spline.points
    nodes.add(len(pts) - 1)
    for node, point in zip(nodes, pts):
        if smooth:
            node.co = xyz(point)
            node.handle_left_type = node.handle_right_type = "AUTO"
        else:
            node.co = (*xyz(point), 1)
    spline.use_cyclic_u = closed
    obj = bpy.data.objects.new("Stroke", curve)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    if not closed:
        for point in (pts[0], pts[-1]):
            ball(color, point, r, parent=parent)
    return finish(obj, color)


def ring(color, pos, radius, width, **pose):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=radius, minor_radius=width, major_segments=96, minor_segments=24
    )
    pose.setdefault("pitch", 90)
    return finish(place(bpy.context.object, pos, **pose), color)


def studio(background, resolution, samples, adaptive):
    paint.cache_clear()
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.use_denoising = False
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = adaptive
    scene.cycles.adaptive_threshold = 0.072
    scene.cycles.adaptive_min_samples = 8
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2
    scene.cycles.sample_clamp_indirect = 3
    scene.render.resolution_x = scene.render.resolution_y = resolution
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "WEBP"
    scene.render.image_settings.quality = 94
    scene.render.image_settings.color_mode = "RGB"
    scene.view_settings.view_transform = "Khronos PBR Neutral"
    scene.world = bpy.data.worlds.new("Daylight")
    scene.world.color = (0.40, 0.39, 0.38)
    bpy.ops.object.camera_add(location=(0, -12, 0), rotation=(tau / 4, 0, 0))
    scene.camera = bpy.context.object
    scene.camera.data.type = "ORTHO"
    scene.camera.data.ortho_scale = 4

    def softbox(pos, power, size, tint):
        bpy.ops.object.light_add(type="AREA", location=xyz(pos))
        lamp = bpy.context.object
        lamp.rotation_euler = (-Vector(lamp.location)).to_track_quat("-Z", "Y").to_euler()
        lamp.data.energy = power
        lamp.data.shape = "DISK"
        lamp.data.size = size
        lamp.data.color = rgb(tint)[:3]

    softbox((-3.6, 5, 5.2), 800, 4.4, "fff9f2")
    softbox((4, 1, 4.5), 235, 5, "e7f2ff")
    softbox((2, 3, -1.8), 480, 3.4, "fff4db")
    box(paint(background, 0.92, glow=0.14), (0, 0, -3.1), (24, 24, 0.1), 0.01)
