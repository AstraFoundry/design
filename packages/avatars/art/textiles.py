"""Avatar clothing for Cycles. All patterns are evaluated in local units."""

import bpy
from studio import finish, place, rgb, xyz


def shell(color, rows, parent):
    mesh = bpy.data.meshes.new("Tailored panel")
    width = len(rows[0])
    quads = []
    for j in range(len(rows) - 1):
        for i in range(width):
            a = j * width + i
            b = j * width + (i + 1) % width
            quads.append((a, b, b + width, a + width))
    mesh.from_pydata([xyz(point) for row in rows for point in row], [], quads)
    mesh.update()
    obj = bpy.data.objects.new("Panel", mesh)
    bpy.context.collection.objects.link(obj)
    mod = obj.modifiers.new("Drape", "SUBSURF")
    mod.levels = mod.render_levels = 2
    return finish(place(obj, (0, 0, 0), parent=parent), color)


def cloth(dye, weave, parent, *, headwear=False):
    mat = bpy.data.materials.new(f"{weave.title()} · {dye}")
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    wire = mat.node_tree.links.new
    shader = nodes.get("Principled BSDF")
    shader.inputs["Roughness"].default_value = 0.86
    shader.inputs["Specular IOR Level"].default_value = 0.19
    shader.inputs["Sheen Weight"].default_value = 0.21
    shader.inputs["Sheen Roughness"].default_value = 0.75

    # Use the parent as a shared coordinate space across panels and seams.
    coord = nodes.new("ShaderNodeTexCoord")
    coord.object = parent
    split = nodes.new("ShaderNodeSeparateXYZ")
    wire(coord.outputs["Object"], split.inputs[0])
    x, y, z = split.outputs

    def math(op, *args):
        node = nodes.new("ShaderNodeMath")
        node.operation = op
        for socket, arg in zip(node.inputs, args):
            if isinstance(arg, (int, float)):
                socket.default_value = arg
            else:
                wire(arg, socket)
        return node.outputs[0]

    def noise(scale):
        node = nodes.new("ShaderNodeTexNoise")
        wire(coord.outputs["Object"], node.inputs["Vector"])
        node.inputs["Scale"].default_value = scale
        node.inputs["Detail"].default_value = 2
        return node.outputs["Fac"]

    def multiply(value, scale):
        return math("MULTIPLY", value, scale)

    def add(a, b):
        return math("ADD", a, b)

    yarn = noise(141)
    row = add(z, multiply(y, 0.29))
    if weave in ("rib", "wool", "knit"):
        if weave == "rib":
            s = multiply(math("ARCTAN2", x, multiply(y, -1)), 68 if headwear else 44)
            t = multiply(add(z, multiply(y, 0.085)), 157)
        else:
            s = multiply(x, 73.5)
            t = multiply(row, 105.6)
        # Leg pairs and the valley between adjacent knitted columns.
        angle = math("ARCCOSINE", math("COSINE", s))
        loop = math("COSINE", add(t, multiply(angle, 1.18)))
        ridge = math("COSINE", s)
        pattern = add(multiply(loop, 0.14), multiply(ridge, -0.22 if weave == "rib" else -0.10))
        pattern = add(pattern, multiply(math("COSINE", multiply(s, 2)), -0.08))
        height = add(yarn, pattern)
        distance = 0.013
    elif weave in ("drill", "polo"):
        warp = math("SINE", multiply(x, 340))
        weft = math("SINE", multiply(row, 340))
        height = add(yarn, multiply(add(warp, weft), 0.057))
        distance = 0.006
    elif weave == "felt":
        # A dense nap over softly mottled wool, without visible knit loops.
        height = add(multiply(noise(93), 0.83), multiply(noise(21), 0.32))
        height = add(height, -0.075)
        distance = 0.009
        shader.inputs["Sheen Weight"].default_value = 0.32
    elif weave == "cord":
        twist = math("SINE", add(multiply(z, 289), multiply(math("ABSOLUTE", x), -95)))
        height = add(yarn, multiply(twist, 0.21))
        distance = 0.008
    else:
        # The two scales of flecks keep the brushed fleece legible from afar.
        if weave in ("hoodie", "fleece"):
            height = add(multiply(noise(67), 1.25), multiply(noise(23), 0.55))
            height = add(height, -0.4)
        else:
            height = add(multiply(yarn, 0.7), multiply(noise(45), 0.30))
        distance = 0.009

    tint = nodes.new("ShaderNodeVectorMath")
    tint.operation = "SCALE"
    tint.inputs[0].default_value = rgb(dye)[:3]
    wire(add(multiply(height, 1.08), 0.43), tint.inputs["Scale"])
    wire(tint.outputs[0], shader.inputs["Base Color"])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Distance"].default_value = distance
    bump.inputs["Strength"].default_value = 0.7
    wire(height, bump.inputs["Height"])
    wire(bump.outputs["Normal"], shader.inputs["Normal"])

    # Lay out the generated nodes so the materials can also be edited by hand.
    levels = {}

    def arrange(node, depth=0):
        if levels.get(node, -1) >= depth:
            return
        levels[node] = depth
        for socket in node.inputs:
            for link in socket.links:
                arrange(link.from_node, depth + 1)

    arrange(nodes.get("Material Output"))
    offsets = {}
    for node, level in levels.items():
        node.location = (460 - level * 230, offsets.get(level, 0))
        offsets[level] = node.location.y - 510
    return mat
