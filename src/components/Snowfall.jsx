import { useMemo } from 'react'

/**
 * Лёгкий снегопад на всю страницу (фиксированный слой поверх фона,
 * под шапкой и всплывающими окнами). На телефоне снежинок меньше,
 * при reduced-motion анимация отключается глобальным правилом в index.css.
 */
export default function Snowfall() {
  const flakes = useMemo(() => {
    const count = window.innerWidth < 640 ? 22 : 36
    return Array.from({ length: count }, (_, i) => {
      const duration = 9 + Math.random() * 8
      return {
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 3.5,
        opacity: 0.3 + Math.random() * 0.35,
        duration,
        delay: -Math.random() * duration,
      }
    })
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake absolute -top-3 rounded-full bg-white"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
