"""Sunday: a portrait series. The collar and the head move independently."""

from math import cos, pi, sin, sqrt

from studio import (
    INK,
    LILAC,
    MILK,
    RED,
    SIDES,
    SKY,
    SUN,
    TEAL,
    ball,
    disk,
    group,
    line,
    paint,
    ring,
)

designs = {
    "mina": ("ffe083", "ffbc8e", "252128", RED, 9, -16),
    "otis": ("ffc298", "aa5d36", "322126", SKY, -6, 18),
    "iris": ("a9e7d9", "eb986c", "e6e4dd", TEAL, 5, -18),
    "ren": ("b9beff", "82412d", "281c25", SUN, -6, 22),
    "lou": ("bbdf87", "ffbf98", "df562a", MILK, -7, 14),
    "sol": ("ace3ff", "d98858", "452e29", "2d518b", 5, -19),
    "jun": ("ffc0bf", "fba673", "2c2423", RED, -6, 20),
    "aya": ("cdbff4", "b96b45", "3d2326", LILAC, 8, -16),
}


def draw(name, skin, hair, top, turn, yaw):
    bronze = paint("ffc148", 0.23, 0.75)
    brown = "622d28" if name not in ("otis", "ren", "aya") else "351a20"
    eye = paint("241a1d", 0.24)
    rim = paint(INK if name == "otis" else "9c5125", 0.23, 0.44)
    glasses = name in ("iris", "otis")
    knit = name in ("mina", "iris", "aya")
    hoodie = name in ("jun", "otis")
    head = group((0, 0.016, 0), turn=turn, yaw=yaw, pitch=2)
    body = group(yaw=yaw / 2)
    ball(top, (0, -2.04, -0.175), (1.412, 0.998, 0.847), parent=body)
    disk(skin, (0, -1, 0), 0.396, 0.84, 0.118, pitch=0, parent=body)
    if knit:
        for j in range(3):
            disk(
                top, (0, -1.29 + j * 0.122, 0), 0.626 - 0.03 * j, 0.172, 0.082, pitch=0, parent=body
            )
    else:
        ball(top if hoodie else MILK, (0, -1.256, -0.122), (0.717, 0.175, 0.644), parent=body)
    if hoodie:
        for i in SIDES:
            ball(top, (i * 0.546, -1.267, -0.268), (0.741, 0.36, 0.91), turn=-i * 17, parent=body)
            line(MILK, [(i * 0.396, -1.336, 0.518), (i * 0.411, -1.8, 0.674)], 0.045, parent=body)
    ball(skin, (0, 0, 0), (1.071, 1.098, 1.01), parent=head)

    def surface(x, z):
        return 1.01 * sqrt(1 - (x / 1.071) ** 2 - (z / 1.098) ** 2)

    for i in SIDES:
        x = i * 0.432
        ball(skin, (i * 1.027, -0.103, -0.022), (0.244, 0.274, 0.189), parent=head)
        if knit or name == "lou":
            ball(bronze, (i * 1.114, -0.304, 0.124), 0.102, parent=head)
        ball(eye, (x, -0.066, surface(x, -0.066)), (0.081, 0.136, 0.065), parent=head)
        if name not in ("mina", "lou"):
            line(
                hair if name != "iris" else "8b7768",
                [
                    (x + i * t * 0.13, 0.209 - 0.034 * t * t, surface(x + i * t * 0.13, 0.2))
                    for t in (-1, 0, 1)
                ],
                0.042,
                smooth=True,
                parent=head,
            )
        if glasses:
            ring(rim, (x, -0.071, 1.007), 0.352, 0.041, yaw=i * 13, parent=head)
            line(rim, [(i * 0.754, 0, 0.961), (i * 1.059, 0, 0.084)], 0.038, parent=head)
        if name in ("mina", "jun", "iris", "aya"):
            ball(
                "f78274" if name != "aya" else "d6604b",
                (i * 0.657, -0.298, 0.751),
                (0.14, 0.08, 0.038),
                yaw=i * 36,
                pitch=14,
                parent=head,
            )
        if name == "lou":
            for u, z in ((0.525, -0.27), (0.699, -0.277), (0.609, -0.377)):
                ball("c06736", (i * u, z, surface(u, z)), 0.04, parent=head)
    if glasses:
        line(
            rim,
            [(-0.102, -0.023, 1.083), (0, 0.015, 1.098), (0.102, -0.023, 1.083)],
            0.039,
            smooth=True,
            parent=head,
        )
    ball(skin, (0, -0.225, 0.974), (0.128, 0.125, 0.127), parent=head)
    if name == "sol":
        for i in SIDES:
            ball(hair, (i * 0.163, -0.407, 0.91), (0.24, 0.104, 0.109), turn=i * 18, parent=head)
    else:
        line(
            brown,
            [
                (x, z, surface(x, z) + 0.006)
                for x, z in ((-0.187, -0.462), (0, -0.535), (0.187, -0.462))
            ],
            0.032,
            smooth=True,
            parent=head,
        )

    ball(hair, (0, 0.379, -0.243), (1.197, 1.006, 1.118), parent=head)
    if name == "mina":
        ball(hair, (0, 0.026, -0.538), (1.317, 1.416, 0.786), parent=head)
        for i in SIDES:
            ball(hair, (i * 0.992, 0.04, 0.11), (0.298, 1.02, 0.453), turn=-i * 9, parent=head)
        for j in range(-2, 3):
            x = 0.341 * j
            ball(
                hair,
                (x, 0.746 - x * 0.09, 0.813 - 0.479 * x * x),
                (0.289, 0.578, 0.291),
                turn=8,
                parent=head,
            )
    elif name in ("otis", "lou"):
        for j in range(10):
            a = j * pi / 9
            r = (0.34, 0.397, 0.328, 0.382, 0.366)[j % 5]
            ball(hair, (1.037 * cos(a), 0.397 + 0.849 * sin(a), -0.042), r, parent=head)
        for j in range(5):
            x = (j - 2) * 0.403
            ball(
                hair,
                (x, 0.792 - 0.294 * x * x + sin(j) * 0.084, 0.725 - 0.599 * x * x),
                0.36 + 0.037 * cos(j * 4),
                parent=head,
            )
    elif name in ("iris", "aya"):
        if name == "iris":
            ball(hair, (-0.402, 1.19, -0.288), 0.564, parent=head)
        else:
            for i in SIDES:
                ball(hair, (i * 0.922, 0.975, -0.205), 0.552, parent=head)
        for i in SIDES:
            ball(hair, (i * 0.531, 0.842, 0.544), (0.735, 0.437, 0.519), turn=i * 32, parent=head)
    elif name == "sol":
        ball(top, (0, 0.824, -0.078), (1.171, 0.896, 1.103), parent=head)
        disk("4575c6", (0, 0.691, -0.033), 1.228, 0.432, 0.168, pitch=0, parent=head)
        ball(SUN, (0, 1.652, -0.121), 0.184, parent=head)
    elif name == "jun":
        ball(top, (0, 0.721, -0.035), (1.194, 0.832, 1.158), parent=head)
        ball(top, (0, 0.574, 0.827), (1.163, 0.143, 0.807), pitch=6, parent=head)
        ball(MILK, (0, 1.552, -0.036), 0.103, parent=head)
        ball(MILK, (0, 1.021, 1.023), (0.187, 0.188, 0.067), pitch=-19, parent=head)
    elif name == "ren":
        line(
            MILK,
            [(1.264 * cos(j * pi / 64), 0.052 + 1.418 * sin(j * pi / 64), 0) for j in range(65)],
            0.142,
            parent=head,
        )
        for i in SIDES:
            ball(MILK, (i * 1.213, -0.045, 0.03), (0.288, 0.493, 0.458), parent=head)
            disk(SUN, (i * 1.392, -0.045, 0.03), 0.341, 0.301, 0.117, yaw=i * 90, parent=head)
