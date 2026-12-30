import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../dist/',import.meta.url);
const html=await readFile(new URL('index.html',root),'utf8');
const entry=html.match(/type="module" src="([^"]+)"/)[1];
const release=new URL(entry,root).searchParams.get('v');assert.ok(release);
const visited=new Set();
async function inspect(url){
 if(visited.has(url.pathname))return;visited.add(url.pathname);
 const source=await readFile(new URL(url.pathname,'file://'),'utf8');
 const imports=[...source.matchAll(/(?:from\s*|import\(\s*)['"]([^'"]+)['"]/g)].map(m=>m[1]);
 for(const specifier of imports){
  if(!specifier.startsWith('.')||specifier.includes('/vendor/'))continue;
  const dependency=new URL(specifier,url);
  assert.equal(dependency.searchParams.get('v'),release,`Unversioned/stale dependency: ${url.pathname} -> ${specifier}`);
  await inspect(dependency);
 }
}
await inspect(new URL(entry,root));
assert.ok(visited.has(new URL('depth-math.mjs',root).pathname));
assert.ok(!visited.has(new URL('depth-thread.mjs',root).pathname));
console.log('Startup and all changing application modules use the same cache release: passed.');
