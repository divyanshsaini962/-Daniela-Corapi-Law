import { PracticeArea, Testimonial, CredentialTimeline, RateItem } from './types.ts';

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'employment-law',
    title: 'Employment Law',
    shortDescription: 'Defending workplace rights, parsing wrongful dimissal, constructive dismissal, and defending or raising human rights issues.',
    fullDescription: 'Workplace issues require rapid, clear counsel to preserve rights and outline options. We act for both senior employees seeking fair severance packages and employers aiming for smooth, risk-managed staff reorganizations. Our expertise covers statutory compliance, high-value severance negotiation, constructive dismissal litigation, and Human Rights Tribunal of Ontario advocacy.',
    iconName: 'Briefcase',
    frequentCases: [
      'Wrongful dismissal & severance package reviews',
      'Constructive dismissal and toxic work environments',
      'Human rights discrimination & accommodation claims',
      'Executive employment contracts & non-competition advice',
      'Statutory terminations under the Ontario Employment Standards Act'
    ],
    faqs: [
      {
        question: 'What is the standard severance in Ontario under common law?',
        answer: 'While statutory minimums outline a baseline of 1 week per year, common law "reasonable notice" frequently ranges up to 1 month per year of service, capped generally around 24 months. Factors like age, length of service, character of employment, and ease of re-employment play critical roles.'
      },
      {
        question: 'What is constructive dismissal?',
        answer: 'Constructive dismissal occurs when an employer unilaterally makes a substantial change to a fundamental term of your employment contract (like cutting salary, demotion, or forcing relocation) without your consent, or allows a toxic work environment to persist, forcing you to resign.'
      }
    ]
  },
  {
    id: 'civil-litigation',
    title: 'Civil Litigation',
    shortDescription: 'Resolving complex contract disputes, negligence complaints, and debt recovery strategies through precise trial preparation.',
    fullDescription: 'We handle multi-tiered legal disputes with robust trial strategies and practical dispute resolution alternatives. From commercial breach of contract actions to defense against civil negligence, we ensure you navigate Ontario\'s Superior Court of Justice with clear tactical advantages.',
    iconName: 'Gavel',
    frequentCases: [
      'Breach of contract and commercial disputes',
      'Debt recovery, enforcement, and asset tracing',
      'Civil fraud and conversion recovery',
      'Negligence claims and liability disputes',
      'Injunctions and urgent preservation orders'
    ],
    faqs: [
      {
        question: 'What are the limitation periods for starting a lawsuit in Ontario?',
        answer: 'Under the Ontario Limitations Act, the general basic limitation period is two years from the day the claim was first discovered. Missing this deadline almost always bars you from bringing the action.'
      },
      {
        question: 'How long does a civil lawsuit typically take in Toronto?',
        answer: 'Depending on complexity and court system backlog, a standard civil litigation case can take anywhere from 18 months to 3 years to reach progress or trial. However, strategic mediations and motions can resolve matters far sooner.'
      }
    ]
  },
  {
    id: 'construction-law',
    title: 'Construction Law',
    shortDescription: 'Navigating Ontario builder liens, deficiency claims, delay disputes, and prompt-payment adjudication.',
    fullDescription: 'Under the revamped Ontario Construction Act, prompt payment and mandatory adjudication dictate strict timelines. We represent general contractors, developers, material suppliers, and specialized sub-trades in registering liens, vacating claims, and managing developer-owner disputes.',
    iconName: 'Wrench',
    frequentCases: [
      'Construction lien registration, preservation, and enforcement',
      'Deficiency and workmanship claims for commercial builds',
      'Delay claim analysis and contract reviews',
      'Prompt payment dispute resolution and standard adjudications',
      'Bonding and warranty dispute resolution'
    ],
    faqs: [
      {
        question: 'What is the deadline to preserve a construction lien in Ontario?',
        answer: 'Under the Construction Act, a lien claimant must preserve their lien within 60 days from the date of abandonment, termination, or substantial performance of the prime contract/sub-contract.'
      },
      {
        question: 'What is prompt payment adjudication?',
        answer: 'It is a rapid, intermediate disputing resolution stream through the ODACC where an appointed adjudicator makes a binding interim decision in weeks regarding progress payments and work values to keep projects moving.'
      }
    ]
  },
  {
    id: 'criminal-regulatory',
    title: 'Criminal & Regulatory Law',
    shortDescription: 'Providing robust white-collar defense, regulatory investigations representing corporations, and compliance advocacy.',
    fullDescription: 'We represent professionals and corporate executives facing investigations by administrative tribunals, environment bodies, securities regulators, or professional licensing committees. Our aim is to prevent charges from of-the-record disputes, or mount a diligent defence where necessary.',
    iconName: 'ShieldAlert',
    frequentCases: [
      'Regulatory compliance audit representation',
      'White-collar financial crime defence (fraud, tax matters)',
      'Occupational Health & Safety Act (OHSA) incident investigations',
      'Professional standards, disciplinary hearings, and appeals',
      'Provincial offences defense (Provincial Offences Act)'
    ],
    faqs: [
      {
        question: 'Do I have to speak to regulatory inspectors without a lawyer?',
        answer: 'While you have certain compliance obligations under provincial inspection acts, you have constitutional protections when an inspection shifts to a criminal or penal investigation. Seeking advice immediately protects your rights.'
      },
      {
        question: 'What is a regulatory versus criminal offense?',
        answer: 'Regulatory offenses (or public welfare offenses) govern conduct in business or environmental spheres (e.g., environmental contamination or workplace safety violations) and focus on public welfare rather than traditional criminal culpability. Penalties often focus on heavy fines, but can include jail, making top-tier advocacy essential.'
      }
    ]
  },
  {
    id: 'professional-negligence',
    title: 'Professional Negligence',
    shortDescription: 'Asserting claims or defending complex liability disputes involving lawyers, accountants, or architects.',
    fullDescription: 'When high-value professionals breach standard duties of care, the financial and reputational fallout is intense. We guide clients through holding negligent advisors accountable, analyzing complex records in professional law, architecture failures, or accounting errors with elite standard reviews.',
    iconName: 'ShieldCheck',
    frequentCases: [
      'Legal malpractice claims regarding botched transactions or missed deadlines',
      'Accountant negligence in tax filings or corporate audits',
      'Architect and engineering design failure disputes',
      'Real estate broker duty breaches',
      'Medical malpractice consultation referrals'
    ],
    faqs: [
      {
        question: 'What is the standard of care in a professional negligence action?',
        answer: 'A professional is not held to a standard of perfection. Instead, they are measured against the skill and care of a reasonably competent peer in the exact sector under identical circumstances. Proving negligence requires showing a departure from that standard.'
      },
      {
        question: 'Do we handle defending professionals?',
        answer: 'Yes, we represent selective professionals and corporations facing negligence complaints, providing objective audit risk advice and rigorous defense briefs before the courts.'
      }
    ]
  },
  {
    id: 'commercial-litigation',
    title: 'Commercial Litigation',
    shortDescription: 'Managing complex shareholder disputes, partnership breakdowns, corporate fraud, and business asset preservation.',
    fullDescription: 'We protect commercial assets and corporate governance integrity. Working on tight timelines, our firm resolves partner impasses, blocks minority shareholder oppression, recovers misappropriated resources, and defends fiduciary standards.',
    iconName: 'Building2',
    frequentCases: [
      'Shareholder oppression remedy disputes',
      'Partnership breakdown and corporate dissolutions',
      'Misrepresentation, conspiracy, and commercial fraud',
      'Derivative actions on behalf of corporation interests',
      'Fiduciary duty violations and post-intent injunctions'
    ],
    faqs: [
      {
        question: 'What is a shareholder oppression remedy?',
        answer: 'Under the Ontario Business Corporations Act, if corporate affairs are conducted in a manner that is oppressive, unfairly prejudicial, or unfairly disregards a security holder\'s interests, the court can make broad corrections, including ordering share buyouts.'
      },
      {
        question: 'Can I get an injunction to freeze joint bank accounts during an active dispute?',
        answer: 'Yes, in outstanding commercial cases of fraud or active dissipation of assets, we can seek an urgent interlocutory injunction (such as a Mareva injunction) to freeze assets, subject to strict legal thresholds.'
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Daniela's tactical leadership in our major contractor claim saved us months of court delays. She understands construction law in Ontario thoroughly and didn't waste a dollar of our budget.",
    author: "M. Harrison",
    role: "President, Vanguard Construction Group Ltd., Toronto",
    rating: 5
  },
  {
    id: '2',
    quote: "As a mediator, Ms. Corapi cuts through high-conflict impasses effortlessly. Her Harvard Negotiation training was on full display—she managed two extremely combative parties and guided us to a signed minutes of settlement by dinner.",
    author: "R. Sterling",
    role: "Senior Litigation Counsel, Bay Street Boutique",
    rating: 5
  },
  {
    id: '3',
    quote: "I was wrongfully dismissed after 14 years of executive leadership. Daniela immediately took charge, bypassed the junior-heavy law firms, and secured a custom severance layout that was 45% higher than the initial offer.",
    author: "S. Patel",
    role: "Former VP of Logistics, North-East Tech Corp",
    rating: 5
  }
];

export const CREDENTIALS: CredentialTimeline[] = [
  {
    year: '2016 - Present',
    title: 'Founding Partner & Senior Solicitor',
    institution: 'Daniela Corapi Law Professional Corporation',
    description: 'Boutique litigation counsel, independent arbitration services, workplace investigations, and private mediation based out of downtown Toronto.'
  },
  {
    year: '2015',
    title: 'Negotiation & Leadership Certification',
    institution: 'Harvard Law School — Program on Negotiation',
    description: 'Specialized executive credential focusing on advanced consensus-building, multi-party complex settlements, and strategic transactional mediation.'
  },
  {
    year: '2013 - Present',
    title: 'Affiliated Investigator, Mediator & Arbitrator',
    institution: 'ADR Chambers Toronto',
    description: 'Independent neutral assigned to high-stakes commercial disputes, municipal, and institutional investigations province-wide.'
  },
  {
    year: '2011',
    title: 'Admitted to the Ontario Bar',
    institution: 'Law Society of Ontario (LSO)',
    description: 'Admitted in good standing to practice as a Barrister and Solicitor in all courts across the Province of Ontario.'
  },
  {
    year: '2010',
    title: 'Juris Doctor (J.D.) Law Degree',
    institution: 'University of Toronto Faculty of Law',
    description: 'Graduated with specialized concentrations in Trial Advocacy, Dispute Resolution, and Commercial Civil Codes.'
  }
];

export const RATE_ITEMS: RateItem[] = [
  {
    id: 'half-day-mediation',
    title: 'Half-Day Private Mediation',
    duration: '3 Hours of Active Session',
    rate: '$1,800',
    details: 'Includes 2 hours of case-summary preparation, review of mediation briefs, pre-session conferences, and subsequent follow-up if needed.',
    partiesSupported: 'Up to 2 parties (Additional parties: $300/each)'
  },
  {
    id: 'full-day-mediation',
    title: 'Full-Day Private Mediation',
    duration: '7 Hours of Active Session',
    rate: '$3,300',
    details: 'Comprehensive solution including deep prep work, full digital portal review, and continuous mediation extending towards minute drafting.',
    partiesSupported: 'Up to 2 parties (Additional parties: $450/each)'
  },
  {
    id: 'roster-mediation',
    title: 'Ontario Roster Rate Mediation',
    duration: 'Strict 3-Hour Baseline',
    rate: '$600',
    details: 'Conducted in strict compliance with the Ontario Mandatory Mediation Program (Rule 24.1). Excludes complex multi-brief intake preps.',
    partiesSupported: '2 Parties (Regulated Schedule)'
  },
  {
    id: 'arbitration-daily',
    title: 'Private Arbitration Daily Rate',
    duration: 'Per Hearing Day (Up to 8 hours)',
    rate: '$4,000',
    details: 'Standard hearing rate. Covers live evidence intake, managing administrative procedure, and initial pre-hearing administrative sessions.',
    partiesSupported: 'Comprehensive Panel / Party Neutral'
  },
  {
    id: 'arbitration-hourly',
    title: 'Interim & Decision Writing Hourly',
    duration: 'Per hour, pre & post-hearing',
    rate: '$450/hr',
    details: 'Applicable to formal award drafting, interlocutory motion orders, procedural direction reviews, and complex evidentiary analysis.',
    partiesSupported: 'Hourly service review'
  }
];
