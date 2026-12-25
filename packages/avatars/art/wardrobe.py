"""Small subdivision cages shared by the offline portrait renderer and Cycles.

Rows run from hem to neck. Each row is a closed loop, starting at the front.
Fabric names after the slash are independent of the dye in the seed palette.
"""

from math import cos, pi, sin, tau


def shell(add, fabric, profile, count=24, fold=None):
    grid = []
    for radius, up, depth, drop in profile:
        row = []
        for j in range(count):
            angle = tau * j / count
            front = cos(angle)
            point = (radius * sin(angle), up - drop * max(0, front) ** 2, depth * front)
            if fold:
                point = fold(*point, angle)
            row.append(tuple(round(c, 4) for c in point))
        grid.append(row)
    add("shell", fabric, grid)


def shoulders(x, y, z, a):
    # Pull the cloth up towards the collar and gather it under each arm.
    side = abs(sin(a))
    t = y + 2
    wave = sin(16 * abs(a if a < pi else a - tau) + 2 * t)
    crease = (0.022 + 0.054 * side**2) * wave * max(0, 0.65 - t)
    return x, y, z - 0.1 + crease * cos(a)


def sweater(add):
    shell(
        add,
        "top/rib",
        [
            (0.47, -1.40, 0.46, 0.02),
            (0.61, -1.32, 0.57, 0.10),
            (0.66, -1.21, 0.62, 0.11),
            (0.61, -1.09, 0.59, 0.10),
            (0.61, -0.91, 0.56, 0.09),
            (0.54, -0.86, 0.45, 0.08),
            (0.36, -0.93, 0.32, 0.09),
            (0.36, -1.18, 0.33, 0.08),
        ],
    )


def neckline(add):
    shell(
        add,
        "milk/rib",
        [
            (0.52, -1.20, 0.42, 0.30),
            (0.735, -1.14, 0.615, 0.354),
            (0.746, -1.03, 0.659, 0.343),
            (0.567, -0.989, 0.58, 0.26),
            (0.414, -0.982, 0.45, 0.218),
            (0.363, -1.025, 0.367, 0.144),
            (0.31, -1.16, 0.32, 0.18),
        ],
    )


def hood(add):
    # Roll the lip inwards. The centre falls into a V below the chin, with
    # a second, wider fold resting on the shoulder behind it.
    def drape(x, y, z, a):
        front = max(0, cos(a))
        return x, y + 0.33 * front**2 * abs(sin(a)) + 0.017 * sin(3 * a), z - 0.13

    shell(
        add,
        "top/fleece",
        [
            (0.65, -1.45, 0.62, 0.13),
            (1.14, -1.44, 0.83, 0.22),
            (1.295, -1.245, 0.88, 0.435),
            (1.265, -1.04, 0.85, 0.55),
            (1.14, -1.01, 0.80, 0.57),
            (1.08, -1.04, 0.77, 0.53),
            (1.09, -0.95, 0.83, 0.58),
            (1.205, -0.814, 0.81, 0.616),
            (1.145, -0.645, 0.745, 0.655),
            (0.913, -0.615, 0.65, 0.70),
            (0.834, -0.84, 0.56, 0.50),
            (0.57, -1.24, 0.42, 0.15),
            (0.29, -1.33, 0.36, 0.10),
        ],
        32,
        drape,
    )
    for i in (-1, 1):
        # Reinforced casing, metal eyelet, braided cotton and a crimped tip.
        add(
            "line",
            "top/welt",
            [
                (i * x, y, z)
                for x, y, z in [
                    (0, -1.50, 0.690),
                    (0.28, -1.384, 0.669),
                    (0.57, -1.194, 0.583),
                    (0.87, -0.989, 0.409),
                    (1.074, -0.867, 0.133),
                    (1.11, -0.814, -0.18),
                ]
            ],
            0.018,
            smooth=True,
        )
        add("ring", "gold", (i * 0.352, -1.331, 0.655), 0.065, 0.016, pitch=86, yaw=i * 11)
        end = -1.829 + i * 0.038
        add(
            "line",
            "milk/cord",
            [
                (i * 0.352, -1.33, 0.632),
                (i * 0.352, -1.35, 0.729),
                (i * 0.338, -1.477, 0.791),
                (i * 0.36, -1.68, 0.815),
                (i * 0.371, end, 0.841),
            ],
            0.041,
            smooth=True,
        )
        add(
            "disk",
            "gold",
            (i * 0.372, end - 0.037, 0.844),
            0.045,
            0.092,
            0.016,
            pitch=-4,
            turn=-i * 4,
        )


def polo(add):
    # The two flaps taper independently over the button placket.
    for i in (-1, 1):
        rows = []
        for cx, cy, cz, dx, dy, dz in [
            (0.365, -1.637, 0.741, 0.007, 0.006, -0.003),
            (0.37, -1.609, 0.742, 0.071, 0.02, -0.014),
            (0.37, -1.40, 0.674, 0.355, 0.115, -0.086),
            (0.37, -1.272, 0.604, 0.416, 0.103, -0.14),
            (0.345, -1.156, 0.488, 0.356, 0.095, -0.201),
            (0.451, -0.998, 0.221, 0.155, 0.048, -0.275),
            (0.436, -0.993, -0.171, 0.16, 0, -0.26),
            (0.255, -1.110, -0.424, 0.264, 0, -0.071),
        ]:
            # Flatten the cross section, retaining softly rounded corners.
            section = [
                (-1, 0),
                (-0.95, 1),
                (0, 1),
                (0.95, 1),
                (1, 0),
                (0.95, -1),
                (0, -1),
                (-0.95, -1),
            ]
            rows.append(
                [
                    (
                        round(i * (cx + u * dx), 4),
                        round(cy + dy * u, 4),
                        round(cz + dz * u + v * 0.054, 4),
                    )
                    for u, v in (section if i == 1 else reversed(section))
                ]
            )
        add("shell", "milk/drill", rows)
    add("ball", "top/welt", (0, -1.764, 0.766), (0.134, 0.547, 0.046), pitch=-11)
    for y, z in [(-1.568, 0.768), (-1.868, 0.834)]:
        add("disk", "milk", (0, y, z), 0.069, 0.04, 0.015, pitch=77)
        for i in (-1, 1):
            add("ball", "top", (i * 0.023, y + 0.005, z + 0.019), 0.011)


def clothes(part):
    add = part("shoulders")
    add("disk", "skin", (0, -1, 0), 0.396, 0.84, 0.118, pitch=0)
    shell(
        add,
        "top/body",
        [
            (1.56, -2.51, 0.948, 0),
            (1.53, -2.08, 0.925, 0),
            (1.44, -1.685, 0.884, 0.041),
            (1.265, -1.351, 0.805, 0.097),
            (0.91, -1.166, 0.685, 0.141),
            (0.52, -1.019, 0.492, 0.17),
            (0.359, -1.008, 0.368, 0.154),
            (0.31, -1.24, 0.276, 0.10),
        ],
        40,
        shoulders,
    )
    for i in (-1, 1):
        # Raglan seams follow the chest into the sleeve.
        path = [
            (i * x, y, z)
            for x, y, z in [
                (0.481, -1.155, 0.235),
                (0.719, -1.252, 0.385),
                (0.934, -1.517, 0.51),
                (1.036, -1.828, 0.531),
                (1.04, -2.11, 0.578),
            ]
        ]
        add("line", "top/welt", path, 0.019, smooth=True)

    sweater(part("knit"))
    neckline(part("crew"))
    hood(part("hoodie"))
    polo(part("polo"))
