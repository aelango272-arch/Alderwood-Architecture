import { useMemo, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { FAQ_ITEMS, type PageRoute } from '../data/siteData';
import { filterFaqs } from '../utils/logic';

interface FaqPageProps {
  onNavigate: (route: PageRoute) => void;
}

const FAQ_CATEGORIES = [
  'All',
  'Process & Permitting',
  'Fees & Contracts',
  'Sustainability & Materials',
  'Project Delivery',
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<string[]>(['faq-timeline']);

  const filteredFaqs = useMemo(
    () => filterFaqs(FAQ_ITEMS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.includes(item.id));

  const handleToggleAll = () => {
    if (allOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredFaqs.map((item) => item.id));
    }
  };

  return (
    <div className="pt-10 md:pt-14 space-y-14">
      <section>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium text-slate-500">Frequently Asked Questions</p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              Clarity on timelines, fees, and permitting.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Search common client questions about our architectural delivery process, engineering consultants, and construction administration.
            </p>
          </div>

          {/* Search and Category Controls */}
          <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <div className="relative flex-1 max-w-lg">
                <label htmlFor="faq-search" className="sr-only">
                  Search frequently asked questions
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search keywords (e.g. permit, fee, mass timber, contractor)"
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-neutral-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear FAQ search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleToggleAll}
                disabled={filteredFaqs.length === 0}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-md transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                {allOpen ? 'Collapse All' : 'Expand All'}
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter FAQ by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FAQ_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-10 text-center space-y-4">
              <p className="font-display text-lg font-semibold text-slate-900">
                No matching questions found
              </p>
              <p className="text-sm text-slate-600">
                Try a broader keyword or reset your category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
              {filteredFaqs.map((item) => {
                const isOpen = openIds.includes(item.id);
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id} className="px-6 py-5">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
                      >
                        <span className="space-y-1">
                          <span className="block text-xs text-slate-500">{item.category}</span>
                          <span className="block font-display text-base sm:text-lg font-semibold text-slate-900">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 mt-1 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="mt-3 pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed max-w-3xl"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Direct question fallback */}
          <div className="bg-slate-100 border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Have a site-specific zoning or code question?
              </h2>
              <p className="text-sm text-slate-600">
                Send us your parcel address or lease document details for a preliminary review.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Ask Our Architects
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
