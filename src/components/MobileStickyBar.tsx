import { FileText, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';

export function MobileStickyBar() {
  const { t } = useLanguage();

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
          href={BUSINESS.secondaryPhoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2.5 text-xs font-bold text-white shadow-xs"
        >
          <Phone className="h-4 w-4 text-sky-300" />
          <span>{t.stickyMobile.secondaryCall}</span>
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
