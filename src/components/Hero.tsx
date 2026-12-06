import { ArrowRight, CheckCircle2, CloudSnow, MessageCircle, Phone, ShieldCheck, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function Hero() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.hero.whatsappPrefill);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1528] text-white"
    >
      {/* Subtle geometric radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 20%, rgba(37, 99, 235, 0.45), transparent 45%), radial-gradient(circle at 82% 80%, rgba(14, 165, 233, 0.25), transparent 40%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              {t.hero.headlineStart}{' '}
              <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-sky-200 bg-clip-text text-transparent">
                {t.hero.headlineAccent}
              </span>{' '}
              {t.hero.headlineEnd}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-500"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>{t.hero.ctaCall}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{t.hero.ctaWhatsapp}</span>
              </a>

              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-sky-300">
                  <Truck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.hero.trust1Title}</p>
                  <p className="text-xs text-slate-400">{t.hero.trust1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-sky-300">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.hero.trust2Title}</p>
                  <p className="text-xs text-slate-400">{t.hero.trust2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-sky-300">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.hero.trust3Title}</p>
                  <p className="text-xs text-slate-400">{t.hero.trust3Desc}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Authentic Photo Showcase */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main Showcase Photo: Jeep Trackhawk + Branded Mobile Van */}
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl shadow-black/50">
                <img
                  src="/images/trackhawk-finished.jpg"
                  alt="2019 Jeep Grand Cherokee Trackhawk windshield installation next to Fast Auto Glass mobile service van"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Floating All-Weather Badge */}
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-white/15 bg-slate-900/95 p-3.5 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 sm:max-w-xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-inner">
                  <CloudSnow className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.hero.floatingBadgeTitle}</p>
                  <p className="text-xs text-slate-300">{t.hero.floatingBadgeSub}</p>
                </div>
              </div>

              {/* Small Inset Action Thumbnail (Desktop) */}
              <div className="hidden overflow-hidden rounded-xl border-2 border-white/25 bg-slate-900 shadow-xl sm:block sm:absolute sm:-right-3 sm:-top-5 sm:w-36">
                <img
                  src="/images/hero-golf-r.jpg"
                  alt="Fast Auto Glass technician preparing a VW Golf R windshield"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
