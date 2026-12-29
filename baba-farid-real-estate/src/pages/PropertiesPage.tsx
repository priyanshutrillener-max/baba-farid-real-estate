import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { PropertyCategory, PropertyItem } from '../types/property';
import { PROPERTIES } from '../data/properties';
import { PropertyCard3D } from '../components/PropertyCard3D';

interface PropertiesPageProps {
  initialCategory?: PropertyCategory;
  onSelectProperty: (property: PropertyItem) => void;
}

const CATEGORIES: PropertyCategory[] = [
  'All',
  'Residential',
  'Independent Houses',
  'Plots',
  'Commercial',
];

export function PropertiesPage({
  initialCategory = 'All',
  onSelectProperty,
}: PropertiesPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<PropertyCategory>(initialCategory);
  const [locationFilter, setLocationFilter] = useState('All');
  const [maxBudget, setMaxBudget] = useState<number>(350); // in Lakhs
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'area-desc'>(
    'featured'
  );

  const cities = useMemo(
    () => ['All', ...Array.from(new Set(PROPERTIES.map((p) => p.city)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PROPERTIES.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchCity = locationFilter === 'All' || p.city === locationFilter;
      const matchBudget = p.priceNumeric <= maxBudget;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCat && matchCity && matchBudget && matchSearch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    if (sortBy === 'area-desc') return [...list].sort((a, b) => b.areaGajj - a.areaGajj);
    return list;
  }, [search, category, locationFilter, maxBudget, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setLocationFilter('All');
    setMaxBudget(350);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#080B10] pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
            Demonstration Inventory · Sample Data
          </p>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F5F3EE] leading-[0.98]">
            Property <span className="italic text-[#D7B56D]">Collection</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#F5F3EE]/65 leading-relaxed">
            Filter sample residential homes, independent houses, plots, and commercial
            showcases. All prices marked with <span className="text-[#D7B56D]">*</span> are
            demonstration placeholders — contact Baba Farid Real Estate for verified live
            Faridkot listings.
          </p>
        </div>

        {/* Category Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-medium tracking-[0.08em] transition-all ${
                  active
                    ? 'border-[#D7B56D] bg-gold-gradient text-[#080B10] font-semibold'
                    : 'border-[#F5F3EE]/14 bg-[#0D131C] text-[#F5F3EE]/78 hover:border-[#D7B56D]/50 hover:text-[#F5F3EE]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search + Multi-Filter Bar */}
        <div className="mb-10 grid grid-cols-1 gap-4 rounded-3xl border border-[#D7B56D]/20 bg-[#0B111A] p-4 sm:p-5 md:grid-cols-2 lg:grid-cols-12 lg:items-center">
          {/* Search Input */}
          <div className="relative lg:col-span-4">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D7B56D]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, category, or city..."
              className="w-full rounded-full border border-[#F5F3EE]/14 bg-[#071426]/70 py-2.5 pl-11 pr-4 text-xs sm:text-sm text-[#F5F3EE] placeholder:text-[#F5F3EE]/38 focus:border-[#D7B56D] focus:outline-none"
            />
          </div>

          {/* Location Select */}
          <div className="lg:col-span-2">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              aria-label="Filter by location"
              className="w-full rounded-full border border-[#F5F3EE]/14 bg-[#071426] px-4 py-2.5 text-xs text-[#F5F3EE] focus:border-[#D7B56D] focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c} value={c} className="bg-[#071426]">
                  {c === 'All' ? 'All Locations' : c}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Range Slider (Demo) */}
          <div className="flex flex-col gap-1 lg:col-span-3 px-1">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#F5F3EE]/60">
              <span className="flex items-center gap-1">
                <SlidersHorizontal className="h-3 w-3 text-[#D7B56D]" /> Max Demo Budget
              </span>
              <span className="text-[#F4ECCB]">
                {maxBudget >= 100
                  ? `₹${(maxBudget / 100).toFixed(2)} Cr`
                  : `₹${maxBudget} Lakh`}
              </span>
            </div>
            <input
              type="range"
              min={40}
              max={350}
              step={10}
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="accent-[#D7B56D] cursor-pointer"
            />
          </div>

          {/* Sort + Reset kept neatly side-by-side on all viewports */}
          <div className="flex items-center gap-2 lg:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort properties"
              className="flex-1 rounded-full border border-[#F5F3EE]/14 bg-[#071426] px-4 py-2.5 text-xs text-[#F5F3EE] focus:border-[#D7B56D] focus:outline-none"
            >
              <option value="featured" className="bg-[#071426]">
                Sort: Featured
              </option>
              <option value="price-asc" className="bg-[#071426]">
                Price: Low to High
              </option>
              <option value="price-desc" className="bg-[#071426]">
                Price: High to Low
              </option>
              <option value="area-desc" className="bg-[#071426]">
                Area: Largest Gajj
              </option>
            </select>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5F3EE]/18 bg-[#071426]/70 text-[#F5F3EE]/78 transition-colors hover:border-[#D7B56D] hover:text-[#D7B56D]"
              aria-label="Reset filters"
              title="Reset filters"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Result Count */}
        <div className="mb-6 flex items-center justify-between text-xs text-[#F5F3EE]/58">
          <p>
            Showing <span className="font-semibold text-[#F4ECCB]">{filtered.length}</span> of{' '}
            {PROPERTIES.length} demo showcases
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D7B56D]">
            Interactive 3D Tilt Cards
          </span>
        </div>

        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard3D
                key={property.id}
                property={property}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#F5F3EE]/12 bg-[#0B1018] py-20 px-6 text-center">
            <p className="font-serif text-3xl text-[#F5F3EE]">No matching demo showcases</p>
            <p className="mt-2 text-sm text-[#F5F3EE]/60">
              Try widening your budget slider or clearing the active search keyword.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-gold mt-6 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
