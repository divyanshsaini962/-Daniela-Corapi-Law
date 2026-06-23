import React from 'react';
import { ActivePage } from '../types.ts';
import { Award, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroProps {
  setCurrentPage: (page: ActivePage) => void;
  onOpenConsultation: () => void;
}

export default function Hero({ setCurrentPage, onOpenConsultation }: HeroProps) {
  return (
    <section id="hero-section" className="relative bg-brand-navy border-b border-brand-gold/15 overflow-hidden py-16 lg:py-28">
      {/* Background Decorative Accents */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-brand-gold/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-gold/5 blur-[80px]" />
        {/* Subtle grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#C8AA6408_1px,transparent_1px),linear-gradient(to_bottom,#C8AA6408_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Headline & Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Elite Badge */}
            <div className="inline-flex items-center space-x-2 bg-brand-navy-light/80 border border-brand-gold/30 px-3.5 py-1.5 rounded-full w-fit mb-6">
              <Award className="h-4 w-4 text-brand-gold" />
              <span className="text-xs uppercase tracking-widest font-sans font-semibold text-brand-gold">
                Arbitrator · Mediator · Litigator
              </span>
            </div>

            {/* Power Headline */}
            <h1 id="hero-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-brand-cream">
              Fierce. Strategic.<br />
              <span className="text-brand-gold font-medium italic">Results-Driven.</span>
            </h1>

            {/* Subheading */}
            <p id="hero-subtitle" className="mt-6 text-base sm:text-lg text-brand-gray-light leading-relaxed max-w-xl">
              Daniela T. Corapi Law delivers top-tier civil litigation, advocacy, and comprehensive ADR services across Toronto and Ontario. Senior counsel represent on every single file — no hand-offs to juniors.
            </p>

            {/* Trust badges checklist */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <span className="text-sm text-brand-cream/90 font-sans">Harvard Law negotiation training</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-brand-gold flex-shrink-0" />
                <span className="text-sm text-brand-cream/90 font-sans">ADR Chambers Affiliation</span>
              </div>
            </div>

            {/* Interactive CTAs */}
            <div className="mt-10 flex flex-wrap gap-4">
              <button
                id="cta-get-help-hero"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center px-7 py-4 text-base font-sans font-medium tracking-wide rounded bg-brand-gold text-brand-navy-dark hover:bg-brand-gold-light transition-all duration-300 shadow-xl hover:shadow-brand-gold/15 cursor-pointer transform hover:-translate-y-0.5"
              >
                Get Legal Help Now
                <ArrowRight className="ml-2.5 h-4.5 w-4.5" />
              </button>
              
              <button
                id="cta-explore-services-hero"
                onClick={() => {
                  setCurrentPage('practice-areas');
                  window.scrollTo({ top: 300, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-7 py-4 text-base font-sans font-medium tracking-wide rounded border border-brand-gold/40 text-brand-cream hover:bg-brand-navy-light hover:border-brand-gold transition-all duration-300 cursor-pointer"
              >
                Explore Services
              </button>
            </div>

          </div>

          {/* Right: Premium Placeholder Photo Frame + Floating Badges */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Absolute Badges */}
            <div 
              id="hero-badge-adr"
              className="absolute -top-3 -left-3 sm:left-4 z-20 bg-brand-navy-dark/95 border border-brand-gold/30 p-4 rounded shadow-2xl backdrop-blur flex items-center space-x-3 transform -rotate-2 hover:rotate-0 transition-transform duration-300"
            >
              <div className="w-9 h-9 rounded-full bg-brand-navy-light border border-brand-gold/60 flex items-center justify-center">
                <ShieldCheck className="h-5 w-5 text-brand-gold" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-brand-gold font-bold">Official Member</p>
                <p className="text-xs text-brand-cream font-serif font-semibold">ADR Chambers Canada</p>
              </div>
            </div>

            <div 
              id="hero-badge-harvard"
              className="absolute -bottom-4 right-2 sm:right-6 z-20 bg-brand-navy-dark/95 border border-brand-gold/30 p-4 rounded shadow-2xl backdrop-blur flex items-center space-x-3 transform rotate-1 hover:rotate-0 transition-transform duration-300"
            >
              <div className="w-9 h-9 rounded bg-brand-navy-light border border-brand-gold/60 flex items-center justify-center">
                <Award className="h-5 w-5 text-brand-gold" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-brand-gold font-bold">Certification</p>
                <p className="text-xs text-brand-cream font-serif font-semibold">Harvard Law School (PON)</p>
              </div>
            </div>

            {/* Custom Styled Profile Frame */}
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded bg-brand-navy-light border border-brand-gold/20 overflow-hidden shadow-2xl group">
              
              {/* Luxury Frame Border Corner Accents */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-brand-gold/60 pointer-events-none z-20" />
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-brand-gold/60 pointer-events-none z-20" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-brand-gold/60 pointer-events-none z-20" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-brand-gold/60 pointer-events-none z-20" />

              {/* Image */}
              <img src="/lawyer_portrait.png" alt="Daniela T. Corapi" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />

              {/* Gradient Inner Fill */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/40 to-transparent z-10 pointer-events-none" />

              {/* Elegant Graphic Representation of Daniela */}
              <div className="absolute inset-0 flex flex-col justify-between p-8 z-20 pointer-events-none">
                <div />
                <div className="mb-2 text-center">
                  <div className="inline-block px-3 py-1 rounded bg-brand-navy-dark/80 backdrop-blur-sm border border-brand-gold/30 mb-2">
                    <p className="text-[10px] uppercase tracking-widest text-brand-gold font-sans">Attorney & ADR Director</p>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-brand-cream drop-shadow-md">Daniela T. Corapi</h3>
                  <p className="text-xs text-brand-gray-light italic drop-shadow-md">J.D., University of Toronto</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
