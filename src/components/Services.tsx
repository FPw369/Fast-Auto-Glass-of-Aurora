import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {t.services.subtitle}
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  style={{ objectPosition: service.imagePosition }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {service.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 transition hover:text-blue-900 cursor-pointer self-start"
                >
                  <span>{t.services.requestQuote}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Simple 3-Step Process Strip */}
        <div className="mt-16 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/90 via-white to-sky-50/70 p-6 sm:p-10">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
              {t.howItWorks.eyebrow}
            </p>
            <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.howItWorks.title}
            </h3>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white bg-white/90 p-5 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-xs font-extrabold text-white">
                  {step.num}
                </span>
                <h4 className="mt-4 text-base font-bold text-slate-900">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
