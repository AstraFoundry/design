"""Hat patterns in head-local coordinates, shared by Cycles and Sunday."""

from math import cos, sin

from wardrobe import shell


def beret(add):
    # A snug binding holds the crown above the fringe. Both layers lean over
    # the right temple, with a deeper fold where the loose felt doubles back.
    def binding(x, y, z, angle):
        return x * 1.049, y - 0.073 * x + 0.058 * x * x, z - 0.015

    shell(
        add,
        "hat/drill",
        [
            (1.03, 0.624, 0.97, 0.0),
            (1.195, 0.559, 1.155, 0.0),
            (1.243, 0.594, 1.194, 0.0),
            (1.234, 0.786, 1.181, 0.0),
            (1.171, 0.857, 1.115, 0.0),
            (1.01, 0.816, 0.974, 0.0),
        ],
        fold=binding,
    )

    def drape(x, y, z, angle):
        drop = max(0, sin(angle)) ** 2
        loose = max(0, 1 - abs(y - 0.99) * 1.24)
        ripple = 0.029 * sin(5 * angle + 1.8 * y) + 0.024 * cos(3 * angle)
        return (
            x + loose * 0.192 - 0.19 * max(0, y - 1),
            y - 0.152 * x + loose * (ripple - 0.26 * drop),
            z - 0.049 + 0.8 * loose * ripple,
        )

    shell(
        add,
        "hat/felt",
        [
            (0.938, 0.796, 0.935, 0.0),
            (1.15, 0.744, 1.145, 0.0),
            (1.301, 0.709, 1.28, 0.0),
            (1.425, 0.814, 1.337, 0.0),
            (1.463, 0.986, 1.36, 0.0),
            (1.429, 1.207, 1.261, 0.0),
            (1.125, 1.429, 1.057, 0.0),
            (0.758, 1.555, 0.689, 0.0),
            (0.337, 1.606, 0.326, 0.0),
            (0.12, 1.615, 0.12, 0.0),
            (0.014, 1.583, 0.014, 0.0),
        ],
        count=32,
        fold=drape,
    )
    # Short, bent cabillou at the centre of the crown.
    add(
        "line",
        "hat/felt",
        [(-0.114, 1.566, -0.049), (-0.107, 1.701, -0.049), (-0.048, 1.787, -0.04)],
        0.058,
        smooth=True,
    )


def hats(part):
    beret(part("beret"))
    # Leave room around a full fringe. Keep the original crown and brim
    # on close-cropped hair, including the first two recipe versions.
    for prefix, extra in (("", 0), ("wide-", 0.14)):
        add = part(prefix + "beanie")
        add(
            "ball",
            "hat/wool",
            (0, 0.824 + 1.65 * extra, -0.078),
            (1.171 + extra, 0.896 - 1.65 * extra, 1.103 + 0.58 * extra),
        )
        add(
            "disk",
            "band/rib",
            (0, 0.691 + 0.63 * extra, -0.033),
            1.228 + extra,
            0.432,
            0.168,
            pitch=0,
        )
        add("ball", "sun/wool", (0, 1.652, -0.121), 0.184)
        add = part(prefix + "cap")
        add(
            "ball",
            "hat/drill",
            (0, 0.721 + 1.62 * extra, -0.035),
            (1.194 + extra, 0.832 - 1.06 * extra, 1.158 + 0.65 * extra),
        )
        add("ball", "hat/drill", (0, 0.574 + extra, 0.827), (1.163 + extra, 0.143, 0.807), pitch=6)
        add("ball", "milk/drill", (0, 1.552 + extra / 2, -0.036), 0.103)
        add(
            "ball",
            "milk/drill",
            (0, 1.021 + 1.3 * extra, 1.023 + extra * 0.6),
            (0.187, 0.188, 0.067),
            pitch=-19,
        )
