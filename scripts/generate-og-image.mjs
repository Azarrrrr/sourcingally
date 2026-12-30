import fs from "node:fs";
import path from "node:path";

const chunksDir = path.resolve(import.meta.dirname, "og-chunks");
const outPath = path.resolve(import.meta.dirname, "..", "public", "images", "og-sourcingally.png");
const parts = fs.readdirSync(chunksDir).filter((f) => f.endsWith(".b64")).sort();
const b64 = parts.map((f) => fs.readFileSync(path.join(chunksDir, f), "utf8")).join("").replace(/\s+/g, "");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
console.log("Generated", outPath, "from", parts.length, "chunks");
