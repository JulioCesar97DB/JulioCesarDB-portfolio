/** cv.json marks the words a sentence leans on with **double asterisks**, as
    in "**Software engineer** specializing in **frontend**". These read that
    markup, so the copy stays one sentence in one place. */

export interface TextPart {
  text: string;
  strong: boolean;
}

/** The sentence split into runs, each marked or not. */
export function emphasisParts(source: string): TextPart[] {
  return source
    .split("**")
    .map((text, i) => ({ text, strong: i % 2 === 1 }))
    .filter((part) => part.text !== "");
}

/** The sentence with its markup removed, for alt text and metadata. */
export function plainText(source: string): string {
  return source.replaceAll("**", "");
}
