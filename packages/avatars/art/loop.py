"""Loop: continuous paths in lacquer, brushed metal and porcelain."""

from math import cos, sin, tau

from studio import MILK, SUN, ball, box, disk, group, line, paint, ring

designs = {
    "clover": ("ffdab4", "ff6333"),
    "twist": ("c1d9ff", "4773ee"),
    "petal": ("ffe8a9", "ffad02"),
    "spring": ("ddd2ff", "8755ec"),
    "chain": ("aff7ed", "03aa88"),
    "prism": ("ffd3e0", "f3346a"),
    "gyro": ("bbe6fa", "188acf"),
    "pearl": ("dce6be", "80ac2a"),
}


def draw(name, color):
    coat = paint(color, 0.245, 0.2)
    porcelain = paint(MILK, 0.26, 0.12)
    steel = paint("e1ded6", 0.24, 0.91)
    if name == "clover":
        pts = []
        for j in range(288):
            t = tau * j / 288
            pts.append(
                (
                    0.458 * (sin(t) + 2 * sin(2 * t)),
                    0.458 * (cos(t) - 2 * cos(2 * t)) - 0.063,
                    0.437 * sin(3 * t),
                )
            )
        line(coat, pts, 0.366, closed=True, parent=group(turn=14, pitch=-11))
    elif name == "twist":
        root = group(turn=-33, yaw=19, pitch=25)
        for i in range(2):
            pts = []
            for j in range(192):
                t = tau * j / 192
                r = 1.1 + 0.292 * cos(3 * t + i * tau / 2)
                pts.append((r * sin(t), r * cos(t), 0.372 * sin(3 * t + i * tau / 2)))
            line(coat if i == 0 else porcelain, pts, 0.295, closed=True, parent=root)
    elif name == "petal":
        root = group(turn=-8, yaw=-21, pitch=-18)
        for i in range(8):
            lobe = group(turn=45 * i, parent=root)
            ball(coat, (0, 0.91, 0), (0.413, 0.795, 0.297), yaw=42, parent=lobe)
        ball(porcelain, (0, 0, 0.122), 0.541, parent=root)
    elif name == "spring":
        root = group(turn=33, pitch=-17)
        for i in range(8):
            tile = group((0, 0.298 * (i - 3.5), 0), yaw=i * 17, parent=root)
            box(porcelain if i == 6 else coat, (0, 0, 0), (2.02, 0.253, 2.02), 0.12, parent=tile)
    elif name == "chain":
        root = group(turn=38, pitch=-20)
        ring(coat, (0, 0.58, 0), 0.727, 0.354, yaw=-41, parent=root)
        ring(steel, (0, -0.58, 0), 0.727, 0.346, yaw=49, parent=root)
    elif name == "prism":
        root = group(turn=-31, pitch=35, yaw=16)
        for i in range(12):
            blade = group(turn=i * 30, parent=root)
            disk(
                coat if i != 4 else porcelain,
                (0, 1, 0),
                0.641,
                0.237,
                0.103,
                pitch=90,
                yaw=53,
                parent=blade,
            )
    elif name == "gyro":
        root = group(turn=31, yaw=-11, pitch=21)
        ring(coat, (0, 0, 0), 1.405, 0.252, yaw=36, parent=root)
        ring(porcelain, (0, 0, 0), 0.934, 0.184, pitch=28, parent=root)
        ball(paint(SUN, 0.22, 0.22), (0, 0, 0), 0.606, parent=root)
    elif name == "pearl":
        root = group(turn=-17, pitch=3)
        for i in range(5):
            for sign in (-1, 1):
                a = tau * (i + (0.5 if sign > 0 else 0)) / 5
                ball(
                    steel if i == 2 and sign == 1 else coat,
                    (1.055 * sin(a), 1.055 * cos(a), sign * 0.49),
                    0.597,
                    parent=root,
                )
        ball(porcelain, (0, 0, 0.362), 0.622, parent=root)
