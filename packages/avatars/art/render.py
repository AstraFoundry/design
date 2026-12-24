"""Render all collections, a collection, or one avatar by its slug in Blender."""

import argparse
import json
import subprocess
import sys
from pathlib import Path

import bpy

root = Path(__file__).resolve().parent
sys.path.insert(0, str(root))
import horizon
import loop
import mallow
import relay
from studio import studio

import sunday

collections = (sunday, mallow, relay, loop, horizon)
parser = argparse.ArgumentParser()
parser.add_argument("selection", nargs="*")
parser.add_argument("--size", type=int, default=384)
parser.add_argument("--samples", type=int)
parser.add_argument("--out", type=Path)
parser.add_argument(
    "--sunday", metavar="SEED", help="Render a Sunday seed or recipe to portrait.webp"
)
parser.add_argument(
    "--wardrobe",
    action="store_true",
    help="Save all four outfits as editable Blender collections for --sunday",
)
args = parser.parse_args(sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else [])


def save(target):
    target.parent.mkdir(exist_ok=True, parents=True)
    bpy.context.scene.render.filepath = str(target)
    bpy.ops.render.render(write_still=True)


def save_wardrobe(scene, head, body, output):
    def collect(root, name, hidden=False):
        collection = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(collection)
        collection.hide_render = collection.hide_viewport = hidden
        for obj in (root, *root.children_recursive):
            for previous in list(obj.users_collection):
                previous.objects.unlink(obj)
            collection.objects.link(obj)

    collect(head, "Head")
    selected = scene["body"][1]
    for name in ("hoodie", "knit", "polo", "crew"):
        outfit = body
        if name != selected:
            _, outfit = sunday.draw_scene(scene["colors"], *scene["pose"], ["shoulders", name], [])
        outfit.name = name.title()
        collect(outfit, "Wear · " + name, hidden=name != selected)
    bpy.ops.object.select_all(action="DESELECT")
    bpy.ops.wm.save_as_mainfile(filepath=str(output / "wardrobe.blend"), compress=True)


def render_seed(seed, output):
    scene = json.loads(
        subprocess.check_output(["node", str(root.parent / "sunday/scene.mjs"), seed])
    )
    studio(scene["background"], args.size, args.samples or 32, adaptive=True)
    head, body = sunday.draw_scene(
        scene["colors"],
        *scene["pose"],
        scene["body"],
        scene["head"],
        metal=scene["rimMetal"],
        show_scalp=scene["showScalpHighlights"],
    )
    save(output.resolve() / "portrait.webp")
    if args.wardrobe:
        save_wardrobe(scene, head, body, output.resolve())


def render_presets(selected, output):
    known = {c.__name__ for c in collections}.union(*(c.designs.keys() for c in collections))
    if selected - known:
        parser.error(f"Unknown selection: {', '.join(sorted(selected - known))}")
    for collection in collections:
        for name, (background, *params) in collection.designs.items():
            if selected and not {collection.__name__, name}.intersection(selected):
                continue
            # The polished screens and small keys need more samples at their edges.
            samples = args.samples or (64 if collection is relay else 32)
            studio(background, args.size, samples, adaptive=collection is not relay)
            collection.draw(name, *params)
            save(output.resolve() / collection.__name__ / (name + ".webp"))


if args.wardrobe and args.sunday is None:
    parser.error("--wardrobe requires --sunday")
if args.sunday is not None:
    if args.selection:
        parser.error("Use either --sunday or the preset names")
    render_seed(args.sunday, args.out or root.parent / "dist")
else:
    render_presets(set(args.selection), args.out or root.parent / "images")
