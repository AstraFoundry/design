"""Render all collections, a collection, or one avatar by its slug in Blender."""

import argparse
import sys
from pathlib import Path

import bpy

root = Path(__file__).resolve().parent
sys.path.insert(0, str(root))
import horizon
import loop
import mallow
import relay
import sunday
from studio import studio

collections = (sunday, mallow, relay, loop, horizon)
parser = argparse.ArgumentParser()
parser.add_argument("selection", nargs="*")
parser.add_argument("--size", type=int, default=384)
parser.add_argument("--samples", type=int)
parser.add_argument("--out", type=Path, default=root.parent / "images")
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else [])
selected = set(args.selection)
known = {c.__name__ for c in collections}.union(*(c.designs.keys() for c in collections))
if selected - known:
    parser.error(f"Unknown selection: {', '.join(sorted(selected - known))}")

for collection in collections:
    for name, (background, *params) in collection.designs.items():
        if selected and not {collection.__name__, name}.intersection(selected):
            continue
        target = args.out.resolve() / collection.__name__ / (name + ".webp")
        target.parent.mkdir(exist_ok=True, parents=True)
        # The polished screens and small keys need more samples at their edges.
        samples = args.samples or (64 if collection is relay else 32)
        studio(background, args.size, samples, adaptive=collection is not relay)
        collection.draw(name, *params)
        bpy.context.scene.render.filepath = str(target)
        bpy.ops.render.render(write_still=True)
