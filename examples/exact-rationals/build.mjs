import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const output = new URL('./dist/', import.meta.url);
mkdirSync(output, { recursive: true });
for (const name of ['rational-contracts', 'rational']) {
  const source = readFileSync(new URL('./' + name + '.ts', import.meta.url), 'utf8');
  const js = stripTypeScriptTypes(source).replace(/("\.\/rational-contracts)\.ts"/g, '$1.mjs"');
  writeFileSync(new URL(name + '.mjs', output), js);
}
console.log('Wrote rational.mjs and rational-contracts.mjs to dist/');
