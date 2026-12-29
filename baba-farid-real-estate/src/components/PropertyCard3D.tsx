import { useRef, useState } from 'react';
import { MapPin, ArrowUpRight, BedDouble, Bath, Maximize2 } from 'lucide-react';
import { PropertyItem } from '../types/property';

interface PropertyCard3DProps {
  property: PropertyItem;
  onSelect: (property: PropertyItem) => void;
}

export function PropertyCard3D({ property, onSelect }: PropertyCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(property)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(property);
        }
      }}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
          hovered ? -6 : 0
        }px)`,
        transition: hovered
          ? 'transform 0.14s ease-out, box-shadow 0.35s ease'
          : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
      }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#F5F3EE]/12 bg-[#0C1119] shadow-luxury-card hover:border-[#D7B56D]/50 hover:shadow-[0_28px_70px_rgba(0,0,0,0.68)] focus:outline-none focus:ring-2 focus:ring-[#D7B56D]"
    >
      {/* Subtle dynamic specular sheen */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: hovered ? 0.24 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(215,181,109,0.55), transparent 55%)`,
        }}
      />

      {/* Image Viewport with Depth Scale */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071426]">
        <img
          src={property.heroImage}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1119] via-[#0C1119]/15 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#D7B56D]/45 bg-[#071426]/82 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F4ECCB] backdrop-blur-md">
            {property.category}
          </span>
          <span className="rounded-full border border-[#F5F3EE]/18 bg-[#080B10]/82 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D7B56D] backdrop-blur-md">
            {property.statusTag}
          </span>
        </div>

        {/* Floating Price Label */}
        <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between">
          <p className="font-sans text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F5F3EE]">
            {property.priceLabel}
          </p>
          <span className="rounded-full bg-[#080B10]/70 px-2.5 py-1 font-mono text-[10px] text-[#F4ECCB]/90 backdrop-blur-md">
            {property.areaGajj} Gajj
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-serif text-2xl sm:text-[27px] font-medium text-[#F5F3EE] transition-colors group-hover:text-[#D7B56D] leading-snug">
            {property.title}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5F3EE]/60">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D7B56D]" />
            <span>{property.location}</span>
          </p>
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#F5F3EE]/65">
            {property.description}
          </p>
        </div>

        {/* Metadata + Metallic Champagne CTA */}
        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center gap-4 border-t border-[#F5F3EE]/10 pt-3.5 text-[11px] text-[#F5F3EE]/72">
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#D7B56D]" />
              {property.areaSqFt.toLocaleString()} sq. ft.
            </span>
            {property.bedrooms && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-[#D7B56D]" />
                {property.bedrooms} Beds
              </span>
            )}
            {property.bathrooms && (
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-3.5 w-3.5 text-[#D7B56D]" />
                {property.bathrooms} Baths
              </span>
            )}
          </div>

          <div className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3 text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
