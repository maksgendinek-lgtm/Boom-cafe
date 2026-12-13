// Пакетное сжатие фото галереи: WebP с качеством 85%, сохранение оригинальных пропорций.
// Запуск: node scripts/compress-gallery.mjs
// Кроссплатформенно: пути считаются от корня репозитория, без cmd.exe.
import sharp from 'sharp';
import { readdir, stat, mkdir, writeFile, copyFile, rm } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const GALLERY_DIR = path.join(ROOT, 'src/assets/gallery');
const TMP_DIR = path.join(ROOT, 'tmp_gallery_compress');
const QUALITY = 85;

// Создаём временную папку
await mkdir(TMP_DIR, { recursive: true });

const files = (await readdir(GALLERY_DIR)).filter((f) =>
  /\.(jpe?g|png|webp)$/i.test(f)
);

let totalBefore = 0;
let totalAfter = 0;

try {
  const converted = [];

  for (const file of files) {
    const srcPath = path.join(GALLERY_DIR, file);
    const ext = path.extname(file).toLowerCase();
    const before = (await stat(srcPath)).size;
    totalBefore += before;

    const buffer = await sharp(srcPath)
      .rotate()
      .webp({ quality: QUALITY })
      .toBuffer();

    const outName = ext !== '.webp'
      ? file.replace(/\.(jpe?g|png)$/i, '.webp')
      : file;

    const outPath = path.join(TMP_DIR, outName);
    await writeFile(outPath, buffer);
    converted.push(outName);

    console.log(
      `${file} -> ${outName}: ${(before / 1024).toFixed(0)} KB -> ${(buffer.length / 1024).toFixed(0)} KB`
    );

    totalAfter += buffer.length;
  }

  console.log('\n=== Итог ===');
  console.log(`Файлов обработано: ${files.length}`);
  console.log(
    `Суммарный размер до: ${(totalBefore / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `Суммарный размер после: ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
  );
  console.log(
    `Экономия: ${totalBefore ? (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1) : 0}%`
  );

  // Копируем обратно в gallery
  console.log('\nКопирование файлов обратно в gallery...');
  for (const outName of converted) {
    await copyFile(path.join(TMP_DIR, outName), path.join(GALLERY_DIR, outName));
  }
} finally {
  // Удаляем временную папку даже при ошибке
  await rm(TMP_DIR, { recursive: true, force: true });
}
console.log('Готово!');
