export interface PracticeArea {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string[];
  scopeItems: string[];
  proceduralApproach: string[];
  relatedSlugs: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "litigation",
    index: "01",
    title: "Litigation",
    shortTitle: "Litigation",
    tagline:
      "Civil, commercial, appellate and dispute resolution representation rooted in factual rigour.",
    summary:
      "Representation in original suits, interim relief applications, appeals, revisions, execution proceedings and disputed claims across civil and commercial matters.",
    overview: [
      "Effective litigation requires precision in pleadings, mastery over procedural frameworks and close scrutiny of documentary and oral evidence. Every dispute demands an objective evaluation of facts alongside applicable statutory remedies.",
      "Nayayam handles civil and commercial suits, injunction applications, recovery proceedings, appellate remedies, revisions and execution actions, maintaining disciplined preparation at every stage.",
    ],
    scopeItems: [
      "Civil suits for specific relief, recovery and contractual enforcement",
      "Temporary, mandatory and perpetual injunction proceedings",
      "Declaratory suits concerning legal rights, status and instruments",
      "First appeals, second appeals and miscellaneous civil appeals",
      "Civil revisions and supervisory petitions",
      "Execution proceedings and post-decree remedies",
      "Pre-litigation notices, record review and dispute strategy",
    ],
    proceduralApproach: [
      "Pre-institution evaluation of limitation, valuation, maintainability and documentary evidence",
      "Structured drafting of plaints, written statements, replies and interim applications",
      "Focused preparation of written submissions, chronologies and precedent compilations",
    ],
    relatedSlugs: [
      "constitutional-law",
      "real-estate-law",
      "consumer-disputes",
    ],
  },
  {
    slug: "service-law",
    index: "02",
    title: "Service Law",
    shortTitle: "Service Law",
    tagline:
      "Public employment, recruitment, promotion, seniority and disciplinary matters.",
    summary:
      "Legal representation and advisory support in recruitment disputes, appointment challenges, seniority, service conditions and departmental proceedings.",
    overview: [
      "Service jurisprudence governs the statutory and constitutional protections applicable to public servants and employees of statutory corporations, boards and public institutions.",
      "Nayayam undertakes service law matters involving recruitment processes, regularisation, transfers, promotions, pay fixation, pensionary benefits and disciplinary proceedings.",
    ],
    scopeItems: [
      "Recruitment disputes, selection criteria and merit list challenges",
      "Appointment, confirmation, regularisation and termination matters",
      "Promotion, cadre allocation and inter-se seniority disputes",
      "Service conditions, pay fixation and retiral / pensionary benefits",
      "Disciplinary inquiries, charge-sheets and penalty challenges",
      "Administrative representations and statutory service appeals",
    ],
    proceduralApproach: [
      "Review of service rules, cadre regulations, recruitment notifications and departmental orders",
      "Testing disciplinary and administrative decisions against principles of natural justice",
      "Assessment of statutory remedies alongside constitutional protections",
    ],
    relatedSlugs: ["labor-law", "constitutional-law", "litigation"],
  },
  {
    slug: "consumer-disputes",
    index: "03",
    title: "Consumer Disputes",
    shortTitle: "Consumer Disputes",
    tagline:
      "Protection of consumer rights, deficiency in service claims and product liability remedies.",
    summary:
      "Representation and advisory work under the Consumer Protection Act, 2019 addressing deficiency in service, unfair trade practices and contractual defaults.",
    overview: [
      "Consumer law provides accessible statutory mechanisms to address deficiency in services, defective goods, unfair trade practices and misleading terms in consumer-facing contracts.",
      "Nayayam advises and represents complainants as well as businesses in drafting consumer complaints, written versions, appeals and revisions before District, State and National Consumer Disputes Redressal Commissions.",
    ],
    scopeItems: [
      "Complaints concerning deficiency in services (banking, insurance, housing, healthcare and commercial services)",
      "Real estate builder-buyer delay and possession refund claims",
      "Unfair trade practices and unfair contract terms",
      "Defective goods and product liability proceedings",
      "Consumer appeals and revision petitions",
      "Execution of consumer commission orders and compensation awards",
    ],
    proceduralApproach: [
      "Calculation of pecuniary and territorial limits under the Consumer Protection Act, 2019",
      "Compilation of invoices, agreements, correspondence and deficiency records",
      "Clear drafting of pleadings and evidentiary affidavits",
    ],
    relatedSlugs: ["real-estate-law", "litigation", "corporate-compliance"],
  },
  {
    slug: "corporate-compliance",
    index: "04",
    title: "Corporate Compliance",
    shortTitle: "Corporate Compliance",
    tagline:
      "Regulatory governance, statutory filings, internal policies and risk mitigation.",
    summary:
      "Advisory support on statutory compliance frameworks, corporate governance policies, regulatory disclosures and commercial risk management.",
    overview: [
      "Sustained regulatory compliance protects corporate entities, directors and stakeholders from statutory penalties, operational disruption and avoidable litigation.",
      "Nayayam assists businesses and institutions in structuring internal compliance calendars, reviewing statutory obligations, drafting internal policies and responding to regulatory show-cause notices.",
    ],
    scopeItems: [
      "Statutory compliance reviews and regulatory risk assessments",
      "Board governance procedures, resolutions and statutory register compliance",
      "Drafting internal corporate policies, codes of conduct and employment handbooks",
      "Compliance auditing under commercial, labor and data governance norms",
      "Responses to regulatory notices and statutory show-cause proceedings",
      "Contractual compliance clauses and vendor audit terms",
    ],
    proceduralApproach: [
      "Mapping applicable central and state statutory obligations by business sector",
      "Identifying procedural gaps in filings, approvals and corporate records",
      "Preparing actionable compliance checklists and corrective documentation",
    ],
    relatedSlugs: ["company-law", "corporate-advising", "general-corporate"],
  },
  {
    slug: "real-estate-law",
    index: "05",
    title: "Real Estate Law",
    shortTitle: "Real Estate Law",
    tagline:
      "Title due diligence, RERA disputes, property transactions and land litigation.",
    summary:
      "Advisory, documentation and dispute resolution involving title examination, RERA proceedings, lease and conveyance instruments, possession and development matters.",
    overview: [
      "Immovable property matters intersect transfer laws, registration statutes, state urban regulations, RERA norms and civil remedies. Thorough verification of title and documentation is critical prior to both transactions and litigation.",
      "Nayayam assists clients in property title due diligence, conveyancing documentation, landlord-tenant disputes, RERA complaints and civil suits concerning ownership, partition and possession.",
    ],
    scopeItems: [
      "Title verification, chain-of-title due diligence and encumbrance review",
      "Drafting and review of agreements to sell, sale deeds, leases and joint development agreements",
      "Real Estate (Regulation and Development) Act (RERA) complaints and appeals",
      "Ownership, title, partition and possession suits",
      "Eviction, tenancy and commercial lease disputes",
      "Land allotment, mutation and property-related civil remedies",
    ],
    proceduralApproach: [
      "Inspection of registered title deeds, revenue records, sanction plans and allotment histories",
      "Alignment of transactional protections with statutory RERA and registration mandates",
      "Coordinated handling of documentary notices and property dispute proceedings",
    ],
    relatedSlugs: ["litigation", "consumer-disputes", "corporate-advising"],
  },
  {
    slug: "company-law",
    index: "06",
    title: "Company Law",
    shortTitle: "Company Law",
    tagline:
      "Corporate structuring, shareholder governance and statutory proceedings under the Companies Act, 2013.",
    summary:
      "Legal representation and advisory work covering the Companies Act, 2013, shareholder rights, board disputes, oppression and mismanagement and corporate restructuring.",
    overview: [
      "Company law governs the incorporation, management, fiduciary duties of directors, shareholder rights and statutory accountability of corporate bodies in India.",
      "Nayayam advises companies, promoters, directors and shareholders on statutory compliance under the Companies Act, 2013, charter document drafting and corporate dispute resolution.",
    ],
    scopeItems: [
      "Advisory under the Companies Act, 2013 and allied rules",
      "Drafting and amendment of Memorandum and Articles of Association",
      "Shareholder agreements, founder agreements and governance frameworks",
      "Oppression and mismanagement disputes and minority shareholder protection",
      "Director duties, board deadlocks and corporate secretarial compliance",
      "Insolvency, restructuring and winding-up advisory support",
    ],
    proceduralApproach: [
      "Examination of Articles of Association, shareholding structures and board minutes",
      "Evaluation of statutory remedies before corporate adjudicatory forums and civil courts",
      "Clear alignment between corporate agreements and mandatory provisions of the Companies Act, 2013",
    ],
    relatedSlugs: [
      "general-corporate",
      "corporate-compliance",
      "corporate-advising",
    ],
  },
  {
    slug: "labor-law",
    index: "07",
    title: "Labor Law",
    shortTitle: "Labor Law",
    tagline:
      "Workplace compliance, industrial disputes, employment contracts and statutory benefits.",
    summary:
      "Advisory and dispute resolution on employment contracts, workplace policies, termination matters, statutory labor codes and industrial relations.",
    overview: [
      "Sound employment practices balance statutory protections for employees with clear operational governance for employers under India's labor legislation and industrial dispute frameworks.",
      "Nayayam advises and represents parties in employment documentation, workplace disciplinary compliance, termination disputes, wage and benefit claims and statutory labor matters.",
    ],
    scopeItems: [
      "Drafting employment agreements, confidentiality undertakings and severance terms",
      "Advisory on statutory labor enactments and workforce compliance",
      "Industrial disputes, retrenchment, lay-off and wrongful termination claims",
      "Workplace disciplinary procedures and domestic inquiry compliance",
      "Gratuity, provident fund, bonus and statutory benefit disputes",
      "POSH compliance policies and internal committee advisory",
    ],
    proceduralApproach: [
      "Audit of HR policies, appointment terms and standing orders against applicable statutes",
      "Ensuring procedural fairness in notices, domestic inquiries and separation documentation",
      "Structured representation in labor dispute resolution and conciliation",
    ],
    relatedSlugs: ["service-law", "corporate-compliance", "litigation"],
  },
  {
    slug: "corporate-advising",
    index: "08",
    title: "Corporate Advising",
    shortTitle: "Corporate Advising",
    tagline:
      "Strategic commercial counsel, contract structuring and ongoing business advisory.",
    summary:
      "Practical legal opinions, commercial contract negotiation, risk allocation and ongoing advisory support for enterprises, startups and promoters.",
    overview: [
      "Growing enterprises require clear, timely legal counsel across daily commercial operations, contract negotiations, vendor relationships and strategic decision-making.",
      "Nayayam acts as an analytical legal sounding board—providing written legal opinions, contract reviews, commercial risk structuring and pre-dispute resolution guidance.",
    ],
    scopeItems: [
      "Written legal opinions on commercial, statutory and contractual questions",
      "Drafting, review and negotiation of MSAs, vendor, service and licensing agreements",
      "Pre-dispute commercial negotiation and settlement documentation",
      "Founder, partnership and joint venture advisory",
      "Legal due diligence and commercial risk memoranda",
      "Ongoing retainer advisory for businesses and institutions",
    ],
    proceduralApproach: [
      "Understanding commercial objectives alongside legal and regulatory boundaries",
      "Drafting plain, unambiguous contractual terms defining rights, indemnities and exit routes",
      "Early identification of dispute triggers prior to formal execution",
    ],
    relatedSlugs: [
      "general-corporate",
      "company-law",
      "corporate-compliance",
    ],
  },
  {
    slug: "general-corporate",
    index: "09",
    title: "General Corporate",
    shortTitle: "General Corporate",
    tagline:
      "Entity formation, commercial transactions, governance and corporate structuring.",
    summary:
      "Comprehensive legal support covering entity structuring, commercial agreements, investment documentation, regulatory filings and day-to-day corporate matters.",
    overview: [
      "General corporate practice encompasses the full lifecycle of a business entity—from incorporation and founder arrangements to commercial contracting, expansion and regulatory alignment.",
      "Nayayam supports domestic businesses, LLPs, startups and corporate entities with structured transactional drafting, governance hygiene and statutory coordination.",
    ],
    scopeItems: [
      "Entity structuring (Private Limited Companies, LLPs, Partnerships and Trusts)",
      "Shareholders', founders' and LLP agreements",
      "Commercial contracts, NDAs, MoUs, supply and distribution agreements",
      "Investment and equity/debt transactional documentation review",
      "Corporate secretarial coordination and statutory record structuring",
      "Cross-functional legal opinions for corporate transactions",
    ],
    proceduralApproach: [
      "Aligning corporate structure with commercial, tax and operational requirements",
      "Reviewing existing contracts and cap-table records prior to transactions",
      "Delivering cohesive, execution-ready corporate agreements",
    ],
    relatedSlugs: [
      "company-law",
      "corporate-advising",
      "intellectual-property",
    ],
  },
  {
    slug: "intellectual-property",
    index: "10",
    title: "Intellectual Property Rights (IPR)",
    shortTitle: "Intellectual Property (IPR)",
    tagline:
      "Trademark, copyright, brand protection, licensing and IP enforcement advisory.",
    summary:
      "Legal advisory, portfolio strategy, licensing documentation and enforcement remedies across trademarks, copyrights, designs and confidential know-how.",
    overview: [
      "Intellectual property assets represent core commercial value for enterprises, creators and technology-driven businesses. Protecting and enforcing brand identity, creative works and proprietary information requires timely statutory registration and vigilant enforcement.",
      "Nayayam advises on trademark and copyright strategy, licensing agreements, IP due diligence, cease-and-desist notices and infringement or passing-off disputes.",
    ],
    scopeItems: [
      "Trademark clearance review, prosecution advisory and opposition replies",
      "Copyright registration advisory, assignment and licensing agreements",
      "IP due diligence and brand protection strategy for businesses and startups",
      "Drafting technology transfer, software licensing and NDA/IP assignment clauses",
      "Infringement, passing-off notices and civil IP dispute representation",
      "Protection of trade secrets and proprietary business know-how",
    ],
    proceduralApproach: [
      "Audit of existing brand marks, domain names, creative works and employee IP assignments",
      "Clear chain-of-title verification in IP licensing and commercial contracts",
      "Measured pre-litigation enforcement notices prior to initiating civil remedies",
    ],
    relatedSlugs: [
      "general-corporate",
      "corporate-advising",
      "litigation",
    ],
  },
  {
    slug: "constitutional-law",
    index: "11",
    title: "Constitutional Law",
    shortTitle: "Constitutional Law",
    tagline:
      "Fundamental rights, judicial review of state action and public law remedies.",
    summary:
      "Legal research and representation in writ proceedings, fundamental rights protections, administrative fairness challenges and constitutional interpretation.",
    overview: [
      "Constitutional law defines the relationship between individuals, statutory authorities and the State within the framework of the Constitution of India. Matters in this domain examine legality, procedural fairness, proportionality and constitutional limitations.",
      "Nayayam prepares writ petitions, replies and legal research requiring structured analysis of constitutional text, statutory rules and administrative records.",
    ],
    scopeItems: [
      "Writ remedies and public law petitions",
      "Enforcement and protection of fundamental rights",
      "Judicial review of arbitrary or ultra vires administrative actions",
      "Challenges to delegated legislation, notifications and regulatory orders",
      "Principles of natural justice and procedural fairness in state action",
      "Constitutional interpretation and statutory validity analysis",
    ],
    proceduralApproach: [
      "Careful examination of maintainability, statutory context and administrative record",
      "Chronological marshalling of official correspondence and statutory notifications",
      "Precedent-backed legal submissions grounded in Indian constitutional jurisprudence",
    ],
    relatedSlugs: ["litigation", "service-law", "real-estate-law"],
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((area) => area.slug === slug);
}
