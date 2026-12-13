/**
 * ═══════════════════════════════════════════════════════════════
 *  КОНФИГУРАЦИЯ САЙТА — редактируйте этот файл для смены контента
 *  Здесь только те поля, которые действительно используются на сайте.
 * ═══════════════════════════════════════════════════════════════
 */

export const siteConfig = {
  contacts: {
    // Замените на свой номер (формат: 996XXXXXXXXX без +)
    phone: '996558170757',
    phoneDisplay: '+996 558 170 757',
    address: 'Улица ЭМ-07, 1',
    addressEn: 'EM-07 Street, 1',
    addressShort: 'Боомское ущелье, трасса на Иссык-Куль',
    twoGisUrl:
      'https://2gis.kg/search/%D0%A3%D0%BB%D0%B8%D1%86%D0%B0%20%D0%AD%D0%9C-07%2C%201',
    workingHours: 'Круглосуточно',
    workingHoursEn: 'Open 24/7',
  },

  cta: {
    whatsappMessage: 'Здравствуйте! Хочу сделать заказ в кафе BOOM.',
  },

  features: {
    title: { ru: 'Почему стоит остановиться у нас', en: 'Why stop here' },
    subtitle: { ru: 'Идеальная точка отдыха для путешественников на Иссык-Куль', en: 'The perfect rest stop for travelers to Issyk-Kul' },
    items: [
      {
        icon: 'Zap',
        title: { ru: 'Быстрая подача', en: 'Fast service' },
        text: { ru: 'Готовим быстро — вы не потеряете время в дороге', en: 'We cook fast — you won\'t lose time on the road' },
      },
      {
        icon: 'Coffee',
        title: { ru: 'Уютная атмосфера', en: 'Cozy atmosphere' },
        text: { ru: 'Тёплый интерьер и вид на горы — отдохните с комфортом', en: 'Warm interior and mountain views — rest in comfort' },
      },
      {
        icon: 'MapPin',
        title: { ru: 'Удобное расположение', en: 'Convenient location' },
        text: { ru: 'Прямо на трассе — легко заехать и припарковаться', en: 'Right on the highway — easy to stop and park' },
      },
    ],
  },

  menu: {
    currency: 'сом',
  },
}

/** Ссылки, сформированные из конфига */
export const WHATSAPP_URL = `https://wa.me/${siteConfig.contacts.phone}?text=${encodeURIComponent(siteConfig.cta.whatsappMessage)}`
export const PHONE = siteConfig.contacts.phoneDisplay
export const PHONE_LINK = `tel:+${siteConfig.contacts.phone}`
