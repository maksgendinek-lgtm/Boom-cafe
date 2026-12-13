import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Header from './components/Header'
import Hero from './components/Hero'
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[#6D0C0E] focus:bg-[#FAF8F5] focus:px-4 focus:py-2 focus:text-xs focus:text-[#2B2B2B]"
      >
        {lang === 'ru' ? 'Перейти к содержимому' : 'Skip to content'}
      </a>

      {/* Premium multi-layer animated background */}
      <PremiumBackground />

      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <SectionWave fill="#1a0a0a" />
        <About />
        <Features />
        <MenuSection />
        <SectionWave fill="#1a0a0a" flip />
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
