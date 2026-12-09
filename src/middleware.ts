// FRENCH TYPOGRAPHY, on every page, automatically.
// Runs on each page's HTML (at build time for the final site, on each
// visit with `astro dev`) and replaces some normal spaces with
// non-breaking spaces (U+00A0: looks the same, but the line can't break
// there). So, on any screen size:
// - a short word never ends a line: "à Montpellier", "la fréquence",
//   "de vos locaux", "et le soir" stay together
// - a number stays with what follows: "15 ans", "24 heures"
// - ? ! : ; and » never start a line, « never ends one
// Only the visible text is touched: tags, attributes, <script>, <style>
// and <textarea> are left exactly as they are.
import { defineMiddleware } from "astro:middleware";

const NB = " ";

// Short words that must stay with the next word (lower case; the match
// ignores case, so "À", "La", "Le"… are covered too)
const short = [
  "à", "a", "au", "aux", "de", "du", "des", "d’un", "d’une",
  "la", "le", "les", "l’un", "un", "une",
  "en", "et", "ou", "ni", "y", "ce", "se", "sa", "son", "ses",
  "ma", "mon", "mes", "ta", "ton", "tes", "nos", "vos", "sur", "par",
  "il", "on", "ne", "qui", "que", "si", "est",
];
// A short word, preceded by the start of the text, a space, "(" or "«",
// then the spaces after it (normal spaces or a line break in the source),
// followed by a word or by a tag (the end of this piece of text:
// "de <span>vos locaux</span>")
const shortWord = new RegExp(
  `(^|[\\s(«${NB}])(${short.join("|")})[ \\t\\n\\r]+(?=\\S|$)`,
  "giu",
);

const fixText = (text: string) =>
  text
    // Twice, because two short words in a row ("à la", "de la") overlap
    .replace(shortWord, `$1$2${NB}`)
    .replace(shortWord, `$1$2${NB}`)
    // Number + word: "15 ans", "24 heures"
    .replace(/(\d)[ \t\n\r]+(?=\p{L})/gu, `$1${NB}`)
    // Space before ? ! : ; » and after «
    .replace(/[ \t\n\r]+([?!:;»])/g, `${NB}$1`)
    .replace(/«[ \t\n\r]+/g, `«${NB}`);

// Splits the page into "things to leave alone" (whole <script>, <style>
// and <textarea> blocks, and every tag) and the text in between
const parts = /(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<textarea[\s\S]*?<\/textarea>|<!--[\s\S]*?-->|<[^>]*>)/i;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const type = response.headers.get("content-type") ?? "";
  if (!type.includes("text/html")) return response;

  const html = await response.text();
  const fixed = html
    .split(parts)
    .map((piece, i) => (i % 2 === 1 ? piece : fixText(piece)))
    .join("");

  // The length changed (a non-breaking space takes 2 bytes, not 1)
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  return new Response(fixed, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
