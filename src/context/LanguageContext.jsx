import { useEffect, useState } from 'react'
import { LanguageContext, TRANSLATIONS } from './languageStore'

const LANG_STORAGE_KEY = 'citycare_lang_v1'

function loadInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    return saved === 'hi' ? 'hi' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(loadInitialLang)

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage error
    }
  }, [lang])

  const toggleLanguage = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
