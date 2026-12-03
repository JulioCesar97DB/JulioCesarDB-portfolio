/** cv.json marks the words a sentence leans on with **double asterisks**, as
    in "**Software engineer** specializing in **frontend**". These read that
    markup, so the copy stays one sentence in one place. */

export interface TextPart {
  text: string;
  strong: boolean;
}

/** The runs between markers. An odd number of markers is a typo in cv.json;
    it throws, so the build fails instead of shipping broken copy. */
function runs(source: string): string[] {
  const parts = source.split("**");
  if (parts.length % 2 === 0) {
    throw new Error(`Unbalanced ** in cv.json text: "${source}"`);
  }
  return parts;
}

/** The sentence split into runs, each marked or not. */
export function emphasisParts(source: string): TextPart[] {
  return runs(source)
    .map((text, i) => ({ text, strong: i % 2 === 1 }))
    .filter((part) => part.text !== "");
}

/** The sentence with its markup removed, for alt text and metadata. */
export function plainText(source: string): string {
  return runs(source).join("");
}
