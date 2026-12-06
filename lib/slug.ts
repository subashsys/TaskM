export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")   // anything not a letter/number becomes "-"
    .replace(/^-+|-+$/g, "")       // remove "-" at the start and end
    .slice(0, 40);
}