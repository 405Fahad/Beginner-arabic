import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { registerHooks, stripTypeScriptTypes } from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))

registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      if (!specifier.startsWith('.')) throw error
      for (const candidate of [`${specifier}.ts`, `${specifier}/index.ts`]) {
        try {
          return nextResolve(candidate, context)
        } catch {
          // Continue to the next local TypeScript path.
        }
      }
      throw error
    }
  },
  load(url, context, nextLoad) {
    if (!url.endsWith('.ts')) return nextLoad(url, context)
    const source = readFileSync(fileURLToPath(url), 'utf8')
    return {
      format: 'module',
      source: stripTypeScriptTypes(source, { mode: 'strip' }),
      shortCircuit: true,
    }
  },
})

const { sarf } = await import('./index.ts')
const chapters = Object.fromEntries(
  [...sarf].map(([type, typeChapters]) => [type, Object.fromEntries(typeChapters)]),
)
const output = `// Generated from the local @arabiyya/sarf source. Rebuild with: node sarf-main/build-browser-data.mjs\nwindow.sarfEngineData = ${JSON.stringify(chapters)};\n`
writeFileSync(resolve(here, '../sarf-engine-data.js'), output)
console.log(`Wrote browser Sarf data (${Buffer.byteLength(output)} bytes).`)
