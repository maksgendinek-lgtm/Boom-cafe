import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Header from './components/Header'
import Hero from './components/Hero'
import RouteStrip from './components/RouteStrip'
import About from './components/About'
import Features from './components/Features'
import MenuSection from './components/MenuSection'
import DishGallery from './components/DishGallery'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import SectionWave from './components/SectionWave'
import PremiumBackground from './components/PremiumBackground'
import Snowfall from './components/Snowfall'
import PrivacyPage from './pages/PrivacyPage'
import { useLenis } from './utils/motion'

function AppContent() {
  useLenis()
  const { lang } = useLanguage()

  /* Простой hash-роутинг: страница политики открывается по #/privacy */
  const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  if (route.startsWith('#/privacy')) {
    return <PrivacyPage />
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[#8C2B36] focus:bg-[#F4F6F5] focus:px-4 focus:py-2 focus:text-xs focus:text-[#22302A]"
      >
        {lang === 'ru' ? 'Перейти к содержимому' : 'Skip to content'}
      </a>

      {/* Premium multi-layer animated background */}
      <PremiumBackground />
      <Snowfall />

      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <SectionWave fill="#141E1A" />
        <RouteStrip />
        <About />
        <Features />
        <MenuSection />
        <SectionWave fill="#141E1A" flip />
        <DishGallery />
        <Contacts />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </MotionConfig>
  )
}
