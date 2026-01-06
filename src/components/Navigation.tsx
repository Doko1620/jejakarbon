import { useState, useEffect } from 'react';
import { Menu, X, Leaf, Globe } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export default function Navigation() {
    const { language, setLanguage, t } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '#calculator', label: t('nav.calculator') },
        { href: '#comparison', label: 'Compare' },
        { href: '#stories', label: language === 'ms' ? 'Kisah' : 'Stories' },
        { href: '#mspo', label: t('nav.mspo') },
        { href: '#market', label: t('nav.market') },
        { href: '#community', label: t('nav.community') },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMobileMenuOpen(false);
    };

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ms' : 'en');
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${isScrolled
                ? 'bg-white/90 backdrop-blur-lg shadow-lg shadow-gray-200/50'
                : 'bg-transparent'}`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2 group">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center
              transition-all duration-300
              ${isScrolled
                                ? 'bg-emerald-100'
                                : 'bg-white/20 backdrop-blur-sm'}`}
                        >
                            <Leaf className={`w-6 h-6 transition-colors
                ${isScrolled ? 'text-emerald-600' : 'text-emerald-700'}`}
                            />
                        </div>
                        <span className={`text-xl font-serif font-bold transition-colors
              ${isScrolled ? 'text-gray-900' : 'text-gray-800'}`}
                        >
                            Jejakarbon
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200
                  ${isScrolled
                                        ? 'text-gray-600 hover:text-emerald-600 hover:bg-emerald-50'
                                        : 'text-gray-700 hover:text-emerald-700 hover:bg-white/50'}`}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Language Toggle + CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        {/* Language Toggle */}
                        <button
                            onClick={toggleLanguage}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
                transition-all duration-200
                ${isScrolled
                                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    : 'bg-white/50 text-gray-700 hover:bg-white/70'}`}
                        >
                            <Globe className="w-4 h-4" />
                            <span className={language === 'en' ? 'font-bold' : ''}>EN</span>
                            <span className="text-gray-400">|</span>
                            <span className={language === 'ms' ? 'font-bold' : ''}>BM</span>
                        </button>

                        {/* CTA Button */}
                        <button className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300
              ${isScrolled
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20'
                                : 'bg-white/90 text-emerald-700 hover:bg-white shadow-lg shadow-black/5'}`}
                        >
                            {t('nav.getStarted')}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100/50 transition-colors"
                    >
                        {isMobileMenuOpen
                            ? <X className="w-6 h-6 text-gray-700" />
                            : <Menu className="w-6 h-6 text-gray-700" />
                        }
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-xl">
                    <div className="px-4 py-4 space-y-2">
                        {/* Language Toggle Mobile */}
                        <div className="flex items-center justify-center gap-2 py-2 mb-2">
                            <button
                                onClick={() => setLanguage('en')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${language === 'en' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                            >
                                English
                            </button>
                            <button
                                onClick={() => setLanguage('ms')}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${language === 'ms' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                            >
                                Bahasa Malaysia
                            </button>
                        </div>

                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="block px-4 py-3 rounded-xl text-gray-700 font-medium
                  hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                        <button className="w-full mt-4 px-5 py-3 rounded-xl font-semibold
              bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">
                            {t('nav.getStarted')}
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
