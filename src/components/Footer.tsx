import React from 'react';
import { ActivePage } from '../types.ts';
import { ShieldAlert, Scale, ChevronRight } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: ActivePage) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleNav = (page: ActivePage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-brand-navy-dark border-t border-brand-gold/15 pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Col 1: Brand & Tagline (5 Rows) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 rounded border border-brand-gold/40 bg-brand-navy-light">
                <span className="font-serif text-brand-gold text-sm font-semibold">DC</span>
              </div>
              <div>
                <span className="font-serif text-lg font-semibold tracking-wide text-brand-cream">
                  Daniela Corapi Law
                </span>
                <span className="block text-[8px] uppercase tracking-[0.22em] font-sans font-medium text-brand-gold">
                  Professional Corporation
                </span>
              </div>
            </div>
            
            <p className="text-xs text-brand-gray-light max-w-sm leading-relaxed">
              Serving the Toronto financial core and provincial courts since 2011. Providing direct senior-level civil litigation counsel, mediation neutrals, and workplace audits.
            </p>
          </div>

          {/* Col 2: Fast Navigation Routes (3 Rows) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-xs uppercase tracking-widest text-brand-gold font-bold">Client Pathways</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="text-brand-gray-light hover:text-brand-gold cursor-pointer transition-colors inline-flex items-center"
                >
                  <ChevronRight className="h-3 w-3 text-brand-gold/60 mr-1.5" />
                  Corporate Home Portal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('practice-areas')} 
                  className="text-brand-gray-light hover:text-brand-gold cursor-pointer transition-colors inline-flex items-center"
                >
                  <ChevronRight className="h-3 w-3 text-brand-gold/60 mr-1.5" />
                  Practice Areas & FAQ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('mediation-adr')} 
                  className="text-brand-gray-light hover:text-brand-gold cursor-pointer transition-colors inline-flex items-center"
                >
                  <ChevronRight className="h-3 w-3 text-brand-gold/60 mr-1.5" />
                  Mediation Fee schedules
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about')} 
                  className="text-brand-gray-light hover:text-brand-gold cursor-pointer transition-colors inline-flex items-center"
                >
                  <ChevronRight className="h-3 w-3 text-brand-gold/60 mr-1.5" />
                  About Daniela Corapi
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Statutory Coordinates (4 Rows) */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h4 className="font-serif text-xs uppercase tracking-widest text-brand-gold font-bold">Provincial Jurisdiction</h4>
            <p className="text-brand-gray-light leading-relaxed">
              Authorized by the <strong>Law Society of Ontario (LSO)</strong> to offer litigation and legal mediation counsel throughout the Province of Ontario.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleNav('contact')}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-sans font-medium tracking-wider rounded border border-brand-gold/40 text-brand-gold hover:bg-brand-gold hover:text-brand-navy-dark transition-all duration-300"
              >
                Intake Office Callback
              </button>
            </div>
          </div>

        </div>

        {/* Thick legal disclaimer divider */}
        <div className="pt-8 border-t border-brand-gold/15 space-y-6 text-[11px] text-brand-gray-light/85 leading-relaxed text-justify">
          <div className="flex items-start space-x-3 p-4 bg-brand-navy/60 border border-brand-gold/10 rounded">
            <ShieldAlert className="h-4 w-4 text-brand-gold flex-shrink-0 mt-0.5" />
            <div>
              <strong>Legal Disclaimer on Information Services:</strong> All content displayed on this web catalog, including the bespoke fee estimator tool, practice timelines, and Ontario civil FAQs, is synthesized solely for general informational, educational, and public-facing reference. It does not consist of specific legal advice, formal recommendations of counsel, or professional arbitration predictions under civil codes. Users of this portal are strictly discouraged from acting or withholding action on any transaction based on material presented herein without pursuing direct counsel in an authorized jurisdiction. Transmitting consultation details does not establish an attorney-client relationship.
            </div>
          </div>

          {/* Sub-floor Copyright row */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-4 text-[10px] text-brand-gray-light/80 space-y-4 sm:space-y-0">
            <p>
              Copyright © 2026 Daniela Corapi Law Professional Corporation · Toronto, Ontario. All Rights Reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Daniela Corapi Law values client confidentiality strictly. All web intake information is processed in compliance with LSO professional standards and provincial regulations."); }} className="hover:text-brand-gold transition-colors">Privacy Charter</a>
              <a href="#" onClick={(e) => { e.preventDefault(); alert("This online brochure is for informational use only and is governed by Ontario Law Society directives."); }} className="hover:text-brand-gold transition-colors">Terms of Use</a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
