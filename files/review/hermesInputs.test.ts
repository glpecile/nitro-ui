import { expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dir, '..')
const cli = join(root, 'packages/nitro-ui-cli')
const source = join(cli, 'src/prebuilt.ts')
const cmakeLists = join(root, 'packages/nitro-ui-runtime/android/CMakeLists.txt')
const hermesCmake = join(root, 'packages/nitro-ui-runtime/android/cmake/Hermes.cmake')

if (existsSync(source) === false) {
  test('base revision has no prebuilt versioning', () => {
    console.log('OBSERVED: src/prebuilt.ts absent at this revision')
    expect(existsSync(source)).toBe(false)
  })
} else {
  test('hermes-android version ignores runtime CMakeLists.txt edits that configure Hermes', async () => {
    const { prebuiltVersion } = await import(source)
    const h0 = await prebuiltVersion('hermes-android', cli)
    const l0 = await prebuiltVersion('libraries-android', cli)
    const original = await readFile(cmakeLists, 'utf8')
    expect(original).toContain('include(cmake/Hermes.cmake)')
    let h1: string | undefined
    let l1: string | undefined
    try {
      await writeFile(cmakeLists, original.replace('include(cmake/Hermes.cmake)', 'add_compile_options(-fno-plt)\ninclude(cmake/Hermes.cmake)'))
      h1 = await prebuiltVersion('hermes-android', cli)
      l1 = await prebuiltVersion('libraries-android', cli)
    } finally {
      await writeFile(cmakeLists, original)
    }
    const hOriginal = await readFile(hermesCmake, 'utf8')
    let h2: string | undefined
    try {
      await writeFile(hermesCmake, hOriginal + '# control edit\n')
      h2 = await prebuiltVersion('hermes-android', cli)
    } finally {
      await writeFile(hermesCmake, hOriginal)
    }
    const h3 = await prebuiltVersion('hermes-android', cli)
    console.log(`OBSERVED baseline hermes-android=${h0} libraries-android=${l0}`)
    console.log(`OBSERVED after CMakeLists.txt edit above the Hermes include: hermes-android=${h1} libraries-android=${l1}`)
    console.log(`OBSERVED control Hermes.cmake edit: hermes-android=${h2}; restored hermes-android=${h3}`)
    expect(h0).toMatch(/^[0-9a-f]{16}$/)
    expect(l1).not.toBe(l0)
    expect(h2).not.toBe(h0)
    expect(h3).toBe(h0)
    expect(h1).toBe(h0)
  })
}
