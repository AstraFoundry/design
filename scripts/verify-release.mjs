import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

const [name, version, archive] = process.argv.slice(2);
const digest = (data) => "sha512-" + createHash("sha512").update(data).digest("base64");
const integrity = digest(readFileSync(archive));
const url = "https://registry.npmjs.org/" + name.replace("/", "%2f");
for (let attempt = 0; attempt < 120; attempt++) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (response.ok) {
    const metadata = await response.json();
    const published = metadata.versions?.[version];
    if (published && metadata["dist-tags"]?.latest === version) {
      if (published.dist.integrity !== integrity) throw Error("Unexpected integrity for " + name);
      const tarball = await fetch(published.dist.tarball, { signal: AbortSignal.timeout(120000) });
      if (tarball.ok) {
        if (digest(new Uint8Array(await tarball.arrayBuffer())) !== integrity) {
          throw Error("Unexpected tarball for " + name);
        }
        console.log("Verified", name, version, "on npmjs");
        process.exit(0);
      }
    }
  } else if (response.status !== 404 && response.status < 500) {
    throw Error("Registry returned " + response.status);
  }
  await delay(10000);
}
throw Error("Timed out waiting for " + name + "@" + version + " to appear on npmjs");
