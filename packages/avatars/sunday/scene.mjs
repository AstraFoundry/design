// Resolve a seed or a saved recipe with the exact same rules used in the browser.
import { parseSundayCode, sundayScene } from "./traits.mjs";

const { seed, overrides } = parseSundayCode(process.argv[2]);
process.stdout.write(JSON.stringify(sundayScene(seed, overrides)));
