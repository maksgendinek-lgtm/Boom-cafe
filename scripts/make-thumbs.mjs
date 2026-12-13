/**
 * Генерация превью галереи: src/assets/gallery/*.webp -> thumbs/*-{500,900}.webp
 * Запуск: npm run thumbs
 * Превью коммитятся в репозиторий — без них сетка галереи грузит
 * полноразмерные фото.
 */
import sharp from 'sharp'
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const galleryDir = path.join(root, 'src/assets/gallery')
const thumbsDir = path.join(galleryDir, 'thumbs')

const kb = (n) => `${Math.round(n / 1024)} KB`

await mkdir(thumbsDir, { recursive: true })
const files = (await readdir(galleryDir)).filter((f) => /\.webp$/i.test(f))
let before = 0
let after = 0

for (const file of files) {
  const src = path.join(galleryDir, file)
  const base = path.parse(file).name
  before += (await stat(src)).size

  for (const width of [500, 900]) {
    const out = path.join(thumbsDir, `${base}-${width}.webp`)
    const info = await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(out)
    if (width === 500) after += info.size
  }
}

console.log(
  `Галерея: ${files.length} фото, оригиналы ${kb(before)}, превью 500px всего ${kb(after)}`
)
