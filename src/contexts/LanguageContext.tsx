import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import en from '../translations/en.json';
import ms from '../translations/ms.json';

type Language = 'en' | 'ms';
type TranslationStrings = typeof en;

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, TranslationStrings> = { en, ms };

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>(() => {
        // Check localStorage first
        const saved = localStorage.getItem('jejakarbon_language');
        if (saved === 'en' || saved === 'ms') return saved;
        // Check browser language
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('ms') || browserLang.includes('malay')) return 'ms';
        return 'en';
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('jejakarbon_language', lang);
    };

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: string): string => {
        const keys = key.split('.');
        let value: unknown = translations[language];

        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = (value as Record<string, unknown>)[k];
            } else {
                console.warn(`Translation missing: ${key}`);
                return key;
            }
        }

        return typeof value === 'string' ? value : key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    return context;
}

export default LanguageContext;
