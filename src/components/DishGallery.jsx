import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Tilt from './Tilt'
import {
  fadeInUp,
  staggerContainerFast,
  viewportOnce,
  lockScroll,
  unlockScroll,
} from '../utils/motion'
import { useLanguage } from '../context/LanguageContext'

/* Полноразмерные фото и превью импортируются eagerly:
 * URL попадают в бандл сразу — отдельных JS-чанков на каждое фото
 * и ожидания Promise.all по 49 запросам больше нет, а <img loading="lazy">
 * по-прежнему грузит картинки только по мере приближения к галерее. */
const fullModules = import.meta.glob('../assets/gallery/*.webp', {
  eager: true,
  import: 'default',
})
const thumbModules = import.meta.glob('../assets/gallery/thumbs/*.webp', {
  eager: true,
  import: 'default',
})

const fileName = (p) => p.split('/').pop()

const fullByKey = {}
for (const [p, url] of Object.entries(fullModules)) {
  fullByKey[fileName(p).replace(/\.webp$/, '')] = url
}

const thumbsByKey = {}
for (const [p, url] of Object.entries(thumbModules)) {
  const match = fileName(p).match(/^(.+)-(\d+)\.webp$/)
  if (!match) continue
  const [, key, width] = match
  thumbsByKey[key] = thumbsByKey[key] || {}
  thumbsByKey[key][width] = url
}

const galleryItems = Object.keys(fullByKey)
  .sort()
  .map((key) => ({
    key,
    full: fullByKey[key],
    w500: thumbsByKey[key]?.['500'],
    w900: thumbsByKey[key]?.['900'],
  }))

export default function DishGallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const { lang } = useLanguage()

  const isOpen = activeIndex !== null

  const close = useCallback(() => setActiveIndex(null), [])

  const open = useCallback((index, event) => {
    triggerRef.current = event?.currentTarget ?? null
    setActiveIndex(index)
  }, [])

  const go = useCallback((delta) => {
    setActiveIndex((index) =>
      index === null ? null : (index + delta + galleryItems.length) % galleryItems.length
    )
  }, [])

  // Блокировка скролла (через Lenis) + клавиатура, пока открыт лайтбокс
  useEffect(() => {
    if (!isOpen) return

    const trigger = triggerRef.current
    lockScroll()
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        close()
      } else if (e.key === 'ArrowRight') {
        go(1)
      } else if (e.key === 'ArrowLeft') {
        go(-1)
      } else if (e.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        )
        if (!focusables?.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
      trigger?.focus?.()
    }
  }, [isOpen, close, go])

  const active = isOpen ? galleryItems[activeIndex] : null

  return (
    <section id="gallery" className="bg-[#141E1A] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUp}
        >
          <div className="mb-4 flex items-center justify-center gap-3 text-sm font-medium uppercase tracking-widest text-[#C4AC7E]">
            <span>04</span>
            <span aria-hidden="true" className="h-px w-10 bg-[#C4AC7E]/60" />
            {lang === 'ru' ? 'Галерея' : 'Gallery'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#FAF8F5] mb-4">
            {lang === 'ru' ? 'Наши блюда' : 'Our dishes'}
          </h2>
          <div className="mx-auto mb-12 flex items-center justify-center gap-2">
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-[#C4AC7E]" />
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C4AC7E]" />
            <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-[#C4AC7E] to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainerFast}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {galleryItems.map((item, i) => (
            <motion.div key={item.key} variants={fadeInUp}>
              <Tilt max={6}>
                <motion.button
                  type="button"
                  data-cursor
                  onClick={(e) => open(i, e)}
                  aria-label={`${lang === 'ru' ? 'Открыть фото' : 'Open photo'} ${i + 1}`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="group relative block w-full overflow-hidden rounded-xl aspect-square focus:outline-none focus:ring-2 focus:ring-[#C4AC7E]"
                >
                  <img
                    src={item.w900 || item.full}
                    srcSet={[
                      item.w500 && `${item.w500} 500w`,
                      item.w900 && `${item.w900} 900w`,
                      `${item.full} 1100w`,
                    ]
                      .filter(Boolean)
                      .join(', ')}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-3 rounded bg-black/45 px-2 py-0.5 font-mono text-xs tracking-[0.14em] text-[#F3EEE5]"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </motion.button>
              </Tilt>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Лайтбокс */}
      <AnimatePresence>
        {isOpen && active && (
          <motion.div
            ref={dialogRef}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ru' ? 'Просмотр фото' : 'Photo viewer'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={lang === 'ru' ? 'Закрыть' : 'Close'}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center rounded-full bg-[#8C2B36] text-[#FAF8F5] text-2xl leading-none"
            >
              ×
            </motion.button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              aria-label={lang === 'ru' ? 'Предыдущее фото' : 'Previous photo'}
              className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#8C2B36]/90 text-[#FAF8F5] transition-colors hover:bg-[#A83A46]"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              aria-label={lang === 'ru' ? 'Следующее фото' : 'Next photo'}
              className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#8C2B36]/90 text-[#FAF8F5] transition-colors hover:bg-[#A83A46]"
            >
              <ChevronRight size={24} />
            </button>

            <motion.img
              key={active.key}
              src={active.full}
              alt={`${lang === 'ru' ? 'Блюдо' : 'Dish'} ${activeIndex + 1}`}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-full max-h-[90vh] rounded-xl object-contain shadow-2xl"
            />

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-sm tracking-[0.16em] text-[#FAF8F5]/70">
              {String(activeIndex + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
