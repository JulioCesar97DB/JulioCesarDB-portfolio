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

const input = await readFile(source);
const output = await subsetFont(input, ascii + extra, {
  targetFormat: "woff2",
  variationAxes: {
    wght: { min: 400, max: 700 },
    wdth: { min: 100, max: 125 },
  },
});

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
for (const cut of resumeCuts) {
  const variable = await readFile(cut.file);
  for (const wght of cut.wght) {
    const axes = cut.wdth ? { wght, wdth: cut.wdth } : { wght };
    const name = [cut.family, wght, cut.wdth].filter(Boolean).join("-") + ".woff2";
    const file = await subsetFont(variable, ascii + extra, { targetFormat: "woff2", variationAxes: axes });
    await writeFile(new URL(name, resumeDir), file);
    console.log(`resume/${name}: ${kb(file.length)}`);
  }
}
const ranges = [...new Set([...extra].map((c) => c.codePointAt(0)))]
  .sort((a, b) => a - b)
  .map((cp) => `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`);
console.log(`mona-sans-subset.woff2: ${kb(input.length)} -> ${kb(output.length)}`);
console.log(`unicode-range: U+0020-007E,${ranges.join(",")}`);
