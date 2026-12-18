import { useState, useEffect } from 'react';
import {
  Landmark,
  Gift,
  Scale,
  FileSignature,
  Building2,
  Store,
  Shield,
  HeartHandshake,
  Stamp,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  ArrowDown,
  UserRound,
  ArrowUp,
} from 'lucide-react';
import {
  CONTENT,
  OFFICE_CONFIG,
  type Language,
  type ServiceIconKey,
} from './data/content';
import { Header } from './components/Header';
import { NotaryEmblem } from './components/NotaryEmblem';
import { DocumentChecklist } from './components/DocumentChecklist';
import { AppointmentForm } from './components/AppointmentForm';
import { FloatingActions } from './components/FloatingActions';

const HERO_IMAGE = '/src/assets/images/hero_notary_office_1797625683478.jpg';
const DOSSIER_IMAGE = '/src/assets/images/about_legal_dossier_1797625685551.jpg';

function ServiceIcon({ name, className }: { name: ServiceIconKey; className?: string }) {
  const props = { className: className ?? 'w-5 h-5', strokeWidth: 1.6, 'aria-hidden': true as const };
  switch (name) {
    case 'landmark':
      return <Landmark {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'fileSignature':
      return <FileSignature {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'store':
      return <Store {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'heartHandshake':
      return <HeartHandshake {...props} />;
    case 'stamp':
      return <Stamp {...props} />;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('real-estate-sale');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [dossierImgFailed, setDossierImgFailed] = useState(false);

  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = content.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', content.meta.description);
    }
  }, [lang, content.meta.title, content.meta.description]);

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'));

  const handleOpenChecklistForService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    document.getElementById('documents')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProceedToAppointment = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  const hasPhone = Boolean(OFFICE_CONFIG.phoneHref.trim());
  const hasWhatsapp = Boolean(OFFICE_CONFIG.whatsappNumberRaw.trim());
  const hasEmail = Boolean(OFFICE_CONFIG.emailAddress.trim());

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#f8f6f1] text-[#18212b]">
      <Header lang={lang} content={content} onToggleLang={toggleLang} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative bg-[#102033] text-[#fcfbf8] overflow-hidden">
          {!heroImgFailed && (
            <img
              src={HERO_IMAGE}
              alt={content.hero.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0b1624]/85 via-[#102033]/80 to-[#0b1624]/92"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-16 md:pt-28 md:pb-24">
            <div className="max-w-3xl animate-rise">
              <div className="flex items-center gap-3 mb-6">
                <NotaryEmblem className="w-9 h-9 text-[#d9be85] shrink-0" />
                <p className="text-xs md:text-sm font-medium text-[#d9be85]">
                  {content.hero.kicker}
                </p>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#fcfbf8] leading-[1.15]">
                {content.hero.headline}
              </h1>

              <p className="mt-5 font-display text-xl sm:text-2xl md:text-[28px] text-[#e8d6ae] leading-snug">
                {content.hero.subline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center h-12 px-7 text-sm font-semibold text-[#102033] bg-[#d9be85] hover:bg-[#e3cca0] transition-colors whitespace-nowrap"
                >
                  {content.hero.primaryCta}
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-medium text-[#fcfbf8] border border-[#fcfbf8]/30 hover:border-[#d9be85] hover:text-[#d9be85] transition-colors whitespace-nowrap"
                >
                  <span>{content.hero.secondaryCta}</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Operational Ribbon */}
          <div className="relative border-t border-[#fcfbf8]/15 bg-[#0b1624]/80">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 grid sm:grid-cols-3 gap-5 md:gap-8 text-sm">
              <div>
                <p className="text-xs text-[#d9be85] mb-1">
                  {content.hero.operationalBar.locationLabel}
                </p>
                <p className="text-[#e6ebf1] tabular-nums">
                  {content.hero.operationalBar.locationValue}
                </p>
              </div>
              <div className="sm:border-s sm:border-[#fcfbf8]/15 sm:ps-8">
                <p className="text-xs text-[#d9be85] mb-1">
                  {content.hero.operationalBar.jurisdictionLabel}
                </p>
                <p className="text-[#e6ebf1]">{content.hero.operationalBar.jurisdictionValue}</p>
              </div>
              <div className="sm:border-s sm:border-[#fcfbf8]/15 sm:ps-8">
                <p className="text-xs text-[#d9be85] mb-1">
                  {content.hero.operationalBar.hoursLabel}
                </p>
                <p className="text-[#e6ebf1] tabular-nums">
                  {content.hero.operationalBar.hoursValue}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT THE OFFICE */}
        <section id="about" className="py-20 md:py-24 bg-[#fcfbf8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Narrative Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#6f5524] mb-3">
                    {content.about.kicker}
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-[#102033] leading-tight">
                    {content.about.heading}
                  </h2>
                </div>

                <div className="space-y-4 text-base text-[#3c4755] leading-[1.8] max-w-2xl">
                  <p>{content.about.roleParagraph1}</p>
                  <p>{content.about.roleParagraph2}</p>
                </div>

                {/* Marked Bio Placeholder */}
                <div className="pt-4 border-t border-[#e5dfd2]">
                  <h3 className="text-sm font-semibold text-[#102033] mb-2">
                    {content.about.bioHeading}
                  </h3>
                  <p className="text-sm text-[#5d6877] leading-relaxed bg-[#f4f0e7] border border-dashed border-[#c9c0ad] p-4">
                    {content.placeholders.bioPlaceholder}
                  </p>
                </div>

                {/* Deontological Principles */}
                <div className="pt-6 border-t border-[#e5dfd2]">
                  <h3 className="text-sm font-semibold text-[#102033] mb-5">
                    {content.about.principlesHeading}
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-6">
                    {content.about.principles.map((p, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#6f5524] tabular-nums">
                          0{idx + 1}.
                        </p>
                        <h4 className="font-display text-lg font-bold text-[#102033]">
                          {p.title}
                        </h4>
                        <p className="text-sm text-[#4a5565] leading-relaxed">{p.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Column: Photo Placeholder + Dossier Editorial Image */}
              <div className="lg:col-span-5 space-y-6">
                {/* Explicit Placeholder for Notary Portrait */}
                <div className="border border-dashed border-[#c2b8a3] bg-[#f4f0e7] p-8 flex flex-col items-center justify-center text-center min-h-[240px]">
                  <div className="w-16 h-16 border border-[#c2b8a3] bg-white flex items-center justify-center mb-4">
                    <UserRound className="w-8 h-8 text-[#87682e]" strokeWidth={1.3} aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-[#102033]">
                    {content.placeholders.photoLabel}
                  </p>
                  <p className="mt-1.5 text-xs text-[#5d6877]">
                    {content.placeholders.photoCaption}
                  </p>
                </div>

                {/* Generated Legal Dossier Still Life */}
                <figure>
                  <div className="aspect-[4/3] w-full bg-[#102033] overflow-hidden border border-[#dfd9cc]">
                    {!dossierImgFailed ? (
                      <img
                        src={DOSSIER_IMAGE}
                        alt={content.about.dossierImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setDossierImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#d9be85]">
                        <NotaryEmblem className="w-14 h-14" />
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-xs text-[#5d6877]">
                    {content.about.dossierCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES */}
        <section id="services" className="py-20 md:py-24 bg-[#f8f6f1] border-t border-[#e5dfd2]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl pb-12">
              <p className="text-xs font-semibold text-[#6f5524] mb-3">
                {content.services.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#102033] leading-tight">
                {content.services.heading}
              </h2>
              <p className="mt-4 text-base text-[#3c4755] leading-relaxed">
                {content.services.intro}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.services.items.map((service) => (
                <article
                  key={service.id}
                  className="bg-white border border-[#dfd9cc] p-6 md:p-7 flex flex-col justify-between transition-colors hover:border-[#b59d6c]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#f4f0e7] text-[#6f5524]">
                        <ServiceIcon name={service.icon} className="w-5 h-5" />
                      </span>
                      <span className="text-xs font-semibold text-[#5d6877] tabular-nums">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#102033] leading-snug mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#3c4755] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#efebe2]">
                    <button
                      type="button"
                      onClick={() => handleOpenChecklistForService(service.id)}
                      className="text-xs font-semibold text-[#6f5524] hover:text-[#102033] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      {content.services.docsLinkLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS (4 STEPS) */}
        <section id="procedure" className="py-20 md:py-24 bg-[#102033] text-[#fcfbf8]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl pb-12 border-b border-[#fcfbf8]/15">
              <p className="text-xs font-semibold text-[#d9be85] mb-3">
                {content.procedure.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#fcfbf8] leading-tight">
                {content.procedure.heading}
              </h2>
              <p className="mt-4 text-base text-[#cfd8e3] leading-relaxed">
                {content.procedure.intro}
              </p>
            </div>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.procedure.steps.map((step) => (
                <div key={step.number} className="space-y-3">
                  <p className="font-display text-3xl font-bold text-[#d9be85] tabular-nums">
                    {step.number}
                  </p>
                  <div className="h-[1px] w-12 bg-[#d9be85]/60" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#fcfbf8] pt-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#cfd8e3] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE REQUIRED DOCUMENTS CHECKLIST & FAQ ACCORDION */}
        <DocumentChecklist
          content={content}
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
          onProceedToAppointment={handleProceedToAppointment}
        />

        {/* 6. APPOINTMENT REQUEST FORM WITH SECURE PRE-SUBMISSION */}
        <AppointmentForm
          content={content}
          preselectedServiceId={selectedServiceId}
        />

        {/* 7. CONTACT & EMBEDDED GOOGLE MAP */}
        <section id="contact" className="py-20 md:py-24 bg-[#fcfbf8] border-t border-[#e5dfd2]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl pb-12">
              <p className="text-xs font-semibold text-[#6f5524] mb-3">
                {content.contact.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#102033] leading-tight">
                {content.contact.heading}
              </h2>
              <p className="mt-4 text-base text-[#3c4755] leading-relaxed">
                {content.contact.intro}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Details List */}
              <div className="lg:col-span-5 bg-white border border-[#dfd9cc] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <dl className="divide-y divide-[#efebe2]">
                  <div className="pb-4 flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#87682e] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#5d6877] mb-1">
                        {content.contact.addressLabel}
                      </dt>
                      <dd className="text-sm text-[#102033] leading-relaxed">
                        {content.placeholders.address}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#87682e] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#5d6877] mb-1">
                        {content.contact.phoneLabel}
                      </dt>
                      <dd className="text-sm text-[#102033] tabular-nums">
                        {hasPhone ? (
                          <a href={`tel:${OFFICE_CONFIG.phoneHref}`} className="hover:underline">
                            {OFFICE_CONFIG.phoneHref}
                          </a>
                        ) : (
                          content.placeholders.phone
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <MessageCircle
                      className="w-5 h-5 text-[#87682e] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#5d6877] mb-1">
                        {content.contact.whatsappLabel}
                      </dt>
                      <dd className="text-sm text-[#102033] tabular-nums">
                        {hasWhatsapp ? (
                          <a
                            href={`https://wa.me/${OFFICE_CONFIG.whatsappNumberRaw}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            +{OFFICE_CONFIG.whatsappNumberRaw}
                          </a>
                        ) : (
                          content.placeholders.whatsapp
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#87682e] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#5d6877] mb-1">
                        {content.contact.emailLabel}
                      </dt>
                      <dd className="text-sm text-[#102033]">
                        {hasEmail ? (
                          <a href={`mailto:${OFFICE_CONFIG.emailAddress}`} className="hover:underline">
                            {OFFICE_CONFIG.emailAddress}
                          </a>
                        ) : (
                          content.placeholders.email
                        )}
                      </dd>
                    </div>
                  </div>

                  <div className="pt-4 flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#87682e] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-[#5d6877] mb-1">
                        {content.contact.hoursLabel}
                      </dt>
                      <dd className="text-sm text-[#102033] leading-relaxed">
                        {content.placeholders.hours}
                      </dd>
                      <dd className="mt-1 text-xs text-[#5d6877]">
                        {content.placeholders.hoursNote}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-4 border-t border-[#efebe2] flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-xs text-[#5d6877] tabular-nums">
                    {content.contact.coordsLabel}: {OFFICE_CONFIG.latitude},{' '}
                    {OFFICE_CONFIG.longitude}
                  </span>
                  <a
                    href={OFFICE_CONFIG.mapsShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#102033] hover:text-[#6f5524] underline underline-offset-4 transition-colors"
                  >
                    <span>{content.contact.openMapCta}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="lg:col-span-7 min-h-[360px] lg:min-h-[440px] bg-[#efebe2] border border-[#dfd9cc] overflow-hidden">
                <iframe
                  title={content.contact.mapTitle}
                  src={OFFICE_CONFIG.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-[#0b1624] text-[#d6dde6] border-t border-[#1e334d]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-[#fcfbf8]/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <NotaryEmblem className="w-8 h-8 text-[#d9be85] shrink-0" />
                <span className="font-display text-xl font-bold text-[#fcfbf8]">
                  {content.brand.fullName}
                </span>
              </div>
              <p className="text-sm text-[#bcc7d4] leading-relaxed max-w-sm">
                {content.footer.officeSummary}
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold text-[#d9be85]">
                {content.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#about" className="hover:text-[#fcfbf8] transition-colors">
                    {content.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#fcfbf8] transition-colors">
                    {content.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#documents" className="hover:text-[#fcfbf8] transition-colors">
                    {content.nav.documents}
                  </a>
                </li>
                <li>
                  <a href="#appointment" className="hover:text-[#fcfbf8] transition-colors">
                    {content.nav.bookCta}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#fcfbf8] transition-colors">
                    {content.nav.contact}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold text-[#d9be85]">
                {content.footer.contactHeading}
              </h3>
              <div className="space-y-2 text-sm text-[#bcc7d4] leading-relaxed">
                <p>{content.placeholders.address}</p>
                <p className="tabular-nums">{content.placeholders.phone}</p>
                <p>{content.placeholders.email}</p>
                <p className="text-xs text-[#98a6b8]">{content.placeholders.hours}</p>
              </div>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <p className="text-xs text-[#98a6b8] leading-relaxed max-w-4xl">
              {content.footer.ethicsNote}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#bcc7d4]">
              <p>{content.footer.copyright}</p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 hover:text-[#d9be85] transition-colors self-start sm:self-auto"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{content.footer.backToTop}</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingActions content={content} />
    </div>
  );
}
