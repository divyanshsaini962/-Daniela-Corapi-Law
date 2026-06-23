import React from 'react';
import { CREDENTIALS } from '../data.ts';
import { ActivePage } from '../types.ts';
import { Award, Shield, Check, Globe, MapPin, Cpu, BookOpen, Scale } from 'lucide-react';

interface AboutSectionProps {
  isPreviewOnly?: boolean;
  onNavigateToFull?: () => void;
}

export default function AboutSection({ isPreviewOnly = false, onNavigateToFull }: AboutSectionProps) {
  
  const memberships = [
    'Law Society of Ontario (LSO) — Barrister & Solicitor',
    'ADR Chambers Canada — Neutral Member Panelist',
    'Ontario Bar Association (OBA) — Civil Litigation & Construction Sections',
    'The Advocate\'s Society Toronto',
    'Harvard Program on Negotiation Alumni Association Council'
  ];

  const galleryPlaceholders = [
    { title: 'Bay Street Corporate Office', size: 'Toronto Financial District' },
    { title: 'Mediation Conference Suite', size: 'ADR Chambers Facility' },
    { title: 'Supreme Court Practice Library', size: 'LSO Osgoode Hall' }
  ];

  // If preview only, return the home page spotlight section [PAGE 1 — ⑤]
  if (isPreviewOnly) {
    return (
      <section id="homepage-about-spotlight" className="py-20 bg-brand-navy-dark border-b border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Portrait representation with elegant styling */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] aspect-[4/5] rounded bg-brand-navy border border-brand-gold/15 overflow-hidden shadow-2xl group">
                <img src="/lawyer_portrait.png" alt="Daniela T. Corapi" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/50 to-transparent z-10" />
                
                {/* Visual Corner Frame Accents */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-brand-gold/40 z-20" />
                <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-brand-gold/40 z-20" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-brand-gold/40 z-20" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-brand-gold/40 z-20" />

                <div className="absolute inset-0 flex flex-col justify-end items-center p-6 text-center z-20 pb-8 pointer-events-none">
                  <h4 className="font-serif text-xl font-medium text-brand-cream drop-shadow-lg">Daniela T. Corapi</h4>
                  <p className="text-[10px] uppercase tracking-widest text-brand-gold font-sans mt-1 drop-shadow-md">Lawyer & ADR Counsel</p>
                  <p className="text-xs text-brand-gray-light max-w-[240px] mt-3 leading-relaxed drop-shadow-md">
                    Personal representation with direct executive alignment on every action.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Bio highlights */}
            <div className="lg:col-span-7">
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Attorney Profile & Founder</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mt-1">Daniela T. Corapi, <span className="font-serif text-brand-gold italic">J.D.</span></h2>
              <div className="h-[2px] w-12 bg-brand-gold mt-3 mb-6" />

              <div id="about-spotlight-bio" className="space-y-4 text-sm sm:text-base text-brand-gray-light leading-relaxed">
                <p>
                  As the founding principal of Daniela Corapi Law Professional Corporation, Daniela leads with a straightforward mandate: delivering senior-level corporate advisory and trial advocacy directly to the file. We bypass the bloat of traditional Bay Street firms so clients collaborate exclusively with the lawyer who owns the tactical plan.
                </p>
                <p>
                  Holding a specialized <strong>Negotiation & Leadership</strong> certification from Harvard Law School and serving as an active neutral with <strong>ADR Chambers</strong>, she effectively guides disputing commercial bodies, employees, and construction contractors out of gridlocks cleanly.
                </p>
              </div>

              {/* Bilingual Badge */}
              <div className="mt-6 flex items-center space-x-3.5 bg-brand-navy-light/40 border border-brand-gold/15 p-4 rounded max-w-xl">
                <Globe className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-cream font-bold">Fully Bilingual Canada Representation</h4>
                  <p className="text-[11px] text-brand-gray-light mt-0.5 leading-relaxed">
                    We support both English and French pleadings, mediation briefs, and joint corporate arbitration requests.
                  </p>
                </div>
              </div>

              {/* Homepage Credentials Strip [PAGE 1 section 5 footer] */}
              <div className="mt-8 pt-6 border-t border-brand-gold/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-brand-navy-light/20 rounded border border-brand-gold/5 text-center">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-gold">Harvard Law</p>
                  <p className="text-xs text-brand-cream mt-0.5">PON Certification</p>
                </div>
                <div className="p-3 bg-brand-navy-light/20 rounded border border-brand-gold/5 text-center">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-gold">ADR Chambers</p>
                  <p className="text-xs text-brand-cream mt-0.5">Neutral Roster</p>
                </div>
                <div className="p-3 bg-brand-navy-light/20 rounded border border-brand-gold/5 text-center">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-gold">Ontario Bar</p>
                  <p className="text-xs text-brand-cream mt-0.5">LSO Admitted</p>
                </div>
                <div className="p-3 bg-brand-navy-light/20 rounded border border-brand-gold/5 text-center">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-gold">U of Toronto</p>
                  <p className="text-xs text-brand-cream mt-0.5">Juris Doctor (J.D.)</p>
                </div>
              </div>

              {/* Call to full About Page */}
              <div className="mt-8">
                <button
                  id="cta-about-more"
                  onClick={onNavigateToFull}
                  className="font-sans text-xs uppercase tracking-widest font-bold text-brand-gold hover:text-brand-gold-light inline-flex items-center cursor-pointer"
                >
                  Read Education & Timelines →
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>
    );
  }

  // Full Biography Page (PAGE 2 - ABOUT)
  return (
    <section id="full-about-page" className="py-16 bg-brand-navy animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Header */}
        <div className="mb-12 pb-6 border-b border-brand-gold/15">
          <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Founding Barrister Profile</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mt-1">Daniela T. Corapi</h2>
          <p className="text-sm text-brand-gray-light mt-1.5">Arbitrator, Mediator, and Chief Advocate based in Toronto financial center.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Story & Philosophy (Left) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-8 rounded bg-brand-navy-light/40 border border-brand-gold/15">
              <h3 className="font-serif text-xl font-medium text-brand-cream mb-4">Core Philosophy: Direct Legal Architecture</h3>
              <p className="text-xs sm:text-sm text-brand-gray-light leading-relaxed mb-4">
                "Traditional law firms operate on a volume matrix: a senior partner closes the retainer, and then immediately hands your case down a pyramid of junior associates who learn on your budget. When critical assets, builder timelines, or workplace rights are on the line, that model fails."
              </p>
              <p className="text-xs sm:text-sm text-brand-gray-light leading-relaxed">
                "At Daniela Corapi Law, the senior advocate you hire is the exact lawyer conducting your exam in discoveries, drafting your mediation briefs, and presenting arguments before Ontario judges. This structural directness translates into tighter tactical maneuvers, less wasted billing cycles, and superior results."
              </p>
            </div>

            {/* Credential Timeline Row (PAGE 2 timeline) */}
            <div className="relative">
              <h3 className="font-serif text-2xl text-brand-cream mb-8">Education & Professional Timeline</h3>
              
              {/* Vertical line helper */}
              <div className="absolute left-[15px] top-10 bottom-4 w-[2px] bg-brand-gold/20" />

              <div className="space-y-8">
                {CREDENTIALS.map((cred, idx) => (
                  <div key={idx} id={`timeline-item-${idx}`} className="relative pl-10 flex flex-col">
                    {/* Ring dot */}
                    <div className="absolute left-0.5 top-1.5 w-[28px] h-[28px] rounded-full bg-brand-navy-dark border-2 border-brand-gold flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                    </div>
                    
                    <span className="text-xs font-mono font-semibold text-brand-gold tracking-widest">{cred.year}</span>
                    <h4 className="font-serif text-lg font-normal text-brand-cream mt-1">{cred.title}</h4>
                    <p className="text-xs text-brand-cream-dark italic">{cred.institution}</p>
                    <p className="text-xs text-brand-gray-light mt-2 leading-relaxed">{cred.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Memberships & Sidebar Office Gallery (Right) */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Memberships box */}
            <div className="p-6 rounded border border-brand-gold/15 bg-brand-navy-light/60">
              <h3 className="font-serif text-lg font-medium text-brand-cream mb-4">Official Memberships & Panels</h3>
              <ul className="space-y-3.5">
                {memberships.map((m, idx) => (
                  <li key={idx} className="flex items-start text-xs text-brand-gray-light leading-relaxed">
                    <Check className="h-4.5 w-4.5 text-brand-gold mr-3.5 flex-shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Professional Office Suite Visual Grid Placeholders (PAGE 2 photo gallery) */}
            <div>
              <h3 className="font-serif text-lg font-medium text-brand-cream mb-4">Toronto Corporate Suites</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: 'Bay Street Corporate Office', size: 'Toronto Financial District', img: '/office_1.png' },
                  { title: 'Mediation Conference Suite', size: 'ADR Chambers Facility', img: '/office_2.png' },
                  { title: 'Supreme Court Practice Library', size: 'LSO Osgoode Hall', img: '/office_3.png' }
                ].map((suite, idx) => (
                  <div key={idx} className="relative h-48 rounded bg-brand-navy-light border border-brand-gold/10 overflow-hidden group hover:border-brand-gold/40 transition-all">
                    <img src={suite.img} alt={suite.title} className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/40 to-transparent z-10 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 p-5 z-20 pointer-events-none w-full">
                      <h5 className="font-serif text-base font-medium text-brand-cream drop-shadow-md">{suite.title}</h5>
                      <p className="text-[11px] text-brand-gold mt-1 drop-shadow-md tracking-wider uppercase font-semibold">{suite.size}</p>
                      {/* Elegant abstract background line */}
                      <div className="h-[1px] bg-brand-gold/40 w-1/3 mt-3 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
