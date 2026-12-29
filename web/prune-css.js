import postcss from 'postcss';

const CUSTOM_PROP = /--[A-Za-z0-9_-]+/g;
const OBC_CLASS = /\.(obc-[A-Za-z0-9_-]+)/g;

/**
 * Drop the parts of OpenBridge's stylesheet this theme cannot reach.
 *
 * openbridge.css defines every token for four component sizes, nine categorical
 * colours and four palettes; the theme uses a fraction of them. Removed are:
 *   - selectors on `.obc-*` classes that no template or script mentions
 *   - custom properties not referenced, directly or through other custom
 *     properties, by a real declaration, by `usedBy`, or by `keep`
 *
 * @param {string} css     bundled stylesheet
 * @param {string} usedBy  text of everything else that may name classes/tokens
 * @param {Set<string>} keep  custom properties to retain regardless (the theme's
 *   own tokens, some of which exist for third-party LuCI apps)
 */
export function pruneCss(css, usedBy, keep) {
  const root = postcss.parse(css);

  root.walkRules((rule) => {
    const reachable = rule.selectors.filter((selector) =>
      [...selector.matchAll(OBC_CLASS)].every(([, name]) => usedBy.includes(name))
    );
    if (reachable.length === 0) rule.remove();
    else if (reachable.length < rule.selectors.length) rule.selectors = reachable;
  });

  const references = new Map();
  const live = new Set([...keep, ...(usedBy.match(CUSTOM_PROP) ?? [])]);
  root.walkDecls((decl) => {
    const names = decl.value.match(CUSTOM_PROP) ?? [];
    if (decl.prop.startsWith('--')) {
      if (!references.has(decl.prop)) references.set(decl.prop, new Set());
      names.forEach((name) => references.get(decl.prop).add(name));
    } else {
      names.forEach((name) => live.add(name));
    }
  });

  // Set iteration visits entries added during the loop, giving the closure
  for (const name of live) {
    references.get(name)?.forEach((dependency) => live.add(dependency));
  }

  root.walkDecls(/^--/, (decl) => {
    if (!live.has(decl.prop)) decl.remove();
  });
  root.walkAtRules('property', (rule) => {
    if (!live.has(rule.params.trim())) rule.remove();
  });
  root.walkRules((rule) => {
    if (rule.nodes.length === 0) rule.remove();
  });

  return root.toString();
}
