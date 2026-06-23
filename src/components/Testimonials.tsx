import React from 'react';
import { TESTIMONIALS } from '../data.ts';
import { Star, MessageSquare } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="client-testimonials-section" className="py-20 bg-brand-navy-dark border-t border-brand-gold/15 relative overflow-hidden">
      {/* Decorative ambient light */}
      <div className="absolute inset-x-0 bottom-0 h-[200px] bg-[radial-gradient(ellipse_at_bottom,rgba(200,170,100,0.05)_0%,transparent_80%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Trusted Advocacy</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream tracking-tight font-medium mt-1">
            Client <span className="text-brand-gold italic">Perspectives</span>
          </h2>
          <div className="h-[2px] w-16 bg-brand-gold mx-auto mt-4 mb-4" />
          <p className="text-sm sm:text-base text-brand-gray-light">
            Read about our collaborative dispute resolution successes from general contractors, boutique lawyers, and dismissed corporate executives across Ontario.
          </p>
        </div>

        {/* Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div 
              key={test.id}
              id={`testimonial-card-${test.id}`}
              className="p-8 rounded bg-brand-navy border border-brand-gold/10 flex flex-col justify-between hover:border-brand-gold/25 transition-all duration-300"
            >
              <div>
                {/* Stars and decoration */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                {/* Quote Content */}
                <blockquote className="font-serif text-[15px] italic text-brand-cream leading-relaxed font-light">
                  "{test.quote}"
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-4 border-t border-brand-gold/5">
                <p className="font-serif text-sm font-semibold text-brand-gold tracking-wide">{test.author}</p>
                <p className="text-[10px] text-brand-gray-light uppercase tracking-wider mt-0.5">{test.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Notice of legal advertising code */}
        <p className="text-center text-[9px] text-brand-gray-light/60 mt-14 max-w-2xl mx-auto uppercase tracking-wider leading-relaxed">
          *Disclaimers: Testimonials reflect specific factual outcomes on select Ontario files. Prior results do not guarantee similar awards or severance margins on subsequent claims.
        </p>

      </div>
    </section>
  );
}
