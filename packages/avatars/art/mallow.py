"""Mallow: little ceramic animals, with features laid on a curved face."""

from math import cos, sin, sqrt, tau

from studio import INK, MILK, MINT, RED, SIDES, SKY, SUN, TEAL, ball, group, line, paint

designs = {
    "mochi": ("ffb5cd", MILK, "eb6089", -8, 10),
    "biscuit": ("a5e8d4", "ee9741", TEAL, 9, -12),
    "pepper": ("ffce5d", "38323b", RED, -6, 12),
    "puddle": ("9edcff", "97de60", MILK, 6, -14),
    "bao": ("ffa382", MILK, SKY, -9, 10),
    "gumdrop": ("c3b9ff", "91a5bf", SUN, 7, -9),
    "pip": ("9cdae8", "ffcf19", RED, -7, 12),
    "maple": ("fcb878", "b96c42", MINT, 7, -14),
}


def draw(name, fur, scarf, tilt, yaw):
    rabbit = name == "mochi"
    cat = name == "pepper"
    panda = name == "bao"
    koala = name == "gumdrop"
    frog = name == "puddle"
    duck = name == "pip"
    y = -0.32 if rabbit else -0.06
    root = group((0, y, 0), turn=tilt, yaw=yaw, pitch=3)
    w = 1.27 if rabbit or koala else 1.39
    h = 1.05 if frog else 1.16
    eye = paint("211b21", 0.23)
    nose = paint("372425", 0.34)
    cheek = "fb9290"
    ball(fur, (0, -1.68, -0.22), (1.02, 1.19, 0.87), parent=root)
    ball(scarf, (0, -1.12, -0.11), (1.08, 0.32, 0.98), parent=root)
    ball(scarf, (0.67, -1.41, 0.65), (0.262, 0.53, 0.19), turn=-29, parent=root)
    ball(fur, (0, 0, 0), (w, h, 1.12), parent=root)

    def surface(x, z):
        return 1.12 * sqrt(max(0, 1 - (x / w) ** 2 - (z / h) ** 2))

    for i in SIDES:
        if rabbit:
            ear = group((0.56 * i, 1.12, -0.14), turn=i * 12, parent=root)
            ball(fur, (0, 0, 0), (0.35, 0.93, 0.32), parent=ear)
            ball("ffbfb6", (0, 0.04, 0.162), (0.212, 0.714, 0.177), parent=ear)
        elif cat or name == "biscuit":
            ear = group((i * 0.874, 0.727, -0.08), turn=i * 29, parent=root)
            for color, depth, size in (
                (fur, 0, (0.493, 0.827, 0.399)),
                ("f79586", 0.236, (0.278, 0.61, 0.177)),
            ):
                obj = ball(color, (0, 0, depth), size, parent=ear)
                for v in obj.data.vertices:
                    v.co.x *= 1 - 0.61 * v.co.z
        elif frog:
            ball(fur, (i * 0.744, 0.782, 0), 0.563, parent=root)
            ball(MILK, (i * 0.704, 0.786, 0.493), 0.396, parent=root)
            ball(eye, (i * 0.66, 0.781, 0.823), 0.202, parent=root)
        elif duck:
            ball(fur, (i * 0.11, 1.12, -0.07), (0.147, 0.345, 0.169), turn=i * 32, parent=root)
        else:
            color = INK if panda else fur
            x, z, radius = (1.114, 0.61, 0.592) if koala else (0.9, 0.831, 0.48)
            ball(color, (i * x, z, -0.22), radius, parent=root)
            if not panda:
                ball(
                    "fba497" if koala else "8b452e", (i * x, z, -0.05), radius * 0.632, parent=root
                )
        if not frog:
            x, z = 0.56 * i, 0.052
            if panda:
                ball(INK, (x, z, 0.964), (0.333, 0.41, 0.11), yaw=i * 23, turn=-i * 31, parent=root)
            if (cat and i == 1) or name == "maple":
                line(
                    MILK if cat else INK,
                    [
                        (
                            x + t * 0.136,
                            z + 0.046 - 0.081 * t * t,
                            surface(x + t * 0.136, z) + 0.025,
                        )
                        for t in (-1, -0.5, 0, 0.5, 1)
                    ],
                    0.044,
                    parent=root,
                    smooth=True,
                )
            else:
                d = surface(x, z) + (0.075 if panda else 0.008)
                ball("ffce4a" if cat else eye, (x, z, d), (0.121, 0.151, 0.102), parent=root)
                ball(MILK, (x - 0.028, z + 0.057, d + 0.09), 0.03, parent=root)
        x, z = 0.8 * i, -0.191
        if not cat:
            ball(
                cheek,
                (x, z, surface(x, z)),
                (0.162, 0.088, 0.041),
                yaw=i * 30,
                pitch=10,
                parent=root,
            )
        else:
            for j in range(2):
                line(
                    MILK,
                    [(i * 0.855, z - j * 0.115, 0.886), (i * 1.139, z - j * 0.19, 0.76)],
                    0.025,
                    parent=root,
                )
    if duck:
        for z, size in ((-0.343, (0.354, 0.134, 0.241)), (-0.193, (0.421, 0.15, 0.28))):
            ball("ff7736", (0, z, 1.109), size, parent=root)
    elif frog:
        line(
            INK,
            [
                (t * 0.44, -0.219 + 0.13 * t * t, surface(0.44 * t, -0.219 + 0.13 * t * t))
                for t in (-1, -0.5, 0, 0.5, 1)
            ],
            0.041,
            parent=root,
            smooth=True,
        )
    elif koala:
        ball(nose, (0, -0.089, 1.1), (0.213, 0.328, 0.164), parent=root)
    else:
        muzzle = name in ("biscuit", "maple")
        if muzzle:
            ball("ffe5bb", (0, -0.268, 1.048), (0.486, 0.398, 0.238), parent=root)
        d = 1.291 if muzzle else 1.112
        ball(
            "ff998c" if cat or rabbit else nose,
            (0, -0.095, d),
            (0.166, 0.122, 0.114) if muzzle else (0.111, 0.08, 0.091),
            parent=root,
        )
        for i in SIDES:
            line(
                MILK if cat else "532e25",
                [(0, -0.124, d), (i * 0.103, -0.254, d - 0.014), (i * 0.21, -0.192, d - 0.031)],
                0.029,
                parent=root,
                smooth=True,
            )

    if name in ("mochi", "puddle", "gumdrop"):
        bloom = group(
            (-1.178, 0.322, 0.655) if frog else (-0.886, 0.731, 0.681),
            yaw=-24,
            pitch=-25,
            parent=root,
        )
        for j in range(5):
            a = tau * j / 5
            ball(
                scarf if rabbit else MILK,
                (0.15 * sin(a), 0.15 * cos(a), 0),
                (0.112, 0.156, 0.093),
                turn=72 * j,
                parent=bloom,
            )
        ball(SUN, (0, 0, 0.077), 0.123, parent=bloom)
