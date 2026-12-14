import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync(new URL('./figma-icons.json', import.meta.url)));
const pascal = s => s.split('-').map(p => p[0].toUpperCase() + p.slice(1)).join('');
let out = `// Generated from the Hugeicons Pro (Stroke · Rounded) icons used in Figma "Version 2" (node 5:29509) and Version 4.\n// Do not edit by hand — run: node scripts/gen-icons.mjs\nimport type { IconSvgElement } from '@hugeicons/react';\n\n`;
for (const [name, els] of Object.entries(data)) {
  const arr = els.filter(e => e[2]).map(([tag, attrStr, kind, sw], i) => {
    const attrs = {};
    for (const m of attrStr.matchAll(/([\w-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
    if (kind.includes('s')) Object.assign(attrs, { stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: sw || '1.5' });
    if (kind.includes('f')) attrs.fill = 'currentColor';
    attrs.key = String(i);
    return [tag, attrs];
  });
  out += `export const ${pascal(name)}ProIcon = ${JSON.stringify(arr)} as unknown as IconSvgElement;\n`;
}
fs.writeFileSync(new URL('../src/icons/pro.ts', import.meta.url), out);
console.log(Object.keys(data).map(pascal).join(' '));
