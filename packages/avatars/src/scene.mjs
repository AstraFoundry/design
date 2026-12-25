// Resolve a seed or a saved recipe with the exact same rules used in the browser.
import { parseAvatarCode, avatarScene } from "./traits.mjs";

const { seed, overrides } = parseAvatarCode(process.argv[2]);
process.stdout.write(JSON.stringify(avatarScene(seed, overrides)));
