"""Sunday's modelling source for both Cycles and the in-browser renderer."""

import json
from math import cos, pi, sin, sqrt

# Material names and local transforms keep the parts independent of pose and palette.
parts = {}


def part(name):
    parts[name] = []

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


def clothes():
    add = part("shoulders")
    add("ball", "top", (0, -2.04, -0.175), (1.412, 0.998, 0.847))
    add("disk", "skin", (0, -1, 0), 0.396, 0.84, 0.118, pitch=0)
    add = part("knit")
    for j in range(3):
        add("disk", "top", (0, -1.29 + j * 0.122, 0), 0.626 - 0.03 * j, 0.172, 0.082, pitch=0)
    for name in ("crew", "hoodie", "polo"):
        add = part(name)
        add(
            "ball",
            "top" if name == "hoodie" else "milk",
            (0, -1.256, -0.122),
            (0.717, 0.175, 0.644),
        )
        for i in (-1, 1):
            if name == "hoodie":
                add("ball", "top", (i * 0.546, -1.267, -0.268), (0.741, 0.36, 0.91), turn=-i * 17)
                add("line", "milk", [(i * 0.396, -1.336, 0.518), (i * 0.411, -1.8, 0.674)], 0.045)
            if name == "polo":
                add("ball", "milk", (i * 0.32, -1.396, 0.44), (0.36, 0.154, 0.12), turn=-i * 27)
        if name == "polo":
            add("ball", "milk", (0, -1.7, 0.62), 0.065)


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
        add = part(name)
        for i in (-1, 1):
            if name == "round":
                add("ring", "rim", (i * 0.432, -0.071, 1.007), 0.352, 0.041, yaw=i * 13)
            else:
                path = []
                for j in range(65):
                    angle = j * pi / 32
                    x, z = cos(angle), sin(angle)
                    u = 0.345 * (1 if x > 0 else -1) * sqrt(abs(x))
                    v = 0.252 * (1 if z > 0 else -1) * sqrt(abs(z))
                    path.append((i * (0.432 + u), v - 0.072, 1.015 - 0.226 * u))
                add("line", "rim", path, 0.042)
            add("line", "rim", [(i * 0.754, 0, 0.961), (i * 1.059, 0, 0.084)], 0.038)
        add(
            "line",
            "rim",
            [(-0.102, -0.023, 1.083), (0, 0.015, 1.098), (0.102, -0.023, 1.083)],
            0.039,
            smooth=True,
        )


def hair():
    part("base")("ball", "hair", (0, 0.379, -0.243), (1.197, 1.006, 1.118))
    add = part("bob")
    add("ball", "hair", (0, 0.026, -0.538), (1.317, 1.416, 0.786))
    for i in (-1, 1):
        add("ball", "hair", (i * 0.992, 0.04, 0.11), (0.298, 1.02, 0.453), turn=-i * 9)
    for j in range(-2, 3):
        x = 0.341 * j
        add(
            "ball",
            "hair",
            (x, 0.746 - x * 0.09, 0.813 - 0.479 * x * x),
            (0.289, 0.578, 0.291),
            turn=8,
        )
    add = part("curls")
    for j in range(10):
        a = j * pi / 9
        r = (0.34, 0.397, 0.328, 0.382, 0.366)[j % 5]
        add("ball", "hair", (1.037 * cos(a), 0.397 + 0.849 * sin(a), -0.042), r)
    for j in range(5):
        x = (j - 2) * 0.403
        add(
            "ball",
            "hair",
            (x, 0.792 - 0.294 * x * x + sin(j) * 0.084, 0.725 - 0.599 * x * x),
            0.36 + 0.037 * cos(j * 4),
        )
    for name in ("bun", "twins", "braids"):
        add = part(name)
        if name == "bun":
            add("ball", "hair", (-0.402, 1.19, -0.288), 0.564)
        for i in (-1, 1):
            if name == "twins":
                add("ball", "hair", (i * 0.922, 0.975, -0.205), 0.552)
            if name == "braids":
                for j in range(5):
                    add(
                        "ball",
                        "hair",
                        (i * (1.01 + 0.082 * sin(j)), 0.074 - j * 0.30, -0.13),
                        0.319 - j * 0.027,
                    )
                add("ball", "accent", (i * 0.947, -1.05, 0.017), 0.138)
            add("ball", "hair", (i * 0.531, 0.842, 0.544), (0.735, 0.437, 0.519), turn=i * 32)
    add = part("wave")
    for j in range(4):
        x = j * 0.406 - 0.584
        add(
            "ball",
            "hair",
            (x, 0.978 - 0.35 * x * x, 0.571),
            (0.43, 0.648 - 0.052 * j, 0.446),
            turn=38,
        )
    add = part("parted")
    add("ball", "hair", (-0.395, 0.85, 0.618), (0.883, 0.38, 0.402), turn=-32)
    add("ball", "hair", (0.746, 0.698, 0.473), (0.586, 0.334, 0.37), turn=48)
    add = part("beanie")
    add("ball", "accent", (0, 0.824, -0.078), (1.171, 0.896, 1.103))
    add("disk", "band", (0, 0.691, -0.033), 1.228, 0.432, 0.168, pitch=0)
    add("ball", "sun", (0, 1.652, -0.121), 0.184)
    add = part("cap")
    add("ball", "accent", (0, 0.721, -0.035), (1.194, 0.832, 1.158))
    add("ball", "accent", (0, 0.574, 0.827), (1.163, 0.143, 0.807), pitch=6)
    add("ball", "milk", (0, 1.552, -0.036), 0.103)
    add("ball", "milk", (0, 1.021, 1.023), (0.187, 0.188, 0.067), pitch=-19)
    add = part("phones")
    add(
        "line",
        "milk",
        [(1.264 * cos(j * pi / 64), 0.052 + 1.418 * sin(j * pi / 64), 0) for j in range(65)],
        0.142,
    )
    for i in (-1, 1):
        add("ball", "milk", (i * 1.213, -0.045, 0.03), (0.288, 0.493, 0.458))
        add("disk", "accent", (i * 1.392, -0.045, 0.03), 0.341, 0.301, 0.117, yaw=i * 90, pitch=90)


clothes()
face()
spectacles()
hair()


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
        "band": "4575c6",
        "accent": SUN if name == "ren" else top,
    }
    outfit, style, *features = presets[name]
    draw_scene(colors, turn, yaw, ["shoulders", outfit], ["face", "open", *features, "base", style])


def draw_scene(colors, turn, yaw, body_parts, head_parts):
    from studio import ball, disk, group, line, paint, ring

    colors = {
        **colors,
        "gold": paint(colors["gold"], 0.23, 0.75),
        "eye": paint(colors["eye"], 0.24),
        "rim": paint(colors["rim"], 0.23, 0.44),
    }
    head = group((0, 0.016, 0), turn=turn, yaw=yaw, pitch=2)
    body = group(yaw=yaw / 2)
    shapes = {"ball": ball, "line": line, "disk": disk, "ring": ring}
    for key in body_parts + head_parts:
        parent = body if key in body_parts else head
        for shape, material, position, args, pose in parts[key]:
            shapes[shape](colors[material], position, *args, parent=parent, **pose)


if __name__ == "__main__":
    # Flatten the samples of parametric curves only at the browser boundary.
    print(json.dumps(parts, separators=(",", ":")))
