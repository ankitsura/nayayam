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
  forums: string[];
  relatedSlugs: string[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "constitutional-law",
    index: "01",
    title: "Constitutional and Writ Litigation",
    shortTitle: "Constitutional & Writ",
    tagline: "Public law remedies, judicial review and protection of fundamental rights.",
    summary:
      "Representation and legal research in writ petitions under Articles 226 and 32 involving judicial review of state action, statutory validity and constitutional interpretation.",
    overview: [
      "Constitutional and writ litigation addresses the relationship between the citizen, statutory bodies and the State within the framework of the Constitution of India. Matters in this domain examine legality, procedural fairness, proportionality and adherence to constitutional limitations.",
      "Nayayam prepares and argues writ petitions, counter-affidavits and rejoinders requiring structured analysis of constitutional text, precedent and administrative records, subject to the jurisdiction of the High Courts and the Supreme Court of India.",
    ],
    scopeItems: [
      "Article 226 proceedings before High Courts",
      "Article 32 proceedings before the Supreme Court of India, where applicable",
      "Fundamental rights enforcement and constitutional protections",
      "Judicial review of administrative and executive actions",
      "Public law remedies including certiorari, mandamus, prohibition and quo warranto",
      "Writ jurisdiction challenges to arbitrary or ultra vires state measures",
      "Constitutional interpretation and validity of statutory rules or notifications",
    ],
    proceduralApproach: [
      "Examination of jurisdictional maintainability, alternative remedies and delay considerations",
      "Chronological marshalling of official records, correspondence and statutory notifications",
      "Precedent-backed legal submissions grounded in Supreme Court and High Court jurisprudence",
    ],
    forums: [
      "Supreme Court of India",
      "Punjab and Haryana High Court",
      "Other High Courts (through appropriate professional arrangements)",
    ],
    relatedSlugs: ["government-authorities", "tenders-procurement", "legal-advisory"],
  },
  {
    slug: "civil-litigation",
    index: "02",
    title: "Civil Litigation",
    shortTitle: "Civil Litigation",
    tagline: "Original-side suits, appellate remedies and execution of decrees.",
    summary:
      "Handling civil suits, injunctions, declaratory and recovery actions, appeals, revisions and execution proceedings across original and appellate civil jurisdictions.",
    overview: [
      "Civil disputes require precision in pleadings, mastery over procedural rules under the Code of Civil Procedure, 1908, and close attention to documentary and oral evidence.",
      "The practice undertakes original-side civil suits, interim injunction applications, civil appeals, revisions and execution proceedings, focusing on clear framing of issues and disciplined case management.",
    ],
    scopeItems: [
      "Civil suits for specific relief, damages and contractual enforcement",
      "Recovery proceedings and monetary claims",
      "Temporary, mandatory and perpetual injunctions",
      "Declaratory suits concerning legal status, rights and instruments",
      "Regular First Appeals, Regular Second Appeals and miscellaneous civil appeals",
      "Civil revisions under statutory and supervisory jurisdiction",
      "Execution proceedings and post-decree remedies",
      "Original-side civil matters",
    ],
    proceduralApproach: [
      "Comprehensive pre-institution evaluation of limitation, valuation, court fee and territorial jurisdiction",
      "Drafting of plaints, written statements, replications and interim relief applications",
      "Structured review of evidentiary documents, cross-examination notes and appellate grounds",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "District and Civil Courts in Chandigarh, Punjab and Haryana",
      "Supreme Court of India (Special Leave Petitions in civil matters)",
    ],
    relatedSlugs: ["land-property", "commercial-litigation", "legal-advisory"],
  },
  {
    slug: "land-property",
    index: "03",
    title: "Land and Property Law",
    shortTitle: "Land & Property",
    tagline: "Title examination, possession disputes, acquisition and development allotments.",
    summary:
      "Litigation and advisory work concerning ownership and title, possession, partition, land acquisition, revenue proceedings and development authority disputes.",
    overview: [
      "Disputes involving immovable property frequently intersect civil law, transfer statutes, state revenue codes and urban development regulations. Resolving them requires tracing chains of title, revenue entries and statutory allotment records.",
      "Nayayam handles civil, revenue and writ proceedings relating to land ownership, possession, inheritance, land acquisition compensation, eviction and disputes with urban development authorities.",
    ],
    scopeItems: [
      "Ownership and title disputes involving urban and agricultural property",
      "Possession, dispossession and mesne profits disputes",
      "Partition and inheritance proceedings among co-owners and legal heirs",
      "Land acquisition challenges and compensation enhancement references",
      "Revenue proceedings and mutation entries",
      "Eviction proceedings under applicable tenancy and public premises statutes",
      "Land allotment, resumption and cancellation disputes",
      "Development authority disputes",
      "Property-related civil and appellate litigation",
    ],
    proceduralApproach: [
      "Verification of registered deeds, revenue records (jamabandis/mutations) and allotment histories",
      "Coordination between civil court suits, statutory appeals and High Court writ jurisdiction",
      "Detailed analysis of state-specific land and urban development enactments",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "Civil and Revenue Courts",
      "Supreme Court of India",
    ],
    relatedSlugs: ["civil-litigation", "government-authorities", "constitutional-law"],
  },
  {
    slug: "government-authorities",
    index: "04",
    title: "Government Authorities and Public Bodies",
    shortTitle: "Public Authorities",
    tagline: "Disputes involving statutory boards, municipal corporations and development authorities.",
    summary:
      "Representation in matters concerning DDA, MCD, HSVP, HSIIDC and other statutory bodies involving administrative decisions, allotments and regulatory actions.",
    overview: [
      "Interactions with statutory authorities and municipal bodies are governed by parent enactments, subordinate rules, standing policies and constitutional standards of fairness.",
      "Drawing on experience in matters concerning the Delhi Development Authority (DDA) and Municipal Corporation of Delhi (MCD), as well as state bodies such as HSVP and HSIIDC, the practice assists in challenging or responding to administrative orders, allotment actions and regulatory measures.",
    ],
    scopeItems: [
      "Matters involving the Delhi Development Authority (DDA)",
      "Matters involving the Municipal Corporation of Delhi (MCD)",
      "Matters involving Haryana Shehri Vikas Pradhikaran (HSVP)",
      "Matters involving Haryana State Industrial and Infrastructure Development Corporation (HSIIDC)",
      "Proceedings concerning other statutory authorities and public bodies",
      "Administrative decisions, show-cause notices and cancellation orders",
      "Regulatory disputes and statutory licensing actions",
      "Allotment, lease, conversion and resumption disputes",
      "Judicial review of public authority actions",
    ],
    proceduralApproach: [
      "Scrutiny of parent statutes, allotment brochures, departmental policies and file notings",
      "Assessment of statutory appellate or revisional remedies vis-à-vis writ jurisdiction",
      "Testing administrative orders against natural justice, jurisdiction and proportionality",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "Delhi High Court (through appropriate professional arrangements)",
      "Statutory Appellate Authorities and Tribunals",
      "Supreme Court of India",
    ],
    relatedSlugs: ["constitutional-law", "tenders-procurement", "land-property"],
  },
  {
    slug: "tenders-procurement",
    index: "05",
    title: "Government Tenders and Public Procurement",
    shortTitle: "Tenders & Procurement",
    tagline: "Bid evaluation challenges, tender interpretation, debarment and public contracts.",
    summary:
      "Legal representation and analysis in public procurement disputes, bid disqualifications, eligibility interpretation, blacklisting and judicial review of tender processes.",
    overview: [
      "Public procurement involves strict compliance with Notice Inviting Tender (NIT) conditions, financial and technical eligibility norms, and constitutional principles governing distribution of state largesse.",
      "Nayayam handles time-sensitive tender disputes, evaluation challenges, blacklisting and debarment proceedings, and contractual disputes arising from public works and supply contracts.",
    ],
    scopeItems: [
      "Government tender disputes and NIT challenges",
      "Technical and financial bid evaluation disputes",
      "Interpretation of eligibility criteria and experience conditions",
      "Blacklisting, debarment and suspension proceedings",
      "Public procurement compliance and representation",
      "Post-award contractual disputes and forfeiture of earnest money / bank guarantees",
      "Judicial review of tender rejection or arbitrary award processes",
    ],
    proceduralApproach: [
      "Line-by-line review of tender documents, corrigenda, pre-bid clarifications and evaluation minutes",
      "Rapid preparation of writ petitions and interim stay applications where public interest and procedural illegality intersect",
      "Analysis of Supreme Court jurisprudence on scope of judicial review in commercial tenders",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "Supreme Court of India",
      "Other High Courts (through appropriate professional arrangements)",
    ],
    relatedSlugs: ["government-authorities", "constitutional-law", "commercial-litigation"],
  },
  {
    slug: "commercial-litigation",
    index: "06",
    title: "Commercial and Corporate Litigation",
    shortTitle: "Commercial Litigation",
    tagline: "Contractual disputes, commercial suits and arbitration-related court proceedings.",
    summary:
      "Representation in commercial disputes, contractual interpretation, commercial recovery actions and court proceedings connected with domestic arbitration.",
    overview: [
      "Commercial disputes require a clear grasp of contractual allocation of risk, commercial statutory frameworks and timely procedural remedies under the Commercial Courts Act, 2015 and the Arbitration and Conciliation Act, 1996.",
      "The practice advises and represents parties in commercial suits, contractual breaches, recovery claims and arbitration-ancillary court applications.",
    ],
    scopeItems: [
      "Commercial suits before Commercial Courts and High Court jurisdictions",
      "Contractual disputes involving supply, service, infrastructure and commercial agreements",
      "Business and shareholder/partnership disputes",
      "Commercial recovery and summary proceedings",
      "Arbitration-related court litigation (Sections 9, 11, 34 and 37 proceedings)",
      "Contract interpretation and breach-of-warranty claims",
      "Corporate disputes before appropriate civil and statutory forums",
    ],
    proceduralApproach: [
      "Audit of commercial agreements, dispute resolution clauses, notices and correspondence trails",
      "Compliance with pre-institution mediation requirements where statutorily mandated",
      "Focused drafting aimed at evidentiary clarity and commercial enforceability",
    ],
    forums: [
      "Commercial Courts in Chandigarh, Punjab and Haryana",
      "Punjab and Haryana High Court",
      "Supreme Court of India",
    ],
    relatedSlugs: ["civil-litigation", "tenders-procurement", "legal-advisory"],
  },
  {
    slug: "service-matters",
    index: "07",
    title: "Service and Employment Matters",
    shortTitle: "Service Matters",
    tagline: "Public employment, recruitment, seniority and disciplinary proceedings.",
    summary:
      "Litigation and advisory representation in recruitment disputes, appointment matters, promotion and seniority challenges, service conditions and departmental inquiries.",
    overview: [
      "Service jurisprudence governs the statutory and constitutional safeguards applicable to public servants and employees of statutory corporations and institutions.",
      "Nayayam undertakes service matters before High Courts and administrative tribunals involving recruitment processes, service conditions, promotions and disciplinary actions.",
    ],
    scopeItems: [
      "Recruitment disputes, selection criteria and merit list challenges",
      "Appointment, regularisation and termination matters",
      "Promotion, cadre allocation and seniority disputes",
      "Service conditions, pay fixation and pensionary benefits",
      "Disciplinary proceedings, charge-sheets and departmental inquiry challenges",
      "Administrative service disputes before tribunals and High Courts",
    ],
    proceduralApproach: [
      "Review of service rules, recruitment advertisements, Cadre Rules and departmental orders",
      "Evaluation of Central Administrative Tribunal (CAT) or High Court jurisdiction",
      "Assessment of procedural fairness and natural justice in disciplinary inquiries",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "Central Administrative Tribunal (Chandigarh Bench)",
      "Supreme Court of India",
    ],
    relatedSlugs: ["constitutional-law", "government-authorities", "legal-advisory"],
  },
  {
    slug: "criminal-litigation",
    index: "08",
    title: "Criminal Litigation",
    shortTitle: "Criminal Litigation",
    tagline: "Bail remedies, quashing petitions, criminal appeals and procedural safeguards.",
    summary:
      "Representation in bail and anticipatory bail applications, criminal appeals, revisions, quashing petitions and statutory procedural remedies.",
    overview: [
      "Criminal litigation engages fundamental questions of personal liberty, procedural regularity and evidentiary sufficiency under India's criminal procedure and penal codes.",
      "The practice represents clients in bail applications, quashing petitions, criminal revisions and appeals, approaching each matter with careful attention to statutory safeguards and case records.",
    ],
    scopeItems: [
      "Regular bail proceedings",
      "Anticipatory bail applications",
      "Criminal appeals against conviction or acquittal",
      "Criminal revisions against interlocutory or final orders",
      "Quashing proceedings of FIRs and criminal complaints under inherent High Court jurisdiction",
      "Criminal procedural remedies and statutory compliance applications",
    ],
    proceduralApproach: [
      "Thorough scrutiny of FIRs, charge-sheets, custody records and statutory timelines",
      "Examination of procedural compliance under applicable criminal procedure statutes",
      "Careful drafting of bail, revision and quashing petitions supported by authoritative precedent",
    ],
    forums: [
      "Punjab and Haryana High Court",
      "Sessions and Magisterial Courts",
      "Supreme Court of India",
    ],
    relatedSlugs: ["constitutional-law", "civil-litigation", "legal-advisory"],
  },
  {
    slug: "legal-advisory",
    index: "09",
    title: "Legal Research and Advisory",
    shortTitle: "Research & Advisory",
    tagline: "Reasoned legal opinions, statutory interpretation and structured litigation strategy.",
    summary:
      "In-depth legal opinions, statutory and regulatory analysis, case-law research, pleading drafting, documentary examination and pre-litigation strategy.",
    overview: [
      "Effective legal decisions begin long before a petition is filed in court. Sound advisory work clarifies legal exposure, identifies statutory thresholds and prevents avoidable procedural defects.",
      "Nayayam provides detailed legal opinions, legislative and regulatory interpretation, exhaustive precedent research and structured litigation strategy papers for individuals, enterprises and assisting counsel.",
    ],
    scopeItems: [
      "Written legal opinions on complex statutory and constitutional questions",
      "Statutory interpretation and legislative analysis",
      "Comprehensive Supreme Court and High Court case-law research",
      "Legal drafting of notices, plaints, writ petitions, SLPs and agreements",
      "Regulatory analysis across public law and commercial enactments",
      "Administrative law research and policy compliance review",
      "Pre-litigation strategy and appellate risk assessment",
      "Documentary examination and record auditing",
    ],
    proceduralApproach: [
      "Exhaustive verification of primary statutory texts, amendments and notifications",
      "Identification of binding High Court and Supreme Court precedents and conflicting benches",
      "Clear, actionable written opinions separating settled law from arguable propositions",
    ],
    forums: [
      "Advisory Chambers — Chandigarh",
      "Consultative support across Supreme Court and High Court matters",
    ],
    relatedSlugs: ["constitutional-law", "civil-litigation", "commercial-litigation"],
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((area) => area.slug === slug);
}
