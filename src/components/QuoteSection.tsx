import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Facebook,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

interface QuoteSectionProps {
  selectedService?: string;
}

type VehicleTypeKey = 'car' | 'suv' | 'truck' | 'classic';
type ServiceKey = 'windshield' | 'commercial' | 'regulator' | 'panoramic' | 'classic' | 'mobile';

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${BUSINESS.email}`;

export function QuoteSection({ selectedService }: QuoteSectionProps) {
  const { lang, t } = useLanguage();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleTypeKey>('car');
  const [vehicleInfo, setVehicleInfo] = useState('');
  const [service, setService] = useState<ServiceKey>('windshield');
  const [locationType, setLocationType] = useState<'mobile' | 'shop'>('mobile');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!selectedService) return;
    const validKeys: ServiceKey[] = [
      'windshield',
      'commercial',
      'regulator',
      'panoramic',
      'classic',
      'mobile',
    ];
    if (validKeys.includes(selectedService as ServiceKey)) {
      setService(selectedService as ServiceKey);
      if (selectedService === 'commercial') setVehicleType('truck');
      if (selectedService === 'classic') setVehicleType('classic');
    }
  }, [selectedService]);

  const buildFormattedMessage = () => {
    const vehicleTypeLabel = t.quote.form.vehicleTypes[vehicleType];
    const serviceLabel = t.quote.form.services[service];
    const whereLabel =
      locationType === 'mobile' ? t.quote.form.mobileOption : t.quote.form.shopOption;

    if (lang === 'es') {
      return [
        'Hola Fast Auto Glass, solicito una cotización:',
        `• Nombre: ${name.trim()}`,
        `• Teléfono: ${phone.trim()}`,
        `• Tipo de vehículo: ${vehicleTypeLabel}`,
        `• Vehículo: ${vehicleInfo.trim()}`,
        `• Servicio: ${serviceLabel}`,
        `• Modalidad: ${whereLabel}`,
        city.trim() ? `• Ciudad / Zona: ${city.trim()}` : null,
        notes.trim() ? `• Detalles: ${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Hi Fast Auto Glass, I would like a free quote:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Vehicle Type: ${vehicleTypeLabel}`,
      `• Vehicle: ${vehicleInfo.trim()}`,
      `• Service: ${serviceLabel}`,
      `• Preference: ${whereLabel}`,
      city.trim() ? `• City / ZIP: ${city.trim()}` : null,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const validate = () => {
    if (!name.trim() || !phone.trim() || !vehicleInfo.trim()) {
      setError(t.quote.form.validationError);
      return false;
    }
    setError(null);
    return true;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (honeypot) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Quote Request: ${vehicleInfo.trim()} (${name.trim()})`,
          _template: 'table',
          _captcha: 'false',
          Name: name.trim(),
          Phone: phone.trim(),
          'Vehicle Type': t.quote.form.vehicleTypes[vehicleType],
          Vehicle: vehicleInfo.trim(),
          Service: t.quote.form.services[service],
          Preference:
            locationType === 'mobile' ? t.quote.form.mobileOption : t.quote.form.shopOption,
          'City / ZIP': city.trim() || 'Not provided',
          Notes: notes.trim() || 'None',
          Language: lang === 'es' ? 'Español' : 'English',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (!response.ok || (data && (data.success === 'false' || data.success === false))) {
        throw new Error(data?.message || t.quote.form.submitError);
      }

      setIsSubmitted(true);
    } catch (err) {
      const msg = err instanceof Error && err.message ? err.message : t.quote.form.submitError;
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSubmit = () => {
    if (!validate()) return;
    const msg = buildFormattedMessage();
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!validate()) return;
    const msg = buildFormattedMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard fallback not required
    }
  };

  const previewMessage = isSubmitted ? buildFormattedMessage() : null;

  const directWhatsApp = buildWhatsAppUrl(t.hero.whatsappPrefill);

  return (
    <section id="quote" className="bg-white py-16 sm:py-22 border-t border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700">
            {t.quote.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.quote.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl bg-[#0B1528] p-6 text-white shadow-lg sm:p-7">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-sm">
                  <img
                    src="/images/logo.png"
                    alt="Fast Auto Glass"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold leading-tight">{t.quote.directTitle}</h3>
                </div>
              </div>
              <p className="text-sm text-slate-300">{t.quote.directSubtitle}</p>

              <div className="mt-6 space-y-3">
                {/* Call Mario */}
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl bg-blue-600 p-4 transition hover:bg-blue-500"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-blue-100">
                      {t.quote.callLabel}
                    </p>
                    <p className="text-lg font-extrabold tracking-tight">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>

                {/* WhatsApp Mario */}
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-emerald-600 p-4 transition hover:bg-emerald-500"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold">{t.quote.whatsappLabel}</p>
                    <p className="text-xs text-emerald-100">{t.quote.whatsappSub}</p>
                  </div>
                </a>
              </div>

              {/* Secondary Info Rows */}
              <div className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-sm">
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-start gap-3 text-slate-300 hover:text-white transition"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      {t.quote.emailLabel}
                    </p>
                    <p className="font-semibold text-white">{BUSINESS.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      {t.quote.locationLabel}
                    </p>
                    <p className="font-semibold text-white">{t.quote.locationValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      {t.quote.hoursLabel}
                    </p>
                    <p className="font-semibold text-white">{t.quote.hoursValue}</p>
                  </div>
                </div>

                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-300 hover:text-white transition"
                >
                  <Facebook className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-400">
                      {t.quote.facebookLabel}
                    </p>
                    <p className="font-semibold text-sky-300 underline-offset-2 hover:underline">
                      facebook.com/fastautoglass1066
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Quick Quote Builder Form */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8 lg:col-span-7">
            <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
              {/* Honeypot spam trap */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-bold text-slate-800"
                  >
                    {t.quote.form.nameLabel}
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.quote.form.namePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-bold text-slate-800"
                  >
                    {t.quote.form.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.quote.form.phonePlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              {/* Vehicle Type Chips */}
              <div>
                <span className="block text-sm font-bold text-slate-800">
                  {t.quote.form.vehicleTypeLabel}
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(Object.keys(t.quote.form.vehicleTypes) as VehicleTypeKey[]).map(
                    (key) => {
                      const active = vehicleType === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setVehicleType(key)}
                          className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                            active
                              ? 'border-blue-700 bg-blue-700 text-white shadow-xs'
                              : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                          }`}
                        >
                          {t.quote.form.vehicleTypes[key]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-vehicle"
                    className="block text-sm font-bold text-slate-800"
                  >
                    {t.quote.form.vehicleInfoLabel}
                  </label>
                  <input
                    id="quote-vehicle"
                    type="text"
                    required
                    value={vehicleInfo}
                    onChange={(e) => setVehicleInfo(e.target.value)}
                    placeholder={t.quote.form.vehicleInfoPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-bold text-slate-800"
                  >
                    {t.quote.form.serviceLabel}
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value as ServiceKey)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    {(Object.keys(t.quote.form.services) as ServiceKey[]).map((key) => (
                      <option key={key} value={key}>
                        {t.quote.form.services[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Mobile vs Shop + City */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-sm font-bold text-slate-800">
                    {t.quote.form.locationTypeLabel}
                  </span>
                  <div className="mt-1.5 grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => setLocationType('mobile')}
                      className={`rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition cursor-pointer ${
                        locationType === 'mobile'
                          ? 'border-blue-700 bg-blue-50 text-blue-900 ring-1 ring-blue-700'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {t.quote.form.mobileOption}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLocationType('shop')}
                      className={`rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition cursor-pointer ${
                        locationType === 'shop'
                          ? 'border-blue-700 bg-blue-50 text-blue-900 ring-1 ring-blue-700'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400'
                      }`}
                    >
                      {t.quote.form.shopOption}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-city"
                    className="block text-sm font-bold text-slate-800"
                  >
                    {t.quote.form.cityLabel}
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t.quote.form.cityPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-sm font-bold text-slate-800"
                >
                  {t.quote.form.notesLabel}
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.quote.form.notesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                >
                  {error}
                </p>
              )}

              {/* Submit Actions */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800 disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{t.quote.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{t.quote.form.sendQuote}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.quote.form.sendWhatsapp}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">{t.quote.form.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{t.quote.form.copySummary}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Confirmation Preview */}
              {previewMessage && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 animate-fade-in">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <p className="text-sm font-extrabold">{t.quote.form.readyTitle}</p>
                  </div>
                  <p className="mt-1 text-xs text-emerald-800">
                    {t.quote.form.readyDesc}
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-white p-3 font-sans text-xs text-slate-700 border border-emerald-100">
                    {previewMessage}
                  </pre>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
