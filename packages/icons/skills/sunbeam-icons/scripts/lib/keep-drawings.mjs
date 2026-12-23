// A part animation addresses the local paths by index. A pen clock also
// needs the matching data-ink attributes on those exact paths. Refresh
// searchable metadata independently, but keep this geometry and ink paired.
export function keepDrawings(fresh, local, actions) {
  for (const [name, entry] of Object.entries(fresh.library)) {
    const prior = local.library[name];
    if (!prior || (!prior.ink && !actions.has(name))) continue;
    for (const layer of ["line", "outline"]) {
      if (!local[layer][name]) continue;
      if (!fresh[layer][name] || entry.source !== prior.source)
        throw Error("Review changed drawing source for " + name);
      fresh[layer][name] = local[layer][name];
      if (prior.ink) entry.ink = prior.ink;
      else delete entry.ink;
    }
  }
}
