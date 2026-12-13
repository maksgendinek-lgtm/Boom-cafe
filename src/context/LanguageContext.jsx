import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const LanguageContext = createContext()
const STORAGE_KEY = 'boom-lang'

const META = {
  ru: {
    title: 'BOOM CAFE — Кафе в Боомском ущелье | Трасса Бишкек-Иссык-Куль',
    description:
      'BOOM CAFE — премиальное кафе в Боомском ущелье на трассе Бишкек-Иссык-Куль. Идеальная остановка для отдыха, вкусной еды, горячего кофе и национальной кухни в самом сердце гор.',
  },
  en: {
    title: 'BOOM CAFE — Cafe in Boom Gorge | Bishkek–Issyk-Kul Highway',
    description:
      'BOOM CAFE is a cafe in Boom Gorge on the Bishkek–Issyk-Kul highway. A perfect stop for rest, good food, hot coffee and Kyrgyz cuisine in the heart of the mountains.',
  },
}

function getInitialLang() {
  if (typeof window === 'undefined') return 'ru'
  try {
    // Ссылку вида ?lang=en можно отправить другу — язык откроется сразу
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'ru' || fromUrl === 'en') return fromUrl

    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'ru' || saved === 'en') return saved
  } catch {
    /* localStorage может быть недоступен (приватный режим) */
  }
  return 'ru'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  const toggleLang = () => setLang((prev) => (prev === 'ru' ? 'en' : 'ru'))

  // Язык документа + сохранение выбора, чтобы EN не сбрасывался при перезагрузке
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = META[lang].title
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', META[lang].description)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)

      // Держим ?lang= в адресной строке, чтобы ссылкой можно было поделиться
      const url = new URL(window.location.href)
      if (lang === 'ru') url.searchParams.delete('lang')
      else url.searchParams.set('lang', lang)
      window.history.replaceState({}, '', url)
    } catch {
      /* игнорируем */
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, toggleLang }), [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
