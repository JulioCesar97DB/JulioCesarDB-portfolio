// Cuts Mona Sans down to what the home page sets: the characters below, and
// the slice of the weight and width axes the stylesheet reaches. The result
// is committed (src/assets/fonts) and declared in global.css over a
// unicode-range of exactly these characters, so any character outside it
// still falls through to Fontsource's full Latin file. Nothing can go
// missing; an unlisted character only costs the larger download.
//
// Run `npm run fonts` after upgrading @fontsource-variable/mona-sans, or
// when the copy starts using a character that is not listed here (and add
// it to the unicode-range in global.css too).
import { readFile, writeFile, mkdir } from "node:fs/promises";
import subsetFont from "subset-font";

const source = new URL(
  "../node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-standard-normal.woff2",
  import.meta.url,
);
const target = new URL("../src/assets/fonts/mona-sans-subset.woff2", import.meta.url);

// Basic Latin, then the accents Spanish needs and the punctuation in the copy.
const ascii = Array.from({ length: 0x7e - 0x20 + 1 }, (_, i) => String.fromCodePoint(0x20 + i)).join("");
const extra = " ©·¡¿ÁÉÍÑÓÚÜáéíñóúü–—‘’“”…";


// Mona Sans reserves the font name "Mona" (SIL OFL 1.1, condition 3), so a
// modified copy, which every cut here is, must not call itself Mona Sans.
// This rewrites the family and full names in a TrueType file's name table;
// the copyright notice and the licence URL stay as they are. CSS names the
// faces through @font-face, so nothing visible depends on these strings.
const RENAMED_IDS = new Set([1, 3, 4, 6, 16, 17]);
function renameFamily(font, from, to) {
  const tableCount = font.readUInt16BE(4);
  const tables = [];
  for (let i = 0; i < tableCount; i++) {
    const at = 12 + i * 16;
    const offset = font.readUInt32BE(at + 8);
    const length = font.readUInt32BE(at + 12);
    tables.push({ tag: font.toString("latin1", at, at + 4), data: Buffer.from(font.subarray(offset, offset + length)) });
  }
  const name = tables.find((t) => t.tag === "name");
  const count = name.data.readUInt16BE(2);
  const storage = name.data.readUInt16BE(4);
  const records = [];
  for (let i = 0; i < count; i++) {
    const at = 6 + i * 12;
    const [platform, encoding, language, nameId, length, offset] = [0, 2, 4, 6, 8, 10].map((o) => name.data.readUInt16BE(at + o));
    let bytes = name.data.subarray(storage + offset, storage + offset + length);
    if (RENAMED_IDS.has(nameId)) {
      const wide = platform !== 1;
      const text = wide ? Buffer.from(bytes).swap16().toString("utf16le") : bytes.toString("latin1");
      const renamed = text.replaceAll(from, to).replaceAll(from.replaceAll(" ", ""), to.replaceAll(" ", ""));
      bytes = wide ? Buffer.from(renamed, "utf16le").swap16() : Buffer.from(renamed, "latin1");
    }
    records.push({ platform, encoding, language, nameId, bytes });
  }
  const head = Buffer.alloc(6 + records.length * 12);
  head.writeUInt16BE(0, 0);
  head.writeUInt16BE(records.length, 2);
  head.writeUInt16BE(head.length, 4);
  let cursor = 0;
  records.forEach((r, i) => {
    const at = 6 + i * 12;
    [r.platform, r.encoding, r.language, r.nameId, r.bytes.length, cursor].forEach((v, j) => head.writeUInt16BE(v, at + j * 2));
    cursor += r.bytes.length;
  });
  name.data = Buffer.concat([head, ...records.map((r) => r.bytes)]);

  // Lay the tables out again, each on a four-byte boundary, with fresh checksums.
  const checksum = (data) => {
    const padded = Buffer.concat([data, Buffer.alloc((4 - (data.length % 4)) % 4)]);
    let sum = 0;
    for (let i = 0; i < padded.length; i += 4) sum = (sum + padded.readUInt32BE(i)) >>> 0;
    return sum;
  };
  const headTable = tables.find((t) => t.tag === "head");
  headTable.data.writeUInt32BE(0, 8);
  const directory = Buffer.from(font.subarray(0, 12 + tableCount * 16));
  const bodies = [];
  let offset = directory.length;
  tables.forEach((t, i) => {
    const at = 12 + i * 16;
    directory.writeUInt32BE(checksum(t.data), at + 4);
    directory.writeUInt32BE(offset, at + 8);
    directory.writeUInt32BE(t.data.length, at + 12);
    const padded = Buffer.concat([t.data, Buffer.alloc((4 - (t.data.length % 4)) % 4)]);
    bodies.push(padded);
    offset += padded.length;
  });
  const out = Buffer.concat([directory, ...bodies]);
  const headAt = directory.readUInt32BE(12 + tables.indexOf(headTable) * 16 + 8);
  out.writeUInt32BE((0xb1b0afba - checksum(out)) >>> 0, headAt + 8);
  return out;
}

// Name records to keep: the standard names, plus the licence description
// and URL (13, 14), which the subsetter drops unless asked. Today's sources
// carry only the URL; the licence text itself ships in OFL.txt.
const preserveNameIds = [0, 1, 2, 3, 4, 5, 6, 13, 14];

/** Cut a font to the page's characters; a Mona Sans cut is renamed on the way. */
async function cut(input, axes, renameMona) {
  if (!renameMona) {
    return subsetFont(input, ascii + extra, { targetFormat: "woff2", variationAxes: axes, preserveNameIds });
  }
  const sfnt = await subsetFont(input, ascii + extra, { targetFormat: "truetype", variationAxes: axes, preserveNameIds });
  return subsetFont(renameFamily(Buffer.from(sfnt), "Mona Sans", "JCD Sans"), ascii + extra, {
    targetFormat: "woff2",
    preserveNameIds,
  });
}

const input = await readFile(source);
const output = await cut(
  input,
  {
    wght: { min: 400, max: 700 },
    wdth: { min: 100, max: 125 },
  },
  true,
);

await mkdir(new URL(".", target), { recursive: true });
await writeFile(target, output);

const kb = (n) => `${(n / 1000).toFixed(1)} KB`;

// The resume gets static cuts, one per weight and width its stylesheet sets.
// Chrome writes a variable font into a PDF as Type 3 glyphs, which Apple's
// PDFKit reads back with words broken apart ("Azure A / D"); a static font
// is embedded as TrueType and reads back whole. resume.astro declares every
// file in src/assets/fonts/resume by the weight and width in its name, so
// add a pair here when the resume starts using a new one.
const resumeDir = new URL("../src/assets/fonts/resume/", import.meta.url);
const resumeCuts = [
  { family: "mona-sans", file: source, wght: [420, 460, 540, 560, 600, 620], wdth: 100 },
  { family: "mona-sans", file: source, wght: [640], wdth: 110 },
  { family: "mona-sans", file: source, wght: [640], wdth: 116 },
  {
    family: "geist-mono",
    file: new URL(
      "../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
      import.meta.url,
    ),
    wght: [420],
  },
];
await mkdir(resumeDir, { recursive: true });
for (const face of resumeCuts) {
  const variable = await readFile(face.file);
  for (const wght of face.wght) {
    const axes = face.wdth ? { wght, wdth: face.wdth } : { wght };
    const name = [face.family, wght, face.wdth].filter(Boolean).join("-") + ".woff2";
    const file = await cut(variable, axes, face.family === "mona-sans");
    await writeFile(new URL(name, resumeDir), file);
    console.log(`resume/${name}: ${kb(file.length)}`);
  }
}
const ranges = [...new Set([...extra].map((c) => c.codePointAt(0)))]
  .sort((a, b) => a - b)
  .map((cp) => `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`);
console.log(`mona-sans-subset.woff2: ${kb(input.length)} -> ${kb(output.length)}`);
console.log(`unicode-range: U+0020-007E,${ranges.join(",")}`);
