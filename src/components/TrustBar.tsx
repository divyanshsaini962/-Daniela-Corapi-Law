import React from 'react';
import { Calendar, Briefcase, Award, GraduationCap } from 'lucide-react';

export default function TrustBar() {
  const trusts = [
    {
      icon: <Calendar className="h-5 w-5 text-brand-gold flex-shrink-0" />,
      text: '10+ Years Experience',
      sub: 'Ontario Litigator'
    },
    {
      icon: <Briefcase className="h-5 w-5 text-brand-gold flex-shrink-0" />,
      text: '6 Core Practice Areas',
      sub: 'Civil & Commercial Law'
    },
    {
      icon: <Award className="h-5 w-5 text-brand-gold flex-shrink-0" />,
      text: 'ADR Chambers Certified',
      sub: 'Mediator & Arbitrator'
    },
    {
      icon: <GraduationCap className="h-5 w-5 text-brand-gold flex-shrink-0" />,
      text: 'Harvard Law (PON)',
      sub: 'Negotiation Credentials'
    },
  ];

  return (
    <div id="trust-bar" className="bg-brand-navy-dark border-b border-brand-gold/15 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 items-center division-x divide-brand-gold/10">
          {trusts.map((t, idx) => (
            <div 
              key={idx} 
              id={`trust-metric-${idx}`}
              className="flex items-center space-x-3.5 px-3 md:px-6 justify-center md:justify-start"
            >
              <div className="p-2.5 rounded bg-brand-navy-light/60 border border-brand-gold/15">
                {t.icon}
              </div>
              <div>
                <p className="font-serif text-sm sm:text-base font-medium text-brand-cream tracking-wide">{t.text}</p>
                <p className="text-[11px] font-sans text-brand-gray-light uppercase tracking-wider">{t.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
