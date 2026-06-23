import React from 'react';
import { Mail, Phone, MapPin, Instagram, Clock, AlertTriangle, CheckCircle, Navigation } from 'lucide-react';
import { PRACTICE_AREAS } from '../data.ts';

interface ContactSectionProps {
  initialPracticeAreaId?: string;
}

export default function ContactSection({ initialPracticeAreaId = '' }: ContactSectionProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: initialPracticeAreaId,
    description: '',
    acceptedTerms: false,
  });

  const [submitted, setSubmitted] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  React.useEffect(() => {
    if (initialPracticeAreaId) {
      setFormData(prev => ({ ...prev, practiceArea: initialPracticeAreaId }));
    }
  }, [initialPracticeAreaId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Basic Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Please complete all primary fields (Name, Email, and Phone Number).');
      return;
    }
    if (!formData.acceptedTerms) {
      setErrorMsg('You must acknowledge the legal consultation disclaimer before transmitting information.');
      return;
    }

    // Success Simulation
    setSubmitted(true);
    // save to local storage safely
    try {
      const existing = localStorage.getItem('dc_consultations') || '[]';
      const list = JSON.parse(existing);
      list.push({
        ...formData,
        id: Date.now().toString(),
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('dc_consultations', JSON.stringify(list));
    } catch (e) {
      console.warn('Storage disabled or unavailable');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      practiceArea: '',
      description: '',
      acceptedTerms: false,
    });
    setSubmitted(false);
  };

  return (
    <section id="contact-form-section" className="py-20 bg-brand-navy border-t border-brand-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Warnings (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Confidential Case Review</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream mt-1">Initiate Contact</h2>
              <div className="h-[2px] w-12 bg-brand-gold mt-3 mb-6" />
              <p className="text-sm text-brand-gray-light leading-relaxed">
                Connect directly with our Toronto financial district hub to determine if your litigation matter, mediation briefing, or complex investigation is a strategic fit.
              </p>
            </div>

            {/* office markers */}
            <div className="space-y-4">
              <a 
                href="https://maps.google.com/?q=Toronto+ON+Financial+District" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-start p-4 bg-brand-navy-light/40 border border-brand-gold/10 hover:border-brand-gold/25 transition-colors rounded group"
              >
                <MapPin className="h-5 w-5 text-brand-gold mr-4 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-cream font-bold">Toronto Office Suite</h4>
                  <p className="text-xs text-brand-gray-light mt-1">
                    Bay Street Financial District<br />
                    Toronto, Ontario, Canada M5H 2Y2
                  </p>
                </div>
              </a>

              <div className="flex items-start p-4 bg-brand-navy-light/40 border border-brand-gold/10 rounded">
                <Clock className="h-5 w-5 text-brand-gold mr-4 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-cream font-bold">Response Committment</h4>
                  <p className="text-xs text-brand-gray-light mt-1">
                    Our intake desk responds within <strong>1 business day</strong> to all business queries.
                  </p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-brand-navy-light/40 border border-brand-gold/10 rounded">
                <Instagram className="h-5 w-5 text-brand-gold mr-4 mt-0.5 animate-pulse" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-cream font-bold">Digital Desk</h4>
                  <a 
                    href="https://instagram.com/lawyer_toronto" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs text-brand-gold hover:text-brand-gold-light mt-1 hover:underline block"
                  >
                    @lawyer_toronto on Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Strict Confidentiality Notice */}
            <div className="p-5 rounded bg-brand-navy-light/20 border border-brand-gold/10 relative">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-brand-cream font-bold">Important Notice</h4>
                  <p className="text-[11px] text-brand-gray-light mt-1.5 leading-relaxed">
                    Do not transmit confidential case briefs or proprietary documents via this public pipeline. Transmitting materials does not create an attorney-client relationship. You will not be a client of Daniela Corapi Law until we have carried out conflicts searches and formally agreed to act for you in writing.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Converting Form (7 Cols) */}
          <div className="lg:col-span-7 bg-brand-navy-light border border-brand-gold/20 p-6 sm:p-10 rounded shadow-2xl relative">
            
            {submitted ? (
              <div id="contact-success-frame" className="text-center py-12 animate-fadeIn space-y-6">
                <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/40 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-brand-gold" />
                </div>
                <h3 className="font-serif text-2xl text-brand-cream">Review Registered Successfully</h3>
                <p className="text-sm text-brand-gray-light max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Daniela T. Corapi's administrative coordinator has received your case outline regarding {PRACTICE_AREAS.find(a => a.id === formData.practiceArea)?.title || 'General Inquiries'}.
                </p>
                <div className="p-4 bg-brand-navy rounded border border-brand-gold/10 max-w-sm mx-auto text-left">
                  <p className="text-xs text-brand-cream font-semibold mb-1">What to expect next:</p>
                  <ul className="text-[11px] text-brand-gray-light space-y-1">
                    <li>• Conflict check initiation on our database</li>
                    <li>• Direct coordinator email within 1 business day</li>
                    <li>• Scheduling details for 20-min intake teleconference</li>
                  </ul>
                </div>
                <div>
                  <button
                    onClick={resetForm}
                    className="inline-flex text-xs uppercase tracking-widest font-bold text-brand-gold hover:text-brand-gold-light mt-4 focus:outline-none cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form id="consultation-request-form" onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-brand-cream">Request Consultation</h3>
                  <p className="text-xs text-brand-gray-light mt-1">Please outline your context. All initial submissions are triaged within one business day.</p>
                </div>

                {errorMsg && (
                  <div className="p-4 rounded border border-red-500/35 bg-red-500/5 text-xs text-red-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-brand-gold mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. John Doe"
                      className="w-full bg-brand-navy border border-brand-gold/20 rounded px-4 py-3 text-xs sm:text-sm text-brand-cream focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-brand-gold mb-2">Corporate Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. jdoe@company.com"
                      className="w-full bg-brand-navy border border-brand-gold/20 rounded px-4 py-3 text-xs sm:text-sm text-brand-cream focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-brand-gold mb-2">Direct Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="e.g. +1 (416) 555-0199"
                      className="w-full bg-brand-navy border border-brand-gold/20 rounded px-4 py-3 text-xs sm:text-sm text-brand-cream focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-brand-gold mb-2">Primary Practice Area</label>
                    <select
                      value={formData.practiceArea}
                      onChange={(e) => setFormData(prev => ({ ...prev, practiceArea: e.target.value }))}
                      className="w-full bg-brand-navy border border-brand-gold/20 rounded px-4 py-3 text-xs sm:text-sm text-brand-cream focus:outline-none focus:border-brand-gold transition-colors cursor-pointer"
                    >
                      <option value="">-- Select designated sector --</option>
                      {PRACTICE_AREAS.map(area => (
                        <option key={area.id} value={area.id}>{area.title}</option>
                      ))}
                      <option value="other-adr">Mediation / Arbitration Neutral Search</option>
                      <option value="workplace-investigation">Workplace Investigation Filing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-brand-gold mb-2">Summary description of dispute (Brief outline)</label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Provide a general high-level summary. Avoid transmitting confidential details."
                    className="w-full bg-brand-navy border border-brand-gold/20 rounded px-4 py-3 text-xs sm:text-sm text-brand-cream focus:outline-none focus:border-brand-gold transition-colors resize-none"
                  />
                </div>

                <div className="p-4 rounded bg-brand-navy/60 border border-brand-gold/10 flex items-start space-x-3.5">
                  <input
                    type="checkbox"
                    id="terms-accepted-checkbox"
                    checked={formData.acceptedTerms}
                    onChange={(e) => setFormData(prev => ({ ...prev, acceptedTerms: e.target.checked }))}
                    className="h-4.5 w-4.5 accent-brand-gold border-brand-gold/45 text-brand-gold rounded mt-0.5 cursor-pointer"
                  />
                  <label htmlFor="terms-accepted-checkbox" className="text-[11px] text-brand-gray-light leading-relaxed cursor-pointer select-none">
                    I acknowledge that transmitting information through this form does not form a retained solicitor-client relationship. I agree to the disclaimer specified on this service portal. *
                  </label>
                </div>

                <div>
                  <button
                    id="consultation-anchor-button"
                    type="submit"
                    className="w-full inline-flex items-center justify-center py-4 bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark font-sans font-bold text-xs uppercase tracking-widest rounded transition-all duration-300 shadow-lg hover:shadow-brand-gold/10 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    Transmit Information Request
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

        {/* [PAGE 5] Map Embed Placeholder */}
        <div id="toronto-financial-map" className="mt-20">
          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Office Geography</span>
            <h3 className="font-serif text-2xl text-brand-cream mt-0.5">Financial District Operations</h3>
          </div>
          
          <div className="relative w-full h-[360px] bg-brand-navy-light rounded border border-brand-gold/15 overflow-hidden flex flex-col justify-center items-center text-center p-6 group">
            <img src="/map.png" alt="Toronto Financial District Map" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-brand-navy-dark/60 group-hover:bg-brand-navy-dark/40 transition-colors duration-500 z-10" />
            
            <div className="relative z-20 flex flex-col items-center pointer-events-none">
              <div className="w-16 h-16 rounded-full border border-brand-gold/50 flex items-center justify-center bg-brand-navy/80 backdrop-blur shadow-inner mb-4 animate-spin-slow">
                <Navigation className="h-6 w-6 text-brand-gold transform rotate-45" />
              </div>

              <p className="text-base font-semibold tracking-wide text-brand-cream drop-shadow-md">Toronto Financial District Center</p>
              <p className="text-xs text-brand-cream/90 max-w-md mt-2 leading-relaxed drop-shadow-md font-medium">
                Serving the GTA, Golden Horseshoe, and All Ontario Administrative Venues. All client consultations can be facilitated via encrypted Zoom or in-person Bay Street assemblies.
              </p>
            </div>
            
            <div className="absolute bottom-4 right-4 text-[10px] text-brand-gold font-mono uppercase tracking-widest z-20 drop-shadow-md bg-brand-navy-dark/60 px-2 py-1 rounded backdrop-blur">
              Latitude: 43.6487° N, Longitude: 79.3817° W
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
