"""Additional Sunday portrait parts, shared by the web and Cycles studios."""

from math import cos, sin


def eyes(part, parts):
    # Keep Sunday's original bead-eye silhouette. The tinted lower arc and
    # catchlight sit just inside the rim, including on the open side of a wink.
    for expression in ("open", "wink"):
        add = part("bright-" + expression)
        for eye in parts[expression]:
            parts["bright-" + expression].append(eye)
            if eye[0] == "ball":
                x, y, z = eye[2]
                add("ball", "iris", (x, y - 0.034, z + 0.037), (0.073, 0.103, 0.04))
                add("ball", "eye", (x, y + 0.021, z + 0.053), (0.052, 0.083, 0.032))
                add("ball", "milk", (x - 0.024, y + 0.059, z + 0.08), 0.017)


def fringes(part, lock):
    # A continuous cap behind the separate strands keeps the crown smooth.
    lock(part("bobSides"), (0, 0.526, 0.072), (1.221, 0.90, 0.864), bend=0.26)
    for short in (False, True):
        for style in ("airy", "straight", "parted"):
            add = part(("short-" if short else "long-") + style)
            if style == "airy":
                # x, tip height, comb angle, half width. Keep a little air
                # between the fringe and the tops of the spectacles.
                bangs = [
                    (-0.711, 0.091, 19, 0.278),
                    (-0.37, 0.312, 14, 0.184),
                    (-0.067, 0.153, -8, 0.175),
                    (0.214, 0.215, -14, 0.159),
                    (0.55, 0.283, -19, 0.197),
                    (0.78, 0.058, -18, 0.229),
                ]
            elif style == "straight":
                bangs = [(j * 0.28, 0.2 + 0.024 * cos(3 * j), -j * 2, 0.209) for j in range(-3, 4)]
            else:
                bangs = [
                    (i * x, y, -i * angle, w)
                    for i in (-1, 1)
                    for x, y, angle, w in [(0.402, 0.3, 36, 0.28), (0.799, 0.093, 26, 0.267)]
                ]
            for j, (x, tip, turn, w) in enumerate(bangs):
                length = (0.889 if short else 1.32) - tip - 0.136 * abs(x)
                mid = length / 2
                lock(
                    add,
                    (x, tip + mid, 0.796 - 0.374 * x * x),
                    (w, mid, 0.272 if short else 0.315),
                    turn=turn * (0.75 if short else 1),
                    bend=-x * 0.28,
                    twist=0.117 + 0.08 * sin(j),
                    offset=0.92 * j,
                    streaks=((-0.16, 0.224),) if j == 1 else (),
                )
    # Keep the lining behind the jaw. The front streak ends a little
    # higher so its tip does not notch the silhouette of the cheek.
    add = part("undercolor")
    for i in (-1, 1):
        lock(
            add,
            (i * 0.821, -0.174, 0.088),
            (0.383, 0.786, 0.153),
            turn=i * 2,
            bend=i * 0.14,
            twist=-i * 0.2,
            offset=i * 0.73,
            curl=-i * 0.16,
            lining=True,
        )
        lock(
            add,
            (i * 0.888, -0.143, 0.14),
            (0.221, 0.803, 0.168),
            bend=i * 0.17,
            twist=-i * 0.18,
            offset=i * 0.32,
            curl=-i * 0.321,
            lining=True,
        )
        lock(
            add,
            (i * 0.923, -0.155, 0.257),
            (0.126, 0.761, 0.157),
            bend=i * 0.19,
            twist=-i * 0.34,
            offset=i * 0.42,
            curl=-i * 0.243,
            lining=True,
        )


def portraits(part, parts, lock):
    eyes(part, parts)
    fringes(part, lock)
