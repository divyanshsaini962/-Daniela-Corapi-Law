import React from 'react';
import { RATE_ITEMS } from '../data.ts';
import { 
  Scale, 
  Clock, 
  UserCheck, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Calculator, 
  Users, 
  Calendar,
  AlertTriangle,
  FileText
} from 'lucide-react';

interface MediationADRProps {
  onOpenConsultation: () => void;
}

export default function MediationADR({ onOpenConsultation }: MediationADRProps) {
  // Calculator state
  const [selectedService, setSelectedService] = React.useState('half-day-mediation');
  const [partiesCount, setPartiesCount] = React.useState(2);
  const [additionalFiles, setAdditionalFiles] = React.useState(false);
  
  // Accordion states
  const [cancellationOpen, setCancellationOpen] = React.useState(false);
  const [rosterRulesOpen, setRosterRulesOpen] = React.useState(false);

  // Fee calculation math
  const calculateTotalFee = () => {
    let base = 0;
    let extraPartyCost = 0;
    let partyLimit = 2;

    switch (selectedService) {
      case 'half-day-mediation':
        base = 1800;
        partyLimit = 2;
        extraPartyCost = partiesCount > partyLimit ? (partiesCount - partyLimit) * 300 : 0;
        break;
      case 'full-day-mediation':
        base = 3300;
        partyLimit = 2;
        extraPartyCost = partiesCount > partyLimit ? (partiesCount - partyLimit) * 450 : 0;
        break;
      case 'roster-mediation':
        base = 600; // Strict standard roster rate
        partyLimit = 2;
        extraPartyCost = partiesCount > partyLimit ? (partiesCount - partyLimit) * 150 : 0;
        break;
      case 'arbitration-daily':
        base = 4000;
        partyLimit = 2;
        extraPartyCost = partiesCount > partyLimit ? (partiesCount - partyLimit) * 500 : 0;
        break;
      case 'arbitration-hourly':
        base = 450 * 4; // Simulated baseline of 4 hours
        partyLimit = 2;
        extraPartyCost = partiesCount > partyLimit ? (partiesCount - partyLimit) * 100 : 0;
        break;
      default:
        base = 1800;
    }

    let fileSurcharge = additionalFiles ? 250 : 0;
    
    const subtotal = base + extraPartyCost + fileSurcharge;
    const perParty = parseFloat((subtotal / partiesCount).toFixed(2));
    
    return {
      subtotal,
      perParty,
      base,
      extraPartyCost,
      fileSurcharge
    };
  };

  const fees = calculateTotalFee();

  return (
    <section id="mediation-adr-section" className="py-20 bg-brand-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">Consensual Dispute Resolution</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream tracking-tight font-medium mt-1">
            Mediation & <span className="text-brand-gold italic">Arbitration Services</span>
          </h2>
          <div className="h-[2px] w-16 bg-brand-gold mx-auto mt-4 mb-4" />
          <p className="text-sm sm:text-base text-brand-gray-light leading-relaxed">
            As a neutral, Daniela T. Corapi brings executive Harvard negotiation expertise 
            and over a decade of trial experience to settle complex legal stalemates. We manage multi-party commercial, employment, and construction files.
          </p>
        </div>

        {/* Feature Banner Image */}
        <div className="w-full h-[300px] md:h-[400px] rounded border border-brand-gold/15 mb-16 overflow-hidden relative group shadow-2xl">
          <img src="/handshake.png" alt="Mediation Services" className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-brand-navy-dark/20 to-transparent pointer-events-none" />
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div id="neutre-card-mediator" className="p-8 rounded bg-brand-navy-light border border-brand-gold/10 hover:border-brand-gold/25 transition-all">
            <div className="w-10 h-10 rounded bg-brand-navy border border-brand-gold/30 flex items-center justify-center mb-6">
              <Scale className="h-5 w-5 text-brand-gold" />
            </div>
            <h3 className="font-serif text-xl font-normal text-brand-cream">Certified Mediator</h3>
            <p className="mt-4 text-xs sm:text-sm text-brand-gray-light leading-relaxed">
              Serving as an independent facilitator under custom retainers or the Ontario Mandatory Mediation roster. We lead high-stakes sessions to craft enforceable minutes of settlement before trial costs escalate.
            </p>
          </div>

          <div id="neutre-card-arbitrator" className="p-8 rounded bg-brand-navy-light border border-brand-gold/10 hover:border-brand-gold/25 transition-all">
            <div className="w-10 h-10 rounded bg-brand-navy border border-brand-gold/30 flex items-center justify-center mb-6">
              <UserCheck className="h-5 w-5 text-brand-gold" />
            </div>
            <h3 className="font-serif text-xl font-normal text-brand-cream">Independent Arbitrator</h3>
            <p className="mt-4 text-xs sm:text-sm text-brand-gray-light leading-relaxed">
              Drafting customized arbitration agreements, conducting streamlined private hearings, and delivering reliable, binding commercial awards in construction, partnership, and debt actions.
            </p>
          </div>

          <div id="neutre-card-investigator" className="p-8 rounded bg-brand-navy-light border border-brand-gold/10 hover:border-brand-gold/25 transition-all">
            <div className="w-10 h-10 rounded bg-brand-navy border border-brand-gold/30 flex items-center justify-center mb-6">
              <Clock className="h-5 w-5 text-brand-gold" />
            </div>
            <h3 className="font-serif text-xl font-normal text-brand-cream">Workplace Investigator</h3>
            <p className="mt-4 text-xs sm:text-sm text-brand-gray-light leading-relaxed">
              Retained by corporate entities, boards of directors, and institutions to investigate workplace harassment, human rights claims, codes of conduct infractions, and financial irregularities.
            </p>
          </div>
        </div>

        {/* Rates & Calculator Flex Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Rates Columns (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-brand-gold/20 pb-4">
              <h3 className="font-serif text-2xl text-brand-cream">Standard ADR Rate Schedules</h3>
              <p className="text-xs text-brand-gray-light mt-1">All private services are subject to current Law Society standards and simple written retainers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RATE_ITEMS.map((item) => (
                <div key={item.id} className="p-5 rounded border border-brand-gold/10 bg-brand-navy-light/40 hover:bg-brand-navy-light/60 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-serif text-xs uppercase tracking-widest text-brand-gold font-semibold">{item.title}</span>
                    <span className="font-serif text-base text-brand-cream font-bold">{item.rate}</span>
                  </div>
                  <p className="text-[11px] text-brand-gold/80 italic font-sans">{item.duration}</p>
                  <p className="text-xs text-brand-gray-light mt-3 leading-relaxed">{item.details}</p>
                  <p className="text-[10px] text-brand-cream/70 mt-2 font-mono">{item.partiesSupported}</p>
                </div>
              ))}
            </div>

            {/* Accordion Cancellation Policy & Roster notice */}
            <div className="space-y-3">
              <div className="border border-brand-gold/20 rounded overflow-hidden">
                <button
                  onClick={() => setCancellationOpen(!cancellationOpen)}
                  className="flex w-full items-center justify-between px-5 py-3.5 bg-brand-navy-dark text-left font-sans text-xs uppercase tracking-wider font-semibold text-brand-gold focus:outline-none"
                >
                  <span className="flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2 text-brand-gold" />
                    Mediation Cancellation Policy
                  </span>
                  {cancellationOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {cancellationOpen && (
                  <div className="px-5 py-4 text-xs text-brand-gray-light leading-relaxed bg-brand-navy/60 border-t border-brand-gold/10 space-y-2">
                    <p>
                      <strong>Notice period:</strong> Cancellations made more than 14 business days before the scheduled session are not subject to a cancellation fee.
                    </p>
                    <p>
                      <strong>Late Cancellation Fee:</strong> Sessions cancelled within 14 business days of scheduled date will incur a charge of 50% of the flat reservation cost. Within 5 business days, 100% of the flat rate is billed. Disbursements actually incurred (room bookings, travel) are always payable in full.
                    </p>
                  </div>
                )}
              </div>

              <div className="border border-brand-gold/20 rounded overflow-hidden">
                <button
                  onClick={() => setRosterRulesOpen(!rosterRulesOpen)}
                  className="flex w-full items-center justify-between px-5 py-3.5 bg-brand-navy-dark text-left font-sans text-xs uppercase tracking-wider font-semibold text-brand-gold focus:outline-none"
                >
                  <span className="flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-brand-gold" />
                    Ontario Rule 24.1 Mandatory Med Rule
                  </span>
                  {rosterRulesOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4 text-brand-gold" />}
                </button>
                {rosterRulesOpen && (
                  <div className="px-5 py-4 text-xs text-brand-gray-light leading-relaxed bg-brand-navy/60 border-t border-brand-gold/10">
                    <p>
                      For civil litigation filings in Toronto, Ottawa, and Windsor, mediation is mandatory under Rule 24.1 of the Rules of Civil Procedure. When selecting Daniela Corapi on the official LSO roster, statutory flat schedules govern up to the strict session limit, subject to required booking forms.
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Fee Calculator (Right - [PAGE 4] modern differentiator) */}
          <div className="lg:col-span-5 bg-brand-navy-light border border-brand-gold/25 p-6 sm:p-8 rounded shadow-2xl relative">
            
            <div className="flex items-center space-x-3 mb-6">
              <Calculator className="h-6 w-6 text-brand-gold" />
              <h3 className="font-serif text-xl font-normal text-brand-cream">Bespoke Fee Calculator</h3>
            </div>
            
            <p className="text-xs text-brand-gray-light mb-6">
              Select the service type and number of participating parties involved in your Ontario dispute to estimate total mediation retainers instantly.
            </p>

            {/* Selector list */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-brand-gold mb-2">Service Type</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-brand-navy border border-brand-gold/25 rounded px-3 py-2.5 text-xs text-brand-cream focus:outline-none focus:border-brand-gold cursor-pointer"
                >
                  <option value="half-day-mediation">Half-Day Private Mediation (3 Hours)</option>
                  <option value="full-day-mediation">Full-Day Private Mediation (7 Hours)</option>
                  <option value="roster-mediation">Ontario Rule 24.1 Roster Mediation</option>
                  <option value="arbitration-daily">Private Arbitration (Daily Rate)</option>
                  <option value="arbitration-hourly">Arbitration Motion/Award Drafting (Hourly block)</option>
                </select>
              </div>

              {/* Party slider or counters */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-brand-gold">Involved Litigating Parties</label>
                  <span className="text-xs text-brand-cream font-bold">{partiesCount} Parties</span>
                </div>
                <div className="flex items-center space-x-3 bg-brand-navy border border-brand-gold/10 p-2.5 rounded">
                  <Users className="h-4 w-4 text-brand-gold" />
                  <input
                    type="range"
                    min="2"
                    max="8"
                    step="1"
                    value={partiesCount}
                    onChange={(e) => setPartiesCount(parseInt(e.target.value))}
                    className="w-full accent-brand-gold cursor-pointer"
                  />
                </div>
                <p className="text-[10px] text-brand-gray-light mt-1.5 italic">
                  *Standard flat rates include up to 2 parties. Additional parties are billed a custom surcharge to offset intake prep.
                </p>
              </div>

              {/* Extra Document Surcharge Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded bg-brand-navy/50 border border-brand-gold/10">
                <div className="max-w-[80%]">
                  <p className="text-xs font-semibold text-brand-cream">Extensive Document Review</p>
                  <p className="text-[10px] text-brand-gray-light leading-normal">Check if your mediation brief exceeds 100 pages of relevant records.</p>
                </div>
                <input
                  type="checkbox"
                  checked={additionalFiles}
                  onChange={(e) => setAdditionalFiles(e.target.checked)}
                  className="h-4 w-4 rounded bg-brand-navy border border-brand-gold/30 text-brand-gold accent-brand-gold cursor-pointer"
                />
              </div>

              {/* Calculation Outcome Display */}
              <div className="mt-8 pt-6 border-t border-brand-gold/20 space-y-3">
                <div className="flex justify-between text-xs text-brand-gray-light">
                  <span>Base ADR Intake:</span>
                  <span className="font-mono text-brand-cream">${fees.base} CAD</span>
                </div>
                {fees.extraPartyCost > 0 && (
                  <div className="flex justify-between text-xs text-brand-gray-light">
                    <span>Extra Party Prep ({partiesCount - 2} parties):</span>
                    <span className="font-mono text-brand-cream">+${fees.extraPartyCost} CAD</span>
                  </div>
                )}
                {fees.fileSurcharge > 0 && (
                  <div className="flex justify-between text-xs text-brand-gray-light">
                    <span>Complex Document Review:</span>
                    <span className="font-mono text-brand-cream">+${fees.fileSurcharge} CAD</span>
                  </div>
                )}
                <div className="flex justify-between items-end border-t border-brand-gold/10 pt-3">
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-gold">Estimated Dispute Total:</span>
                  <span className="font-serif text-2xl font-bold text-brand-cream">${fees.subtotal} CAD</span>
                </div>
                <div className="flex justify-between text-[11px] text-brand-gray-light/95 italic pt-1">
                  <span>Billed Per Party:</span>
                  <span>~${fees.perParty} per party CAD</span>
                </div>
              </div>

              {/* Request Mediation CTA */}
              <div className="pt-4">
                <button
                  id="cta-request-mediation-calc"
                  onClick={onOpenConsultation}
                  className="w-full inline-flex items-center justify-center p-3.5 bg-brand-gold hover:bg-brand-gold-light text-brand-navy-dark font-sans font-semibold text-xs uppercase tracking-widest rounded transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-brand-gold/10"
                >
                  Request Mediation Services
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
