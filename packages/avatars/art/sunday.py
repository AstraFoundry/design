"""Sunday's modelling source for both Cycles and the in-browser renderer."""

import json
from math import cos, pi, sin, sqrt

from hats import hats
from portraits import portraits
from wardrobe import clothes

# Material names and local transforms keep the parts independent of pose and palette.
parts = {}


def part(name):
    parts.setdefault(name, [])

    def add(shape, material, position, *args, **pose):
        parts[name].append([shape, material, position, list(args), pose])

    return add


designs = {
    "mina": ("ffe083", "ffbc8e", "252128", "ff5633", 9, -16),
    "otis": ("ffc298", "aa5d36", "322126", "479dff", -6, 18),
    "iris": ("a9e7d9", "eb986c", "e6e4dd", "13616b", 5, -18),
    "ren": ("b9beff", "82412d", "281c25", "ffbe05", -6, 22),
    "lou": ("bbdf87", "ffbf98", "df562a", "fff9e9", -7, 14),
    "sol": ("ace3ff", "d98858", "452e29", "2d518b", 5, -19),
    "jun": ("ffc0bf", "fba673", "2c2423", "ff5633", -6, 20),
    "aya": ("cdbff4", "b96b45", "3d2326", "aea2ff", 8, -16),
}

# Preserve the original portraits alongside the new combinations.
presets = {
    "mina": ("knit", "bob", "studs", "blush", "smile"),
    "otis": ("hoodie", "curls", "brows", "round", "smile"),
    "iris": ("knit", "bun", "brows", "studs", "round", "blush", "smile"),
    "ren": ("crew", "phones", "brows", "smile"),
    "lou": ("crew", "curls", "studs", "freckles", "smile"),
    "sol": ("crew", "beanie", "brows", "moustache"),
    "jun": ("hoodie", "cap", "brows", "blush", "smile"),
    "aya": ("knit", "twins", "brows", "studs", "blush", "smile"),
}


def surface(x, z):
    return 1.01 * sqrt(1 - (x / 1.071) ** 2 - (z / 1.098) ** 2)


def face():
    add = part("face")
    add("ball", "skin", (0, 0, 0), (1.071, 1.098, 1.01))
    add("ball", "skin", (0, -0.225, 0.974), (0.128, 0.125, 0.127))
    for i in (-1, 1):
        add("ball", "skin", (i * 1.027, -0.103, -0.022), (0.244, 0.274, 0.189))
    for name in (
        "open",
        "wink",
        "happy",
        "brows",
        "blush",
        "freckles",
        "studs",
        "drops",
        "moustache",
    ):
        add = part(name)
        for i in (-1, 1):
            x = i * 0.432
            if name == "open" or (name == "wink" and i == 1):
                add("ball", "eye", (x, -0.066, surface(x, -0.066)), (0.081, 0.136, 0.065))
            elif name in ("wink", "happy"):
                add(
                    "line",
                    "eye",
                    [
                        (
                            x + t * 0.109,
                            -0.04 - 0.069 * t * t,
                            surface(x + t * 0.109, -0.07) + 0.018,
                        )
                        for t in (-1, 0, 1)
                    ],
                    0.036,
                    smooth=True,
                )
            elif name == "brows":
                add(
                    "line",
                    "brow",
                    [
                        (x + i * t * 0.13, 0.209 - 0.034 * t * t, surface(x + i * t * 0.13, 0.2))
                        for t in (-1, 0, 1)
                    ],
                    0.042,
                    smooth=True,
                )
            elif name == "blush":
                add(
                    "ball",
                    "rose",
                    (i * 0.657, -0.298, 0.751),
                    (0.14, 0.08, 0.038),
                    yaw=i * 36,
                    pitch=14,
                )
            elif name == "freckles":
                for u, z in ((0.525, -0.27), (0.699, -0.277), (0.609, -0.377)):
                    add("ball", "freckle", (i * u, z, surface(u, z)), 0.04)
            elif name in ("studs", "drops"):
                add("ball", "gold", (i * 1.114, -0.304, 0.124), 0.102)
                if name == "drops":
                    add("ball", "milk", (i * 1.116, -0.478, 0.128), 0.114)
            elif name == "moustache":
                add("ball", "hair", (i * 0.163, -0.407, 0.91), (0.24, 0.104, 0.109), turn=i * 18)
    part("smile")(
        "line",
        "lip",
        [
            (x, z, surface(x, z) + 0.006)
            for x, z in ((-0.187, -0.462), (0, -0.535), (0.187, -0.462))
        ],
        0.032,
        smooth=True,
    )
    part("grin")("ball", "lip", (0, -0.477, 0.906), (0.153, 0.105, 0.056), pitch=24)
    part("quiet")("line", "lip", [(-0.09, -0.485, 0.91), (0.09, -0.485, 0.91)], 0.026)


def spectacles():
    for name in ("round", "square"):
        frame(name, 1)
        frame(name, 0.51)


def frame(name, thickness):
    add = part(name if thickness == 1 else "fine-" + name)
    fine_round = thickness < 1 and name == "round"
    bridge = 0.126 if fine_round else 0.102
    temple = 0.724 if fine_round else 0.754
    for i in (-1, 1):
        if name == "round":
            add(
                "ring",
                "rim",
                (i * 0.432, -0.071, 1.007),
                0.315 if fine_round else 0.352,
                0.041 * thickness,
                yaw=i * 13,
            )
        else:
            path = []
            for j in range(65):
                angle = j * pi / 32
                x, z = cos(angle), sin(angle)
                u = 0.345 * (1 if x > 0 else -1) * sqrt(abs(x))
                v = 0.252 * (1 if z > 0 else -1) * sqrt(abs(z))
                path.append((i * (0.432 + u), v - 0.072, 1.015 - 0.226 * u))
            add("line", "rim", path, 0.042 * thickness)
        add(
            "line",
            "rim",
            [(i * temple, 0, 0.936 if fine_round else 0.961), (i * 1.059, 0, 0.084)],
            0.038 * thickness,
        )
    add(
        "line",
        "rim",
        [(-bridge, -0.023, 1.083), (0, 0.015, 1.098), (bridge, -0.023, 1.083)],
        0.039 * thickness,
        smooth=True,
    )


def lock(
    add,
    position,
    radius,
    *,
    axis=90,
    bend=0,
    twist=0,
    offset=0,
    turn=0,
    scalp=False,
    streaks=(),
    cut=None,
    curl=0,
    lining=False,
):
    # The flow is specified in each lock's own frame. A round curl can turn
    # through a much larger angle than the fringe without moving its outline.
    radii = (radius,) * 3 if isinstance(radius, (int, float)) else radius
    width = min(radii[0], radii[1])
    flow = {
        "axis": axis,
        "scalp": scalp,
        "bend": bend,
        "twist": twist,
        "offset": offset,
        "count": round(6 + 14 * width),
    }
    # Each streak follows a longitude on this lock. Widths are in radians.
    if streaks:
        flow["streaks"] = streaks
    if cut is not None:
        flow["cut"] = cut
    if curl:
        # Signed lateral travel of the tip, in the lock's local coordinates.
        if axis != 90 or cut is not None:
            raise ValueError("Only uncut vertical locks support curved tips")
        flow["curl"] = curl
    add("lock", "lining" if lining else "hair", position, radii, flow, turn=turn)


def hair():
    lock(
        part("base"),
        (0, 0.379, -0.243),
        (1.197, 1.006, 1.118),
        axis=62,
        bend=0.27,
        twist=0.45,
        scalp=True,
        streaks=((-1.29, 0.116), (-0.65, 0.12), (1.09, 0.125)),
    )
    add = part("bob")
    lock(add, (0, 0.026, -0.538), (1.317, 1.416, 0.786), bend=0.19)
    for i in (-1, 1):
        lock(
            add,
            (i * 0.992, 0.04, 0.11),
            (0.298, 1.02, 0.453),
            turn=-i * 9,
            bend=-i * 0.38,
            twist=i * 0.31,
            offset=i * 0.7,
            streaks=((i * 0.46, 0.223),),
        )
    parts["tucked-bob"] = parts["bob"].copy()
    for j in range(-2, 3):
        x = 0.341 * j
        lock(
            add,
            (x, 0.746 - x * 0.09, 0.813 - 0.479 * x * x),
            (0.289, 0.578, 0.291),
            turn=8,
            bend=-0.18 * j,
            twist=0.24 + 0.09 * j,
            offset=j * 0.76,
            streaks=((-0.27, 0.24),) if j == -1 else (),
        )
    # A side-parted chin-length cut with a straight lower edge and a
    # shorter face-framing layer, distinct from the full fringe of "bob".
    add = part("bobCut")
    lock(add, (0, 0.116, -0.425), (1.383, 1.386, 0.881), bend=0.14, cut=-0.76)
    for i in (-1, 1):
        # Only the backing layer is blunt. Stagger the ends above it and
        # sweep the shorter temple pieces inwards, clear of the spectacles.
        lock(
            add,
            (i * 1.08, -0.27, -0.016),
            (0.276, 0.931, 0.561),
            turn=i * 6,
            bend=-0.18 * i,
            twist=0.04 * i,
            offset=i * 0.92,
            cut=-0.645,
        )
        lock(
            add,
            (i * 1.163, -0.116, 0.292),
            (0.185, 0.807, 0.327),
            turn=-i * 4,
            bend=0.11 * i,
            twist=0.13 * i,
            offset=-i * 0.47,
            curl=-i * 0.148,
        )
        lock(
            add,
            (i * 1.078, -0.119, 0.503),
            (0.174, 0.816, 0.216),
            turn=-i * 4,
            bend=-i * 0.23,
            twist=i * 0.19,
            offset=i * 0.4,
            curl=-i * 0.197,
            streaks=((-0.19 if i == 1 else 0.27, 0.243),),
        )
        lock(
            add,
            (i * 0.948, -0.091, 0.56),
            (0.11, 0.748, 0.169),
            turn=-i * 6,
            bend=i * 0.08,
            twist=i * 0.29,
            offset=-i * 0.37,
            curl=-i * 0.22,
        )
    parts["bobSides"] = parts["bobCut"].copy()
    parts["tucked-bobCut"] = parts["bobCut"].copy()
    lock(
        add,
        (-0.46, 0.878, 0.56),
        (0.96, 0.402, 0.431),
        turn=-35,
        axis=0,
        bend=0.36,
        twist=0.26,
        offset=1.3,
        streaks=((-0.21, 0.192),),
    )
    lock(
        add,
        (0.753, 0.765, 0.442),
        (0.718, 0.381, 0.45),
        turn=51,
        axis=0,
        bend=0.25,
        twist=-0.37,
        offset=0.5,
    )
    add = part("curls")
    for j in range(10):
        a = j * pi / 9
        r = (0.34, 0.397, 0.328, 0.382, 0.366)[j % 5]
        lock(
            add,
            (1.037 * cos(a), 0.397 + 0.849 * sin(a), -0.042),
            r,
            axis=j * 20 + 45,
            bend=0.55,
            twist=1.43 + 0.29 * sin(j),
            offset=j * 1.31,
            streaks=((-0.49, 0.21),) if j in (1, 5, 8) else (),
        )
    for j in range(5):
        x = (j - 2) * 0.403
        lock(
            add,
            (x, 0.792 - 0.294 * x * x + sin(j) * 0.084, 0.725 - 0.599 * x * x),
            0.36 + 0.037 * cos(j * 4),
            axis=43 + 29 * sin(j),
            bend=0.41,
            twist=1.22 + 0.31 * cos(j),
            offset=1.79 * j,
            streaks=((-0.44, 0.215),) if j in (1, 4) else (),
        )
    for name in ("bun", "twins", "braids"):
        add = part(name)
        if name == "bun":
            lock(
                add,
                (-0.402, 1.19, -0.288),
                0.564,
                axis=27,
                bend=-0.32,
                twist=1.32,
                streaks=((0.42, 0.19),),
            )
        for i in (-1, 1):
            if name == "twins":
                lock(
                    add,
                    (i * 1.037, 1.038, -0.024),
                    (0.457, 0.421, 0.417),
                    axis=i * 34,
                    bend=i * 0.01,
                    twist=i * 0.83,
                    offset=0.46 * i,
                    streaks=((-0.21 * i, 0.193),),
                )
                lock(
                    add,
                    (i * 0.922, 0.975, -0.205),
                    0.552,
                    axis=i * 42,
                    bend=0.34 * i,
                    twist=i * 1.1,
                    offset=1.4 * i,
                )
            if name == "braids":
                braid(add, i)
            lock(
                add,
                (i * 0.826, 0.608, 0.389),
                (0.546, 0.244, 0.348),
                turn=i * 57,
                axis=0,
                bend=0.36,
                twist=-i * 0.17,
                offset=i * 0.59,
            )
            lock(
                add,
                (i * 0.531, 0.842, 0.544),
                (0.735, 0.437, 0.519),
                turn=i * 32,
                axis=0,
                bend=0.29,
                twist=-0.37 * i,
                offset=0.73 * i,
                streaks=((-0.22, 0.195),) if i == -1 else ((-0.68, 0.122),),
            )
    add = part("wave")
    for j in range(4):
        x = j * 0.406 - 0.584
        lock(
            add,
            (x, 0.978 - 0.35 * x * x, 0.571),
            (0.43, 0.648 - 0.052 * j, 0.446),
            turn=38,
            bend=0.38,
            twist=-0.29,
            offset=1.26 * j,
            streaks=((-0.34, 0.228),) if j in (1, 3) else (),
        )
    add = part("parted")
    lock(add, (-0.832, 0.598, 0.369), (0.575, 0.282, 0.368), turn=-57, axis=0, bend=0.31, twist=0.2)
    lock(
        add,
        (0.921, 0.562, 0.341),
        (0.534, 0.278, 0.355),
        turn=65,
        axis=0,
        bend=0.39,
        twist=-0.26,
        offset=1.25,
    )
    lock(
        add,
        (-0.395, 0.85, 0.618),
        (0.883, 0.38, 0.402),
        turn=-32,
        axis=0,
        bend=0.38,
        twist=0.26,
        streaks=((-0.33, 0.225),),
    )
    lock(
        add,
        (0.746, 0.698, 0.473),
        (0.586, 0.334, 0.37),
        turn=48,
        axis=0,
        bend=0.26,
        twist=-0.44,
        offset=1.53,
        streaks=((-0.49, 0.14),),
    )
    add = part("phones")
    add(
        "line",
        "milk",
        [(1.264 * cos(j * pi / 64), 0.052 + 1.418 * sin(j * pi / 64), 0) for j in range(65)],
        0.142,
    )
    cups(add)
    cups(part("tucked-phones"))


def cups(add):
    for i in (-1, 1):
        add("ball", "milk", (i * 1.213, -0.045, 0.03), (0.288, 0.493, 0.458))
        add("disk", "accent", (i * 1.392, -0.045, 0.03), 0.341, 0.301, 0.117, yaw=i * 90, pitch=90)


def braid(add, i):
    for j in range(5):
        lock(
            add,
            (i * (1.01 + 0.082 * sin(j)), 0.074 - j * 0.30, -0.13),
            0.319 - j * 0.027,
            axis=i * (-1) ** j * 44,
            bend=0.29 * i,
            twist=-0.44 * i,
            offset=j * 0.9,
            streaks=((-i * 0.15, 0.243),),
        )
    add("ball", "accent", (i * 0.947, -1.05, 0.017), 0.138)


def tucked_hair():
    """Fit the fringe below the hat binding and move tall buns to the nape."""
    for name in ("bob", "bobCut", "curls", "wave", "braids", "parted", "bun", "twins"):
        add = part("tucked-" + name)
        if name == "bob":
            for j in range(-2, 3):
                x = 0.332 * j
                lock(
                    add,
                    (x, 0.507 - x * 0.067, 0.789 - 0.49 * x * x),
                    (0.273, 0.328, 0.264),
                    turn=8,
                    bend=-0.16 * j,
                    twist=0.205,
                    offset=j * 0.79,
                    streaks=((-0.23, 0.24),) if j == -1 else (),
                )
        elif name == "curls":
            for j in range(-3, 4):
                x = j * 0.327
                lock(
                    add,
                    (x, 0.534 - 0.205 * x * x + 0.027 * sin(j * 7), 0.751 - 0.547 * x * x),
                    0.261 + 0.021 * cos(j * 4),
                    axis=43 + 29 * sin(j),
                    bend=0.39,
                    twist=1.24,
                    offset=1.79 * j,
                    streaks=((-0.32, 0.245),) if j in (-2, 1) else (),
                )
        elif name == "wave":
            for j in range(4):
                x = j * 0.411 - 0.60
                lock(
                    add,
                    (x, 0.624 - 0.171 * x * x, 0.693 - 0.278 * x * x),
                    (0.288, 0.417 - 0.019 * j, 0.273),
                    turn=49,
                    bend=0.38,
                    twist=-0.29,
                    offset=1.26 * j,
                    streaks=((-0.34, 0.21),) if j in (1, 3) else (),
                )
        else:
            for i in (-1, 1):
                if name == "braids":
                    braid(add, i)
                if name == "twins" or (name == "bun" and i == -1):
                    lock(
                        add,
                        (i * 1.038, -0.423, -0.34),
                        0.466 if name == "twins" else 0.56,
                        axis=i * 34,
                        bend=-i * 0.18,
                        twist=i * 1.3,
                        offset=0.42 * i,
                        streaks=((-0.21 * i, 0.198),),
                    )
                side = name in ("bobCut", "parted")
                lock(
                    add,
                    (i * 0.534 + (0.135 if side else 0), 0.564, 0.615),
                    (0.668 - i * 0.13 if side else 0.632, 0.214, 0.348),
                    axis=0,
                    turn=i * 23,
                    bend=0.28,
                    twist=-0.235 * i,
                    offset=i * 0.715,
                    streaks=((-0.298, 0.205),) if i == -1 else (),
                )


clothes(part)
face()
spectacles()
hair()
tucked_hair()
hats(part)
portraits(part, parts, lock)


def draw(name, skin, hair_color, top, turn, yaw):
    from studio import INK, MILK, SUN

    colors = {
        "skin": skin,
        "hair": hair_color,
        "top": top,
        "milk": MILK,
        "sun": SUN,
        "lip": "351a20" if name in ("otis", "ren", "aya") else "622d28",
        "gold": "ffc148",
        "eye": "241a1d",
        "rim": INK if name == "otis" else "9c5125",
        "rose": "d6604b" if name == "aya" else "f78274",
        "freckle": "c06736",
        "brow": "8b7768" if name == "iris" else hair_color,
        "hat": top,
        "band": "4575c6",
        "accent": SUN if name == "ren" else top,
    }
    outfit, style, *features = presets[name]
    draw_scene(colors, turn, yaw, ["shoulders", outfit], ["face", "open", *features, "base", style])


def draw_scene(colors, turn, yaw, body_parts, head_parts, *, metal=False, show_scalp=False):
    from strands import combed_lock, satin
    from studio import ball, disk, group, line, paint, ring
    from textiles import cloth, shell

    hair_mat = satin(colors["hair"], colors.get("highlights")) if head_parts else None
    colors = {
        **colors,
        "gold": paint(colors["gold"], 0.23, 0.75),
        "eye": paint(colors["eye"], 0.24),
        "hair": paint(colors["hair"], 0.51),
        "skin": paint(colors["skin"], 0.61),
        "rim": paint(colors["rim"], 0.2, 0.76) if metal else paint(colors["rim"], 0.23, 0.44),
    }
    if "iris" in colors:
        colors["iris"] = paint(colors["iris"], 0.24)
    head = group((0, 0.016, 0), turn=turn, yaw=yaw, pitch=2) if head_parts else None
    body = group(yaw=yaw / 2)
    if head:
        head.name = "Head"
    body.name = "Outfit"
    shapes = {
        "lock": combed_lock,
        "ball": ball,
        "line": line,
        "disk": disk,
        "ring": ring,
        "shell": shell,
    }
    fabrics = {}
    lining = None
    for key in body_parts + head_parts:
        parent = body if key in body_parts else head
        for shape, material, position, args, pose in parts[key]:
            dye, _, weave = material.partition("/")
            if weave == "body":
                weave = body_parts[1]
            if dye == "lining":
                if lining is None:
                    lining = satin(colors["lining"])
                color = lining
            else:
                color = hair_mat if shape == "lock" else colors[dye]
            if weave:
                fabric = (parent, color, weave)
                if fabric not in fabrics:
                    fabrics[fabric] = cloth(color, weave, parent, headwear=parent == head)
                color = fabrics[fabric]
            if shape == "lock":
                pose = {**pose, "show_scalp": show_scalp}
            obj = shapes[shape](color, position, *args, parent=parent, **pose)
            obj.name = f"{key} · {weave or dye}"
    return head, body


if __name__ == "__main__":
    # Flatten the samples of parametric curves only at the browser boundary.
    print(json.dumps(parts, separators=(",", ":")))
