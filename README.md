# Arabic Grammar & Vocabulary

A responsive study page with flashcards, a categorized master list, and a Sarf conjugation table generator.

## Sarf tables

The generator uses the local `sarf-main` source and its `@arabiyya/sarf` 6.1.0 chapter data. The browser reads the generated `sarf-engine-data.js` file, so table generation works without fetching the engine from a CDN.

After updating the Sarf source, regenerate the browser data with Node.js 23 or newer:

```sh
node sarf-main/build-browser-data.mjs
```

The generator supports the verb types and patterns included in the local Sarf data. Enter the three root letters separately. The page displays the small conjugation, active and passive paradigms where available, and derived noun tables.
