# Kannada Unicode → SHREE-KAN-0851

Static, local-only website. Open index.html directly or publish these files at the root of a GitHub Pages or Vercel static site. No npm install or build is needed. The single-file version works offline too.

Choose your own original S08510F0.TTF in the preview panel. Font binaries are deliberately not distributed. The preview uses your local file via FontFace; it is never uploaded. Copy codes into a text layer and select SHREE-KAN-0851. TXT output uses UTF-8 (the legacy codes are represented as Unicode characters, not as raw Windows-1252 bytes).

## Mapping and limitations
- mapping.json is the editable mapping; mapping.js is its browser equivalent. After editing JSON, regenerate JS with `node sync-mapping.js`.
- converter.js uses consonant cluster parsing, vowel forms, subjoined glyphs and repha (r-prefix). app.js is UI logic; style.css controls the appearance.
- Experimental. Many common words were compared visually with the uploaded font, but all 34 consonants, vowel combinations and rare conjuncts have not been exhaustively verified. Some forms may have incorrect placement even when fully mapped. The font's glyph chart and independently prepared mapping were cross-checked against factual codes in Sanchaya's public mapping (https://github.com/sanchaya/Unicode-Kannada-to-Shreelipi-Convertor/blob/main/kannada_map.py). No upstream converter implementation is bundled.
- Unmapped input, including Latin letters, rare Kannada characters, certain joiner/halant combinations, is flagged. Copy and download are disabled when an unmapped sequence is present. Kannada digits become Western digits. Compare preview with source before using in print or production.
- For the static site upload the contents of this directory, not the outer ZIP. No backend needed.

## Test
Run `node test.js` to check representative exact output strings and unsupported inputs. The tests are not a complete linguistic accuracy evaluation.
