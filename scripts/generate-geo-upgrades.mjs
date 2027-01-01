import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const chunksDir = path.resolve(import.meta.dirname, 'geo-chunks');
const outDir = path.resolve(import.meta.dirname, '..', 'src', 'data', 'geoUpgrades');
const parts = fs.readdirSync(chunksDir).filter((f) => f.endsWith('.b64')).sort();
const b64 = parts.map((f) => fs.readFileSync(path.join(chunksDir, f), 'utf8')).join('').replace(/\s+/g, '');
const jsonBuf = zlib.gunzipSync(Buffer.from(b64, 'base64'));
const bundle = JSON.parse(jsonBuf.toString('utf8'));

fs.mkdirSync(outDir, { recursive: true });
for (const [locale, payload] of Object.entries(bundle)) {
  fs.writeFileSync(path.join(outDir, `${locale}.json`), JSON.stringify(payload));
}
console.log('Generated', Object.keys(bundle).length, 'geoUpgrades files in', outDir, 'from', parts.length, 'chunks');
