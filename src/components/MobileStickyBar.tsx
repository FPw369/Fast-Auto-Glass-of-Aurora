import { FileText, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function MobileStickyBar() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.hero.whatsappPrefill);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.12)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2.5 text-xs font-bold text-white shadow-xs"
        >
          <Phone className="h-4 w-4" />
          <span>{t.stickyMobile.call}</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white shadow-xs"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t.stickyMobile.whatsapp}</span>
        </a>

        <a
          href="#quote"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 py-2.5 text-xs font-bold text-slate-900"
        >
          <FileText className="h-4 w-4" />
          <span>{t.stickyMobile.quote}</span>
        </a>
      </div>
    </div>
  );
}
