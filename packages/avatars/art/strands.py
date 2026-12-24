"""Swept, rounded hair locks for Sunday. The browser follows the same flow."""

from math import cos, pi, radians, sin, tau

import bpy
from studio import finish, place, rgb, xyz


def satin(color):
    """Break up the sheen in the direction of the combed UVs."""
    mat = bpy.data.materials.new("Hair · " + color)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    wire = mat.node_tree.links.new

    def node(kind, x, y):
        n = nodes.new("ShaderNode" + kind)
        n.location = (x, y)
        return n

    shader = nodes.get("Principled BSDF")
    shader.inputs["Roughness"].default_value = 0.56
    shader.inputs["Specular IOR Level"].default_value = 0.30
    shader.inputs["Anisotropic"].default_value = 0.48
    shader.inputs["Anisotropic Rotation"].default_value = 0.25
    shader.inputs["Sheen Weight"].default_value = 0.083
    tangent = node("Tangent", -300, -520)
    tangent.direction_type = "UV_MAP"
    wire(tangent.outputs[0], shader.inputs["Tangent"])

    uv = node("TexCoord", -1500, -100)
    scale = node("VectorMath", -1300, -100)
    scale.operation = "MULTIPLY"
    scale.inputs[1].default_value = (2.85, 1.85, 1)
    wire(uv.outputs["UV"], scale.inputs[0])
    fibres = node("TexNoise", -1080, -100)
    fibres.inputs["Scale"].default_value = 1
    fibres.inputs["Detail"].default_value = 1.5
    wire(scale.outputs[0], fibres.inputs["Vector"])
    bump = node("Bump", -550, -240)
    bump.inputs["Distance"].default_value = 0.006
    bump.inputs["Strength"].default_value = 0.52
    wire(fibres.outputs["Fac"], bump.inputs["Height"])
    wire(bump.outputs["Normal"], shader.inputs["Normal"])

    tone = node("Attribute", -1080, 270)
    tone.attribute_name = "Strands"
    gain = node("Math", -800, 220)
    gain.operation = "MULTIPLY_ADD"
    wire(fibres.outputs["Fac"], gain.inputs[0])
    gain.inputs[1].default_value = 1.26
    wire(tone.outputs["Fac"], gain.inputs[2])
    tint = node("VectorMath", -510, 280)
    tint.operation = "SCALE"
    tint.inputs[0].default_value = rgb(color)[:3]
    wire(gain.outputs[0], tint.inputs["Scale"])
    wire(tint.outputs[0], shader.inputs["Base Color"])
    return mat


def combed_lock(color, position, radii, flow, **pose):
    """Sweep a cross section from root to tip. Recess each groove into
    the mesh and fade it out at the poles to preserve a soft silhouette.
    """
    axis = radians(flow["axis"])
    ca, sa = cos(axis), sin(axis)
    count = flow["count"]
    width, steps = 12 * count, 48
    verts = []
    tones = []
    coords = []
    for j in range(steps + 1):
        a = pi * (j / steps - 0.5)
        t, r = sin(a), cos(a)
        for i in range(1 if j in (0, steps) else width):
            longitude = tau * (i / width - 0.5)
            phi = longitude + flow["twist"] * t + flow["bend"] * r * r
            u = longitude + flow["offset"]
            wave = count * u + 0.82 * sin(3 * u + 1.5 * t) + 0.39 * sin(5 * u - 2 * t)
            hollow = (0.5 + 0.5 * cos(wave)) ** 5
            depth = 0.62 + 0.27 * sin(5 * u + 3 * t) + 0.11 * sin(11 * u - 3 * t)
            split = wave * 3 + 0.84 * sin(5 * u + 4 * t) + 2.8 * t
            fade = min(1, r * 1.65)
            tone = depth * (0.046 * sin(wave) + 0.032 - 0.205 * hollow) + 0.055 * cos(split)
            tones.append(0.37 + fade * tone * 2.2)
            coords.append((split / tau, t))
            # The hairline intersects the forehead, so keep its surface flush.
            ridge = 1 if flow["scalp"] else 1 + fade * depth * (0.005 - 0.017 * hollow)
            s = r * sin(phi) * ridge
            verts.append(
                xyz(
                    (
                        (ca * t - sa * s) * radii[0],
                        (sa * t + ca * s) * radii[1],
                        r * cos(phi) * ridge * radii[2],
                    )
                )
            )

    faces = []
    for i in range(width):
        p = 1 + i
        q = 1 + (i + 1) % width
        faces.append((0, p, q))
        for j in range(steps - 2):
            faces.append((p, p + width, q + width, q))
            p += width
            q += width
        faces.append((p, len(verts) - 1, q))

    mesh = bpy.data.meshes.new("Combed lock")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    tone = mesh.attributes.new("Strands", "FLOAT", "POINT")
    tone.data.foreach_set("value", tones)
    uv = mesh.uv_layers.new(name="Flow")
    # Unwrap the seam per face. The two polar fans use the longitude
    # of a neighbouring vertex so that the strands taper instead of fanning out.
    period = count * 3
    data = []
    for face in faces:
        ref = coords[face[-1]][0]
        for index in face:
            u, t = coords[index]
            if index in (0, len(verts) - 1):
                u = ref
            data.extend((u + period * round((ref - u) / period), t))
    uv.data.foreach_set("uv", data)
    obj = bpy.data.objects.new("Lock", mesh)
    bpy.context.collection.objects.link(obj)
    return finish(place(obj, position, **pose), color)
