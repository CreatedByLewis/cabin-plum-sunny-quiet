/** Short words that stay lower-case inside a heading (never at the start or end). */
const SMALL = new Set(["a", "an", "the", "and", "but", "or", "nor", "for", "on", "at", "to", "by", "of", "in", "as", "vs", "per", "via"]);

function capWord(word: string, force: boolean): string {
  // leave words that already carry capitals or digits alone: SEO, iPhone, DishCult, 2026
  const letters = word.replace(/[^A-Za-z]/g, "");
  if (!letters || /[A-Z]/.test(word.slice(1)) || /\d/.test(word)) return word;
  if (!force && SMALL.has(letters.toLowerCase()) && !/[’']/.test(word)) return word.toLowerCase();
  return word.replace(/[A-Za-z]/, (c) => c.toUpperCase());
}

/** "What every meal prep website needs" → "What Every Meal Prep Website Needs". */
export function titleCase(text: string): string {
  const words = text.split(" ");
  return words
    .map((word, i) => {
      const afterBreak = i > 0 && /[:.?!]$/.test(words[i - 1]);
      const edge = i === 0 || i === words.length - 1 || afterBreak;
      return word
        .split("-")
        .map((part, j) => capWord(part, edge && (j === 0 || i === words.length - 1)))
        .join("-");
    })
    .join(" ");
}
