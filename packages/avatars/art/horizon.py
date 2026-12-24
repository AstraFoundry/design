"""Horizon: miniature scenes assembled from bevelled cutouts."""

from math import cos, pi, sin, tau

import bpy
from studio import MILK, RED, SUN, TEAL, box, disk, finish, line, paint

designs = {
    "summit": ("7dcdff",),
    "sail": ("ffb377",),
    "orchard": ("97e2ff",),
    "dune": ("ffdc99",),
    "lunar": ("323779",),
    "beacon": ("7bd9dd",),
    "fir": ("b7e4d6",),
    "dawn": ("ff9376",),
}


def cut(color, points, depth):
    curve = bpy.data.curves.new("Paper", "CURVE")
    curve.dimensions = "2D"
    curve.fill_mode = "BOTH"
    curve.extrude = 0.044
    curve.bevel_depth = 0.018
    curve.bevel_resolution = 4
    path = curve.splines.new("POLY")
    path.use_cyclic_u = True
    path.points.add(len(points) - 1)
    for pt, (x, y) in zip(path.points, points):
        pt.co = (x, y, 0, 1)
    panel = bpy.data.objects.new("Paper", curve)
    bpy.context.collection.objects.link(panel)
    panel.rotation_euler.x = tau / 4
    panel.location.y = -depth
    finish(panel, paint(color, 0.68))


def hill(color, depth, height):
    pts = [(i / 20, height(i / 20)) for i in range(-50, 51)]
    cut(color, pts + [(2.5, -2.5), (-2.5, -2.5)], depth)


def light(x, y, radius, color=SUN):
    disk(color, (x, y, -1.24), radius, 0.123, 0.032)


def birds(x, y):
    for i in range(2):
        x0, y0, w = x + i * 0.464, y - i * 0.28, 0.227 - i * 0.051
        for sign in (-1, 1):
            line(
                "293452",
                [
                    (x0, y0, -0.872),
                    (x0 + sign * w * 0.428, y0 + w * 0.422, -0.872),
                    (x0 + sign * w, y0 + w * 0.511, -0.872),
                ],
                0.034,
                smooth=True,
            )


def sea(phase=0):
    for j, color in enumerate(("62cddd", "238bb4", "155481")):
        hill(
            color,
            0.12 + 0.204 * j,
            lambda x, j=j: -0.49 - j * 0.412 + 0.163 * cos(2.8 * x + 2 * j + phase),
        )


def draw(name):
    box(paint(designs[name][0], 0.89, glow=0.04), (0, 0, -1.55), (6, 6, 0.102), 0.042)
    if name == "summit":
        light(-0.814, 0.891, 0.52)
        cut(
            "9da7c5",
            [
                (-2.4, -0.62),
                (-1.24, 0.439),
                (-0.754, 0.071),
                (0.113, 0.536),
                (2.3, -0.393),
                (2.3, -2.4),
                (-2.4, -2.4),
            ],
            -1,
        )
        cut(
            "355c93",
            [(-2.3, -1.57), (0.285, 1.162), (2.3, -1.24), (2.3, -2.4), (-2.3, -2.4)],
            -0.71,
        )
        cut("588bc5", [(0.285, 1.162), (0.337, -1.69), (-2.3, -1.57)], -0.55)
        cut(
            MILK,
            [
                (-0.49, 0.337),
                (0.285, 1.162),
                (0.951, 0.369),
                (0.503, 0.511),
                (0.266, 0.229),
                (-0.02, 0.565),
            ],
            -0.394,
        )
        hill("3c9f86", -0.098, lambda x: -0.811 + 0.32 * sin(x * 1.58))
        hill("125364", 0.113, lambda x: -1.277 - 0.381 * sin(x * 1.51))
    elif name == "sail":
        light(0.813, 0.882, 0.582, "ffe073")
        cut(MILK, [(-1.081, -0.21), (-0.153, 1.262), (-0.153, -0.21)], -0.436)
        cut(RED, [(-0.018, 0.923), (0.809, -0.206), (-0.018, -0.206)], -0.41)
        cut(
            "5c3134", [(-1.255, -0.329), (1.042, -0.329), (0.573, -0.922), (-0.838, -0.922)], -0.153
        )
        sea(2.25)
    elif name == "orchard":
        light(-0.848, 0.846, 0.507)
        for i, (x, z, w) in enumerate(
            ((0.492, 1.109, 0.613), (0.993, 0.925, 0.4), (-1.432, 0.571, 0.472))
        ):
            line(MILK, [(x - w / 2, z, -1 + 0.113 * i), (x + w / 2, z, -1 + 0.113 * i)], 0.069)
        hill("94c658", -0.59, lambda x: -0.31 - 0.604 * sin(1.275 * x))
        hill("39a161", -0.312, lambda x: -0.576 + 0.562 * sin(1.373 * x))
        box("683d26", (0.249, -0.105, -0.215), (0.154, 1.282, 0.116), 0.049)
        disk("268259", (0.235, 0.439, -0.122), 0.599, 0.158, 0.049)
        disk("78bf4b", (0.014, 0.535, 0.06), 0.36, 0.177, 0.032)
        for x, z in ((0.416, 0.713), (0.509, 0.246), (-0.046, 0.385)):
            disk(RED, (x, z, 0.214), 0.093, 0.103, 0.032)
        hill("176056", 0.395, lambda x: -1.04 + 0.319 * cos(1.616 * x))
    elif name == "dune":
        light(0.215, 0.511, 0.94, "fa5c26")
        birds(0.681, 1.036)
        for j, color in enumerate(("ffb12e", "fa7529", "bc4023", "7a292b")):
            hill(
                color,
                -0.76 + j * 0.345,
                lambda x, j=j: -0.113 - j * 0.449 + 0.374 * cos(x * 1.784 + 2.1 * j),
            )
        # Saguaro, lit from the left.
        stem = "743332"
        line(stem, [(-0.767, -1.701, 0.07), (-0.767, 0.36, 0.07)], 0.113)
        for x, y in ((-0.394, -0.019), (-1.144, 0.135)):
            line(
                stem,
                [(x, y, 0.069), (x, y - 0.34, 0.069), (-0.767, y - 0.417, 0.069)],
                0.078,
                smooth=True,
            )
    elif name == "lunar":
        # Crescent, cut from a single outline along two intersecting arcs.
        r = 0.744
        start = 0.652

        # Equal radii with the centres one radius apart.
        def arc(x, y, a, b):
            return [
                (x + r * cos(t), y + r * sin(t)) for t in (a + (b - a) * i / 80 for i in range(80))
            ]

        outer = arc(-0.276, 0.66, start + pi / 3, start + 5 * pi / 3)
        inner = arc(
            -0.276 + r * cos(start), 0.66 + r * sin(start), start + 4 * pi / 3, start + 2 * pi / 3
        )
        cut("ffdf76", outer + inner, -1.204)
        for x, z, w in (
            (0.715, 0.936, 0.154),
            (1.283, 0.393, 0.133),
            (-1.32, 0.18, 0.12),
            (0.904, -0.081, 0.085),
        ):
            cut(
                MILK,
                [
                    (
                        x + w * sin(i * tau / 8) * (0.3 if i % 2 else 1),
                        z + w * cos(i * tau / 8) * (0.3 if i % 2 else 1),
                    )
                    for i in range(8)
                ],
                -0.873,
            )
        for j, color in enumerate(("8884dc", "5352b5", "38317e", "231d57")):
            hill(
                color,
                -0.712 + j * 0.241,
                lambda x, j=j: -0.39 - j * 0.39 + 0.218 * cos(x * 2.138 + 1.59 * j),
            )
    elif name == "beacon":
        light(-0.746, 0.706, 0.524, "ffdd5c")
        birds(0.785, 0.962)
        cut(MILK, [(-0.297, -0.641), (-0.07, 0.779), (0.459, 0.779), (0.695, -0.641)], -0.714)
        for j in range(2):
            x, z = 0.066 * j, 0.562 - 0.434 * j
            cut(
                RED,
                [(-0.104 - x, z), (0.495 + x, z), (0.533 + x, z - 0.23), (-0.142 - x, z - 0.23)],
                -0.53,
            )
        box(TEAL, (0.194, 0.817, -0.323), (0.798, 0.135, 0.189), 0.053)
        box("293754", (0.194, 1.062, -0.728), (0.47, 0.463, 0.214), 0.044)
        box(SUN, (0.194, 1.069, -0.534), (0.25, 0.271, 0.123), 0.037)
        cut(RED, [(-0.188, 1.269), (0.19, 1.561), (0.573, 1.269)], -0.311)
        hill("435471", -0.02, lambda x: -0.79 + 0.464 * cos(2.25 * x))
        sea()
    elif name == "fir":
        light(0.492, 0.809, 0.636, "ff8542")
        hill("8eba98", -1, lambda x: -0.248 + 0.446 * cos(2.015 * x + 2))
        hill("468c78", -0.779, lambda x: -0.41 + 0.377 * sin(1.981 * x))
        for x, z, s, d, c in (
            (0.942, 0.393, 0.66, -0.57, "387868"),
            (-0.424, 1.287, 1, -0.39, "135852"),
            (-1.112, 0.322, 0.56, -0.218, "1d7462"),
            (0.41, 0.493, 0.67, -0.02, "1e6451"),
        ):
            box("754726", (x, z - 1.63 * s, d - 0.086), (0.139 * s, 0.71 * s, 0.13), 0.039)
            for i in range(3):
                y, w = z - i * 0.428 * s, (0.428 + 0.141 * i) * s
                cut(c, [(x - w, y - 0.793 * s), (x, y), (x + w, y - 0.793 * s)], d - i * 0.139)
        hill("269776", 0.391, lambda x: -1.13 + 0.558 * cos(x * 1.917 - 0.525))
        hill("144353", 0.606, lambda x: -1.411 - 0.373 * sin(x * 2.07))
    elif name == "dawn":
        light(0, 0.269, 1.169, "ffdb5b")
        birds(-0.031, 0.971)
        for i, (y, w) in enumerate(((0.291, 0.988), (0.117, 0.739), (-0.06, 0.529))):
            line(
                MILK,
                [(-1.526 + w / 2, y, -1 + 0.134 * i), (-1.526 - w / 2, y, -1 + 0.134 * i)],
                0.059,
            )
        for j, color in enumerate(("fa6540", "ec3c46", "9d3758", "592b53")):
            hill(
                color,
                -0.548 + j * 0.238,
                lambda x, j=j: -0.414 - j * 0.39 + 0.207 * cos(x * 2.224 + j * 2),
            )
