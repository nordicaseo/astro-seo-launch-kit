// robots.txt parsing and matching (RFC 9309, the same rules Google documents).
//
// - A group is one or more User-agent lines followed by Allow/Disallow rules.
// - A crawler obeys the group that names it. If no group names it, it obeys `*`.
// - Inside a group, the longest matching path wins. On a tie, Allow wins.
// - `*` matches any characters and `$` anchors the end of the path.

export function parseRobots(body) {
  const sitemaps = [];
  const groups = []; // { agents: [], rules: [{ type, path }] }
  let cur = null;
  let lastWasAgent = false;

  for (const raw of String(body || '').split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) continue;
    const i = line.indexOf(':');
    if (i < 0) continue;
    const key = line.slice(0, i).trim().toLowerCase();
    const val = line.slice(i + 1).trim();

    if (key === 'sitemap') { sitemaps.push(val); continue; }
    if (key === 'user-agent') {
      // Consecutive User-agent lines share one group. A User-agent line after a
      // rule starts a new group.
      if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    if (key === 'allow' || key === 'disallow') {
      lastWasAgent = false;
      if (cur) cur.rules.push({ type: key, path: val });
    }
    // Other lines (Crawl-delay, Host, …) do not close the User-agent list.
  }

  const starRules = rulesFor({ groups }, '*').rules;
  return {
    sitemaps,
    groups,
    // Kept for the older checks: the `*` group as two plain lists.
    star: {
      disallow: starRules.filter((r) => r.type === 'disallow').map((r) => r.path),
      allow: starRules.filter((r) => r.type === 'allow').map((r) => r.path),
    },
  };
}

/** The rules a crawler obeys: its own group(s) if named, else the `*` group(s). */
export function rulesFor(robots, token) {
  const t = String(token || '*').toLowerCase();
  const groups = robots?.groups || [];
  const named = t === '*' ? [] : groups.filter((g) => g.agents.includes(t));
  if (named.length) return { group: t, rules: named.flatMap((g) => g.rules) };
  const star = groups.filter((g) => g.agents.includes('*'));
  if (star.length) return { group: '*', rules: star.flatMap((g) => g.rules) };
  return { group: null, rules: [] };
}

const escapeRe = (s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&');

function pathRegex(pattern) {
  const anchored = pattern.endsWith('$');
  const p = anchored ? pattern.slice(0, -1) : pattern;
  return new RegExp('^' + p.split('*').map(escapeRe).join('.*') + (anchored ? '$' : ''));
}

/** Longest-match decision for one path against one rule list. */
export function matchRules(rules, path) {
  let best = null;
  for (const r of rules || []) {
    if (!r.path) continue; // an empty Disallow means "allow all"
    let hit = false;
    try { hit = pathRegex(r.path).test(path); } catch { hit = false; }
    if (!hit) continue;
    const len = r.path.length;
    if (!best || len > best.len || (len === best.len && r.type === 'allow')) best = { len, type: r.type, path: r.path };
  }
  return { allowed: !best || best.type === 'allow', rule: best ? `${best.type === 'allow' ? 'Allow' : 'Disallow'}: ${best.path}` : null };
}

/** Can the crawler with this robots token fetch this path? */
export function canFetch(robots, token, path = '/') {
  const { group, rules } = rulesFor(robots, token);
  const m = matchRules(rules, path || '/');
  return { allowed: m.allowed, rule: m.rule, group };
}
