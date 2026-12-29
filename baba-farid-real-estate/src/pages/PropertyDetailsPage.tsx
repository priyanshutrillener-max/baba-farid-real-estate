import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  CheckCircle2,
  Maximize2,
  Compass,
} from 'lucide-react';
import { PropertyItem } from '../types/property';
import { BRAND, buildWhatsAppLink } from '../data/properties';
import { ContactForm } from '../components/ContactForm';

interface PropertyDetailsPageProps {
  property: PropertyItem;
  onBack: () => void;
  onPlayReel: (property: PropertyItem) => void;
}

export function PropertyDetailsPage({
  property,
  onBack,
  onPlayReel,
}: PropertyDetailsPageProps) {
  const [activeImg, setActiveImg] = useState(property.gallery[0] || property.heroImage);

  return (
    <div className="min-h-screen bg-[#080B10] pt-24 pb-24 sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={onBack}
          className="mb-7 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F3EE]/70 transition-colors hover:text-[#D7B56D]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Properties
        </button>

        {/* Title & Key Price Strip */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#D7B56D]/45 bg-[#D7B56D]/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#D7B56D]">
                {property.category}
              </span>
              <span className="rounded-full border border-[#F5F3EE]/16 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4ECCB]">
                Demonstration Showcase
              </span>
            </div>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium text-[#F5F3EE] leading-[1.02]">
              {property.title}
            </h1>
            <p className="mt-2.5 flex items-center gap-2 text-sm text-[#F5F3EE]/65">
              <MapPin className="h-4 w-4 text-[#D7B56D]" />
              {property.location}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D7B56D]/28 bg-[#071426]/80 px-6 py-4 backdrop-blur-md">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D7B56D]">
              Indicative Demo Price
            </p>
            <p className="mt-1 font-sans text-3xl sm:text-4xl font-semibold text-[#F5F3EE]">
              {property.priceLabel}
            </p>
            <p className="mt-1 text-[11px] text-[#F5F3EE]/55">{property.priceNote}</p>
          </div>
        </div>

        {/* Main Gallery (Height-balanced across desktop & mobile) */}
        <div className="mb-12 space-y-3">
          <div className="relative aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-[16/7.6] w-full overflow-hidden rounded-3xl border border-[#D7B56D]/22 bg-[#071426]">
            <img
              src={activeImg}
              alt={property.title}
              className="h-full w-full object-cover transition-all duration-500"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B10]/80 to-transparent" />
            <button
              type="button"
              onClick={() => onPlayReel(property)}
              className="btn-gold absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Watch Video Reel
            </button>
          </div>

          {/* Balanced Horizontal Thumbnail Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {property.gallery.slice(0, 5).map((img, idx) => {
              const selected = img === activeImg;
              return (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(img)}
                  className={`relative aspect-[16/9] overflow-hidden rounded-2xl border transition-all ${
                    selected
                      ? 'border-[#D7B56D] ring-2 ring-[#D7B56D]/45 opacity-100'
                      : 'border-[#F5F3EE]/12 opacity-62 hover:opacity-100 hover:border-[#D7B56D]/50'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${property.title} view ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Content & Sticky Enquiry Column */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            {/* Overview */}
            <div>
              <h2 className="font-serif text-3xl text-[#F5F3EE]">Overview</h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F5F3EE]/72">
                {property.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/15 bg-[#0D131C] px-4 py-2 text-xs text-[#F4ECCB]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#D7B56D]" /> {property.areaLabel}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/15 bg-[#0D131C] px-4 py-2 text-xs text-[#F4ECCB]">
                  <Compass className="h-3.5 w-3.5 text-[#D7B56D]" /> {property.facing}
                </span>
              </div>
            </div>

            {/* Specifications Grid */}
            <div className="rounded-3xl border border-[#D7B56D]/18 bg-[#0C1119] p-6 sm:p-8">
              <h2 className="font-serif text-3xl text-[#F5F3EE]">
                Property Specifications
              </h2>
              <p className="mt-1 text-xs text-[#F5F3EE]/50">
                Sample specification table for demonstration purposes.
              </p>
              <div className="mt-5 divide-y divide-[#F5F3EE]/10">
                {property.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5 text-sm"
                  >
                    <span className="text-[#F5F3EE]/55">{spec.label}</span>
                    <span className="font-medium text-[#F4ECCB]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-serif text-3xl text-[#F5F3EE]">Concept Highlights</h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {property.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 rounded-2xl border border-[#F5F3EE]/10 bg-[#0C1119] p-4 text-xs sm:text-sm text-[#F5F3EE]/78"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D7B56D]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Action Sidebar */}
          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={buildWhatsAppLink(
                  `Hello Baba Farid Real Estate, I would like to enquire about "${property.title}" (${property.category}, ${property.areaLabel} — Demo Showcase).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center justify-center gap-2 rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-[#D7B56D]/45 bg-[#071426] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F3EE] hover:border-[#D7B56D] hover:text-[#D7B56D]"
              >
                <Phone className="h-4 w-4 text-[#D7B56D]" /> Call Now
              </a>
            </div>

            <ContactForm defaultSubject={`${property.title} (${property.category})`} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
