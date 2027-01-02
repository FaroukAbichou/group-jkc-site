/** Makes large uploads light enough for the web. Runs on the built site, so the originals in public/img stay untouched. */
import { readdirSync, statSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import sharp from 'sharp'

const FOLDER = '.output/public/img',
  WIDEST = 2200,
  HEAVY = 350_000

for (const name of readdirSync(FOLDER, { recursive: true }) as string[]) {
  const file = join(FOLDER, name),
    type = extname(name).toLowerCase()
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(type)) continue
  const before = statSync(file).size
  const image = sharp(file).rotate(),
    { width = 0 } = await image.metadata()
  if (before < HEAVY && width <= WIDEST) continue
  const sized = image.resize({ width: WIDEST, withoutEnlargement: true })
  const output = await (
    type === '.png'
      ? sized.png({ quality: 80, palette: true })
      : type === '.webp'
        ? sized.webp({ quality: 80 })
        : sized.jpeg({ quality: 80, mozjpeg: true })
  ).toBuffer()
  if (output.length >= before) continue
  writeFileSync(file, output)
  console.log(`${name}: ${Math.round(before / 1000)} KB to ${Math.round(output.length / 1000)} KB`)
}
