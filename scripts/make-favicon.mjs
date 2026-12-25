/**
 * Генерация фавиконок из public/favicon.svg (жёлтая B на чёрном фоне):
 * public/favicon-48.png и public/favicon.ico (PNG внутри ICO, 32 и 48 px).
 * Запуск: npm run favicon
 * Готовые файлы коммитятся в репозиторий — Google и браузеры надёжнее
 * подхватывают PNG/ICO, чем SVG с текстом.
 */
import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const publicDir = path.join(root, 'public')
const svg = await readFile(path.join(publicDir, 'favicon.svg'))

const png48 = await sharp(svg).resize(48, 48).png().toBuffer()
await writeFile(path.join(publicDir, 'favicon-48.png'), png48)

const png32 = await sharp(svg).resize(32, 32).png().toBuffer()
const entries = [
  { size: 32, png: png32 },
  { size: 48, png: png48 },
]
const headerSize = 6
const entrySize = 16
const directorySize = headerSize + entries.length * entrySize

const header = Buffer.alloc(headerSize)
header.writeUInt16LE(0, 0) // reserved
header.writeUInt16LE(1, 2) // type: ICO
header.writeUInt16LE(entries.length, 4)

let offset = directorySize
const directory = []
for (const { size, png } of entries) {
  const entry = Buffer.alloc(entrySize)
  entry.writeUInt8(size >= 256 ? 0 : size, 0) // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1) // height
  entry.writeUInt8(0, 2) // palette colors
  entry.writeUInt8(0, 3) // reserved
  entry.writeUInt16LE(1, 4) // color planes
  entry.writeUInt16LE(32, 6) // bits per pixel
  entry.writeUInt32LE(png.length, 8) // image size
  entry.writeUInt32LE(offset, 12) // image offset
  directory.push(entry)
  offset += png.length
}

const ico = Buffer.concat([header, ...directory, ...entries.map((e) => e.png)])
await writeFile(path.join(publicDir, 'favicon.ico'), ico)

console.log(
  `Фавиконки готовы: favicon-48.png (${png48.length} B), favicon.ico (${ico.length} B)`,
)
