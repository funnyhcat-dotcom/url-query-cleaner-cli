import fs from 'node:fs';
export const DEFAULT_PATTERNS = [/^utm_/i,/^fbclid$/i,/^gclid$/i,/^dclid$/i,/^msclkid$/i,/^mc_cid$/i,/^mc_eid$/i,/^igshid$/i,/^ref$/i,/^spm$/i,/^yclid$/i,/^_hsenc$/i,/^_hsmi$/i];
export function shouldRemove(key, extra=[]) { return [...DEFAULT_PATTERNS, ...extra.map(x=>new RegExp(x,'i'))].some(re=>re.test(key)); }
export function cleanUrl(raw, options={}) {
  const removed=[];
  let url;
  try { url = new URL(raw); } catch { return { input: raw, output: raw, changed:false, removed, error:'invalid_url' }; }
  for (const key of [...url.searchParams.keys()]) {
    if (shouldRemove(key, options.remove || [])) { removed.push([key, url.searchParams.getAll(key)]); url.searchParams.delete(key); }
  }
  if (options.sort) url.searchParams.sort();
  if (options.stripHash) url.hash='';
  const output=url.toString();
  return { input: raw, output, changed: output!==raw, removed: removed.map(([key,values])=>({key,values})) };
}
export function cleanText(text, options={}) { return String(text).split(/\r?\n/).filter(Boolean).map(line=>cleanUrl(line.trim(),options)); }
export function formatResults(results, format='text') {
  if(format==='json') return JSON.stringify({results,count:results.length,changed:results.filter(r=>r.changed).length},null,2)+'\n';
  if(format==='markdown') { const lines=['| Input | Output | Removed |','|---|---|---|']; for(const r of results) lines.push(`| ${esc(r.input)} | ${esc(r.output)} | ${r.removed.map(x=>x.key).join(', ')} |`); return lines.join('\n')+'\n'; }
  return results.map(r=>r.output).join('\n')+'\n';
}
function esc(s){return String(s).replace(/\|/g,'\\|');}
export function readInput(file){return file==='-'?fs.readFileSync(0,'utf8'):fs.readFileSync(file,'utf8');}
