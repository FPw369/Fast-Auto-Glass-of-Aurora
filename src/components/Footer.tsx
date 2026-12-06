import { Facebook, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { lang, setLang, t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.hero.whatsappPrefill);

  return (
    <footer className="bg-[#0B1528] text-slate-300 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <BrandLogo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {t.footer.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-200">
              {t.footer.seHabla}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-white transition">
                  {t.nav.quote}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 font-bold text-white hover:text-sky-300 transition"
                >
                  <Phone className="h-4 w-4 text-sky-400" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp: +1 331-454-1670</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition"
                >
                  <Facebook className="h-4 w-4 text-blue-400" />
                  <span>facebook.com/fastautoglass1066</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>

          <div className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`font-semibold cursor-pointer ${
                lang === 'en' ? 'text-white underline' : 'hover:text-white'
              }`}
            >
              English
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`font-semibold cursor-pointer ${
                lang === 'es' ? 'text-white underline' : 'hover:text-white'
              }`}
            >
              Español
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
