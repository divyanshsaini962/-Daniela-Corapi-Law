import React from 'react';
import { PRACTICE_AREAS } from '../data.ts';
import { PracticeArea } from '../types.ts';
import { 
  Briefcase, 
  Gavel, 
  Wrench, 
  ShieldAlert, 
  ShieldCheck, 
  Building2, 
  ArrowRight, 
  Search, 
  ChevronDown, 
  Plus, 
  Minus,
  Check, 
  HelpCircle,
  ArrowLeft
} from 'lucide-react';

interface PracticeAreasProps {
  isPreviewOnly?: boolean;
  onNavigateToFull?: (areaId?: string) => void;
  selectedAreaId?: string;
  onSelectAreaId?: (id: string | null) => void;
}

// Icon mapper helper
export function PracticeAreaIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'Gavel':
      return <Gavel className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    default:
      return <Gavel className={className} />;
  }
}

export default function PracticeAreas({ 
  isPreviewOnly = false, 
  onNavigateToFull, 
  selectedAreaId,
  onSelectAreaId 
}: PracticeAreasProps) {
  
  const [searchQuery, setSearchQuery] = React.useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = React.useState<number | null>(null);

  // If a specific area is active for details, we render that deep-dive view.
  const activeDetailArea = selectedAreaId 
    ? PRACTICE_AREAS.find(a => a.id === selectedAreaId) 
    : null;

  const handleCardClick = (area: PracticeArea) => {
    if (isPreviewOnly && onNavigateToFull) {
      onNavigateToFull(area.id);
    } else if (onSelectAreaId) {
      onSelectAreaId(area.id);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const filteredAreas = PRACTICE_AREAS.filter(area => 
    area.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    area.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    area.frequentCases.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleFaq = (idx: number) => {
    setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx);
  };

  // Preview Mode (Home Page Strip)
  if (isPreviewOnly) {
    return (
      <section id="homepage-practice-areas" className="py-20 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream tracking-tight font-medium">
              High-Stakes <span className="text-brand-gold italic">Advocacy & Counsel</span>
            </h2>
            <div className="h-[2px] w-16 bg-brand-gold mx-auto mt-4 mb-4" />
            <p className="text-sm sm:text-base text-brand-gray-light">
              We specialize in complex litigation, contractual claims, and statutory disputes with absolute focus. Explore how our boutique structure works for you.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRACTICE_AREAS.map((area) => (
              <div 
                key={area.id}
                id={`practice-card-preview-${area.id}`}
                className="group relative flex flex-col justify-between p-8 rounded bg-brand-navy-light/90 border border-brand-gold/10 hover:border-brand-gold/40 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-gold/5 hover:-translate-y-1"
              >
                <div>
                  {/* Icon Panel */}
                  <div className="w-12 h-12 rounded bg-brand-navy border border-brand-gold/30 flex items-center justify-center mb-6 group-hover:border-brand-gold group-hover:bg-brand-navy-dark transition-all duration-300">
                    <PracticeAreaIcon name={area.iconName} className="h-6 w-6 text-brand-gold" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl font-normal text-brand-cream group-hover:text-brand-gold transition-colors duration-200">
                    {area.title}
                  </h3>
                  
                  <p className="mt-3 text-sm text-brand-gray-light leading-relaxed line-clamp-2">
                    {area.shortDescription}
                  </p>

                  {/* High-value quick case tags list */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {area.frequentCases.slice(0, 2).map((c, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-brand-navy-dark border border-brand-gold/10 text-brand-gray-light/95">
                        {c.split(' ')[0]} {c.split(' ')[1] || ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-brand-gold/5">
                  <button
                    onClick={() => handleCardClick(area)}
                    className="inline-flex items-center text-xs font-sans uppercase tracking-widest font-semibold text-brand-gold hover:text-brand-gold-light cursor-pointer transition-colors duration-200"
                  >
                    Learn More 
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              id="cta-all-practice"
              onClick={() => onNavigateToFull ? onNavigateToFull() : null}
              className="inline-flex items-center justify-center px-6 py-3 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-navy-dark text-sm font-medium tracking-wide transition-all duration-300 rounded cursor-pointer"
            >
              Learn More About All Practice Areas
            </button>
          </div>

        </div>
      </section>
    );
  }

  // Deep-Dive Mode (Full page of Practice Area Details - PAGE 3)
  return (
    <section id="full-practice-areas-section" className="py-16 bg-brand-navy min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Render drill down if selected, else show the beautiful full page layout with active sub-sections */}
        {activeDetailArea ? (
          <div id="practice-detail-deepdive" className="animate-fadeIn">
            {/* Back to List */}
            <button
              onClick={() => {
                if (onSelectAreaId) onSelectAreaId(null);
                setExpandedFaqIndex(null);
              }}
              className="inline-flex items-center text-sm font-medium text-brand-gold hover:text-brand-gold-light mb-8 transition-colors cursor-pointer group"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
              Back to Practice Areas Overview
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Core Detail */}
              <div className="lg:col-span-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 rounded-lg bg-brand-navy-light border border-brand-gold flex items-center justify-center shadow-lg shadow-brand-gold/5">
                    <PracticeAreaIcon name={activeDetailArea.iconName} className="h-7 w-7 text-brand-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Daniela Corapi Law · Practice Area</span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream">{activeDetailArea.title}</h2>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none text-brand-gray-light leading-relaxed text-base space-y-6">
                  <p className="text-brand-cream text-lg leading-relaxed border-l-2 border-brand-gold pl-4 py-1 italic">
                    {activeDetailArea.shortDescription}
                  </p>
                  <p>{activeDetailArea.fullDescription}</p>
                </div>

                {/* Scope Coverage / Frequent Cases */}
                <div className="mt-10 p-8 rounded bg-brand-navy-light/60 border border-brand-gold/15">
                  <h3 className="font-serif text-xl font-medium text-brand-cream mb-6 flex items-center">
                    <Check className="mr-2.5 h-5 w-5 text-brand-gold" />
                    Key Scenarios We Handle
                  </h3>
                  <ul className="space-y-4">
                    {activeDetailArea.frequentCases.map((fCase, idx) => (
                      <li key={idx} className="flex items-start text-sm text-brand-cream/90">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-gold/10 border border-brand-gold/30 mr-3 mt-0.5 text-brand-gold text-xs font-semibold">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{fCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* FAQ Section Tailored to Practice Area */}
                <div className="mt-12">
                  <h3 className="font-serif text-2xl text-brand-cream mb-6 flex items-center">
                    <HelpCircle className="mr-2.5 h-6 w-6 text-brand-gold" />
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    {activeDetailArea.faqs.map((faq, idx) => {
                      const isOpen = expandedFaqIndex === idx;
                      return (
                        <div 
                          key={idx} 
                          id={`faq-accordion-item-${idx}`}
                          className="border border-brand-gold/10 rounded bg-brand-navy-light/30 overflow-hidden transition-colors"
                        >
                          <button
                            onClick={() => toggleFaq(idx)}
                            className="flex w-full justify-between items-center px-6 py-4 text-left font-serif text-base text-brand-cream hover:text-brand-gold transition-colors focus:outline-none"
                          >
                            <span>{faq.question}</span>
                            {isOpen ? (
                              <Minus className="h-4.5 w-4.5 text-brand-gold flex-shrink-0" />
                            ) : (
                              <Plus className="h-4.5 w-4.5 text-brand-gold flex-shrink-0" />
                            )}
                          </button>
                          
                          {isOpen && (
                            <div className="px-6 pb-5 text-sm text-brand-gray-light leading-relaxed border-t border-brand-gold/5 pt-3 animate-slideDown">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Right Column: Key counsel highlight & instant reservation book card */}
              <div className="lg:col-span-4 space-y-8">
                
                {/* Fast Profile Callout */}
                <div className="border border-brand-gold/25 p-6 rounded bg-brand-navy-light/95 relative shadow-xl">
                  <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-brand-gold text-brand-navy-dark text-[9px] uppercase tracking-widest font-bold px-3 py-1 rounded">
                    Senior Lead
                  </div>
                  <h4 className="font-serif text-lg font-medium text-brand-cream">Daniela T. Corapi</h4>
                  <p className="text-xs text-brand-gold font-sans uppercase tracking-wider mt-1">Barrister & Solicitor</p>
                  <p className="text-xs text-brand-gray-light mt-4 leading-relaxed">
                    "Every litigation matter requires strategic precision at the outset. By ensuring you never deal with junior layers, we protect your business equity and private peace from day one."
                  </p>
                  <div className="h-[1px] bg-brand-gold/15 my-4" />
                  <p className="text-[11px] text-brand-cream/80">
                    📍 Toronto Office & Remote Ontario Sessions Available
                  </p>
                </div>

                {/* Instant CTA Consultation Panel */}
                <div className="bg-gradient-to-br from-brand-navy-light to-brand-navy-dark border border-brand-gold/15 p-6 rounded shadow-xl">
                  <h4 className="font-serif text-lg font-medium text-brand-cream mb-2">Book Context Review</h4>
                  <p className="text-xs text-brand-gray-light mb-6">
                    Ready to schedule a confidential dialogue regarding your case? Our average response time is under one business day.
                  </p>
                  <button
                    onClick={() => {
                      const element = document.getElementById('consultation-anchor-button') || document.getElementById('contact-form-section');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      } else if (onNavigateToFull) {
                        onNavigateToFull();
                      }
                    }}
                    className="w-full inline-flex items-center justify-center py-3 bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark font-sans font-semibold text-sm rounded transition-all duration-300"
                  >
                    Initiate Case Intake
                  </button>
                </div>

              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fadeIn">
            {/* Top Overview & Filtering */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-brand-gold/15">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Specialized Ontario Counsel</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mt-1">Practice Jurisdictions</h2>
                <p className="text-sm text-brand-gray-light mt-2 max-w-xl">
                  Daniela Corapi Law is structured to resolve high stakes disputes quickly, focusing on these six critical core litigation fields.
                </p>
              </div>

              {/* Dynamic search bar */}
              <div className="relative mt-6 md:mt-0 w-full md:max-w-xs">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-gold/60 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Identify your legal issue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-brand-navy-light border border-brand-gold/20 rounded pl-10 pr-4 py-2.5 text-sm font-sans text-brand-cream placeholder-brand-gray-light focus:outline-none focus:border-brand-gold transition-colors"
                />
              </div>
            </div>

            {/* Grid display of all items */}
            {filteredAreas.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-brand-gold/10 rounded">
                <p className="text-brand-cream font-serif text-lg">No designated areas found matching "{searchQuery}"</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-xs font-semibold tracking-wider uppercase text-brand-gold hover:underline"
                >
                  Clear search filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredAreas.map((area) => (
                  <div 
                    key={area.id}
                    id={`practice-card-grid-${area.id}`}
                    className="group flex flex-col justify-between p-8 rounded bg-brand-navy-light/80 border border-brand-gold/10 hover:border-brand-gold/30 transition-all duration-300 hover:shadow-xl hover:shadow-brand-gold/5"
                  >
                    <div>
                      {/* Icon */}
                      <div className="w-12 h-12 rounded bg-brand-navy border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:border-brand-gold group-hover:bg-brand-navy-dark transition-all duration-300">
                        <PracticeAreaIcon name={area.iconName} className="h-6 w-6 text-brand-gold" />
                      </div>

                      {/* Header */}
                      <h3 className="font-serif text-xl font-normal text-brand-cream group-hover:text-brand-gold transition-colors duration-200">
                        {area.title}
                      </h3>
                      
                      {/* Subdesc */}
                      <p className="mt-3 text-xs sm:text-sm text-brand-gray-light leading-relaxed">
                        {area.shortDescription}
                      </p>

                      {/* Targeted case samples */}
                      <div className="mt-5 space-y-2">
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-brand-gold/85">Frequent Case Matters:</p>
                        <ul className="space-y-1">
                          {area.frequentCases.slice(0, 3).map((fCase, idx) => (
                            <li key={idx} className="flex items-center text-xs text-brand-cream/80">
                              <span className="w-1.5 h-1.5 bg-brand-gold/60 rounded-full mr-2" />
                              <span className="truncate">{fCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-brand-gold/5">
                      <button
                        onClick={() => handleCardClick(area)}
                        className="inline-flex items-center text-xs font-sans uppercase tracking-widest font-semibold text-brand-gold hover:text-brand-gold-light cursor-pointer transition-colors duration-200"
                      >
                        Deep-Dive Coverage
                        <ArrowRight className="ml-1.5 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Custom generic advice block */}
            <div id="practice-laws-statement" className="mt-16 p-8 rounded-lg border border-brand-gold/15 bg-brand-navy-light/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h4 className="font-serif text-lg font-medium text-brand-cream">Not positive which scope fits your conflict?</h4>
                <p className="text-xs text-brand-gray-light mt-1.5 leading-relaxed">
                  Ontario matters frequently cross regulatory, commercial, and employment lines. Our intake desk is fully bilingual and specialized to triage complicated, multi-tiered files.
                </p>
              </div>
              <button
                onClick={() => {
                  const element = document.getElementById('consultation-anchor-button') || document.getElementById('contact-form-section');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex-shrink-0 inline-flex items-center justify-center px-6 py-3 bg-brand-navy-light border border-brand-gold/45 hover:border-brand-gold text-brand-cream text-xs uppercase tracking-widest font-semibold rounded cursor-pointer transition-all duration-300"
              >
                Outline Case Structure
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
