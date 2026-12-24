"""Relay: pocket-sized machines. The controls and apertures give each a face."""

from studio import (
    INK,
    LILAC,
    MILK,
    PINK,
    RED,
    SIDES,
    SKY,
    SUN,
    TEAL,
    ball,
    box,
    disk,
    group,
    line,
    paint,
    ring,
)

designs = {
    "tuner": ("ffe36e", MILK, SUN, -9, 19),
    "snap": ("a7e0fa", "348bea", MILK, 8, -18),
    "pager": ("c4efbc", "69d6aa", RED, 6, 15),
    "echo": ("ffb08b", "ff7540", MILK, -6, -14),
    "rover": ("c9c3ff", MILK, LILAC, -8, 16),
    "pixel": ("ffc4d5", PINK, SKY, 9, -16),
    "deck": ("acece1", TEAL, SUN, 5, 16),
    "orbit": ("ffc673", SUN, RED, -9, -15),
}


def draw(name, shell, accent, turn, yaw):
    body = group((0, -0.08, 0), turn=turn, yaw=yaw, pitch=-9)
    screen = paint("181c24", 0.25)
    steel = paint("c8c3b9", 0.33, 0.72)
    led = paint("e1fff5", 0.32, glow=0.72)
    rubber = paint("343139", 0.54)
    wide = name in ("tuner", "snap", "deck", "echo")
    w, h = (2.66, 1.99) if wide else (2.29, 2.36)
    box(paint(shell, 0.34), (0, 0, 0), (w, h, 1.47), 0.42, parent=body)
    for i in SIDES:
        box(rubber, (i * 0.72, -h / 2, 0), (0.46, 0.22, 0.85), 0.1, parent=body)
    if name in ("tuner", "pager", "pixel", "orbit"):
        antenna = group((-0.64, h / 2 - 0.06, 0), turn=-10, parent=body)
        disk(steel, (0, 0.23, 0), 0.064, 0.51, pitch=0, parent=antenna)
        disk(rubber, (0, 0.05, 0), 0.16, 0.18, 0.045, pitch=0, parent=antenna)
        ball(paint(RED if name == "tuner" else accent, 0.26), (0, 0.51, 0), 0.181, parent=antenna)
    if name in ("snap", "tuner", "deck", "echo", "rover"):
        disk(rubber, (0.68, h / 2 - 0.012, 0.04), 0.26, 0.14, 0.04, pitch=0, parent=body)
        disk(
            RED if name in ("snap", "tuner") else accent,
            (0.68, h / 2 + 0.077, 0.04),
            0.211,
            0.16,
            0.055,
            pitch=0,
            parent=body,
        )

    if name in ("rover", "orbit", "tuner"):
        for i in SIDES:
            for x, r, material in ((0, 0.44, rubber), (0.081, 0.357, accent), (0.18, 0.22, steel)):
                disk(material, (i * (w / 2 + x), 0.09, 0), r, 0.19, 0.055, yaw=i * 90, parent=body)
    else:
        for j in range(4):
            box(
                rubber,
                (w / 2 if yaw > 0 else -w / 2, 0.28 - j * 0.19, 0),
                (0.042, 0.085, 0.54),
                0.02,
                parent=body,
            )

    if name == "snap":
        box(MILK, (0, 0.40, 0.70), (2.34, 0.64, 0.14), 0.06, parent=body)
        box(screen, (-0.82, 0.4, 0.77), (0.38, 0.28, 0.12), 0.06, parent=body)
        disk(SUN, (0.82, 0.42, 0.77), 0.13, 0.1, parent=body)
    if name in ("snap", "orbit"):
        for radius, d, material in (
            (0.837, 0.764, rubber),
            (0.75, 0.85, steel),
            (0.68, 0.95, screen),
            (0.57, 1.02, "324458"),
        ):
            disk(material, (0, 0, d), radius, 0.18, 0.061, parent=body)
        ball(screen, (0, 0, 1.1), (0.49, 0.49, 0.15), parent=body)
        ball(led, (-0.13, 0.15, 1.236), 0.115, parent=body)
        ball(SKY, (0.15, -0.17, 1.224), 0.058, parent=body)
        return

    face_y = 0.24 if wide else 0.29
    face = group((0, face_y, 0.73), parent=body)
    fw = w - 0.47
    fh = 1.14 if wide else 1.37
    box(rubber, (0, 0, -0.14), (fw, fh, 0.53), 0.264, parent=face)
    box(screen, (0, 0, -0.085), (fw - 0.13, fh - 0.13, 0.46), 0.229, parent=face)
    if name == "deck":
        for x in SIDES:
            disk(steel, (x * 0.48, 0, 0.153), 0.399, 0.024, 0.01, parent=face)
            disk(INK, (x * 0.48, 0, 0.17), 0.266, 0.023, 0.01, parent=face)
            ring(accent, (x * 0.48, 0, 0.18), 0.152, 0.045, parent=face)
    else:
        for i in SIDES:
            x = i * (0.428 if wide else 0.35)
            if name == "echo" or (name == "pixel" and i == 1):
                line(
                    led,
                    [(x + t * 0.14, 0.075 - 0.135 * t * t, 0.16) for t in (-1, -0.5, 0, 0.5, 1)],
                    0.06,
                    parent=face,
                    smooth=True,
                )
            else:
                ball(led, (x, 0.027, 0.143), (0.103, 0.208, 0.054), parent=face)
        if name in ("rover", "pixel"):
            line(
                led,
                [(-0.12, -0.19, 0.15), (0, -0.26, 0.15), (0.12, -0.19, 0.15)],
                0.039,
                parent=face,
                smooth=True,
            )
    y = -h / 2 + 0.41
    for j in range(3):
        disk([accent, MILK, RED][j], (0.7 - j * 0.23, y, 0.742), 0.083, 0.071, 0.023, parent=body)
    if name == "pixel":
        box(INK, (-0.515, y, 0.744), (0.45, 0.154, 0.08), 0.03, parent=body)
        box(INK, (-0.515, y, 0.745), (0.154, 0.45, 0.08), 0.03, parent=body)
    elif name in ("tuner", "echo"):
        for j in range(5):
            box(INK, (-0.87 + j * 0.136, y, 0.72), (0.076, 0.29, 0.069), 0.032, parent=body)
    else:
        box(INK, (-0.49, y, 0.723), (0.75, 0.113, 0.079), 0.036, parent=body)
