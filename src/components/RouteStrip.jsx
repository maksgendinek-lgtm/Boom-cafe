import { useLanguage } from '../context/LanguageContext'

export default function RouteStrip() {
  const { lang } = useLanguage()

  const cells = [
    {
      label: lang === 'ru' ? 'Трасса' : 'Highway',
      value: lang === 'ru' ? 'Бишкек — Иссык-Куль' : 'Bishkek — Issyk-Kul',
    },
    {
      label: lang === 'ru' ? 'Расстояние' : 'Distance',
      value: lang === 'ru' ? '98 км от Бишкека' : '98 km from Bishkek',
    },
    {
      label: lang === 'ru' ? 'Режим' : 'Hours',
      value: '24 / 7',
    },
  ]

  return (
    <div className="border-y border-deep-600/40 bg-deep-800/70">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-deep-600/40 px-6 sm:px-8 lg:px-12">
        {cells.map((cell) => (
          <div key={cell.label} className="px-3 py-4 first:pl-0 sm:px-6">
            <p className="text-xs uppercase tracking-[0.18em] text-terracotta sm:text-sm">
              {cell.label}
            </p>
            <p className="mt-1 font-display text-xs font-bold leading-snug text-cream sm:text-base">
              {cell.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
