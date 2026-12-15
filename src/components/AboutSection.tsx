import { CheckCircle2, MapPin, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-slate-50 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Meet Mario Two-Column Block */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Authentic Mario + Blue Van Photo */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/70">
              <img
                src="/images/about-fast-ag.jpg"
                alt="Fast Auto Glass mobile service van with rear windshield rack"
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover object-[center_20%]"
              />
              <div className="mt-2 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-white">
                <div>
                  <p className="text-sm font-bold">Fast Auto Glass • {BUSINESS.location}</p>
                  <p className="text-xs text-blue-300">{BUSINESS.phoneDisplay}</p>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  Se Habla Español
                </span>
              </div>
            </div>
          </div>

          {/* Copy + Highlights */}
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.about.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.about.body1}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.about.body2}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.about.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 text-sm font-semibold text-slate-800 shadow-xs"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Real Customer Feedback + Service Area */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Verified Facebook Reviews */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-slate-900">
                {t.about.reviewsTitle}
              </h3>
              <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {t.about.reviews.map((review) => (
                <blockquote
                  key={review.author}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-start gap-3">
                    <Quote className="mt-0.5 h-5 w-5 shrink-0 text-blue-600/70" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {review.quoteOriginal}
                      </p>
                      {review.quoteTranslation && (
                        <p className="mt-1 text-xs italic text-slate-600">
                          {review.quoteTranslation}
                        </p>
                      )}
                      <footer className="mt-2.5 text-xs font-semibold text-slate-500">
                        — {review.author} • {review.source}
                      </footer>
                    </div>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Service Areas Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-700">
                <MapPin className="h-5 w-5" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  {t.about.areasTitle}
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">{t.about.areasSubtitle}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {BUSINESS.serviceAreas.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/70 px-3.5 py-1.5 text-xs font-bold text-blue-900"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    {city}, IL
                  </span>
                ))}
              </div>
            </div>

            {/* Compact Snow Service Visual Proof */}
            <div className="mt-6 flex items-center gap-4 rounded-2xl bg-slate-900 p-3 text-white">
              <img
                src="/images/semi-truck-snow.jpg"
                alt="Semi-truck windshield installation in snow"
                loading="lazy"
                className="h-16 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  {t.hero.floatingBadgeTitle}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {t.hero.floatingBadgeSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
