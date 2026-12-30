export type PillarKey = "equip" | "supply" | "grow";
export type Accent = "gold" | "coral" | "sky" | "mint";

export const pillars: Record<PillarKey, { name: string; line: string; accent: Accent }> = {
  equip: { name: "Equip & maintain", line: "The machines care runs on — supplied, installed and kept working.", accent: "mint" },
  supply: { name: "Supply & build", line: "The products, buildings and supply chains behind every facility.", accent: "gold" },
  grow: { name: "Fund, run & grow", line: "The money, operations and know-how to make it last.", accent: "coral" },
};

export type Service = {
  slug: string;
  pillar: PillarKey;
  code: string;
  name: string;
  short: string;
  icon: string;
  lead: string;
  accent: string;
  intro: string;
  outcomes: [string, string][];
  included: [string, string][];
  steps: [string, string][];
  forWho: string[];
  faqs: [string, string][];
  related: string[];
  extra?: "plans" | "equipment" | "ppp";
  image?: [string, string];
};

export const services: Service[] = [
  {
    slug: "medical-equipment",
    image: ["/images/people/bedside.jpg", "A doctor and nurse with a patient on a monitored hospital ward"],
    pillar: "equip",
    code: "EQP",
    name: "Medical Technology & Equipment",
    short: "Imaging, theatre, critical care, monitoring and specialty equipment.",
    icon: "MonitorDot",
    lead: "Medical equipment, specified to your caseload —",
    accent: "not a catalogue.",
    intro: "Sourced from vetted manufacturers, installed and commissioned by our engineers, and supported for its whole working life. Buy outright, lease, or pay per use.",
    outcomes: [["5", "things every unit ships with"], ["3", "ways to acquire — buy, lease or managed"], ["Single", "units to complete departments"]],
    included: [
      ["Needs assessment", "Site survey and technical specifications matched to your caseload and budget."],
      ["Vetted sourcing", "Manufacturers checked for quality, parts availability and local support."],
      ["Installation & commissioning", "Site preparation, installation and acceptance testing by our engineers."],
      ["Clinical training", "Hands-on training for users and first-line training for in-house technicians."],
      ["Warranty management", "We handle the manufacturer warranty so you never chase it."],
      ["First-year service plan", "Planned maintenance scheduled from day one, logged digitally."],
    ],
    steps: [["Specify", "Match equipment to your need"], ["Procure", "Import, clearing, paperwork"], ["Install", "Commission and acceptance-test"], ["Train", "Users and technicians"]],
    forWho: ["Public hospitals", "Private hospitals & clinics", "Diagnostic centres", "NGO programmes"],
    faqs: [
      ["Can you source to an existing tender or specification?", "Yes. Send it and we'll respond against it line by line, including equipment not on our standard list."],
      ["Do you only sell one brand?", "No. We specify the right equipment for your need from vetted manufacturers, and support multi-vendor fleets."],
      ["Can we spread the cost?", "Yes — leasing and pay-per-use are available through authorised finance partners, with maintenance bundled in."],
    ],
    related: ["clinical-engineering", "financing-ppp", "diagnostics-laboratory"],
    extra: "equipment",
  },
  {
    slug: "clinical-engineering",
    image: ["/images/people/ward-team.jpg", "Clinicians at a patient bedside beside monitoring equipment"],
    pillar: "equip",
    code: "ENG",
    name: "Clinical Engineering & Maintenance",
    short: "Preventive maintenance, calibration, repairs and spare parts.",
    icon: "Wrench",
    lead: "Uptime is",
    accent: "the product.",
    intro: "Multi-vendor biomedical engineering that keeps equipment safe, accurate and in service — whoever supplied it — with every intervention logged against the asset.",
    outcomes: [["Remote", "diagnosis first, then an engineer on site"], ["Every", "visit logged to the asset"], ["Any", "brand — we're multi-vendor"]],
    included: [
      ["Planned preventive maintenance", "Scheduled servicing to manufacturer intervals, so failures are prevented, not repaired."],
      ["Calibration & safety testing", "Performance verification and electrical safety tests with traceable equipment and certificates."],
      ["Breakdown repair", "On-site diagnosis and repair, or collection to our workshop — with loan units where available."],
      ["Genuine spare parts", "Parts, probes, sensors and batteries stocked locally for common models."],
      ["Asset management", "Inventory, tagging, condition audits and replacement planning for the whole facility."],
      ["Technician training", "First-line maintenance training for in-house teams; correct-use training for clinicians."],
    ],
    steps: [["Report", "Phone, WhatsApp or app — request logged"], ["Triage", "Remote diagnosis first"], ["Dispatch", "Engineer on site with parts"], ["Close", "Tested, signed off, logged"]],
    forWho: ["Public hospitals", "Private hospitals & clinics", "Diagnostic centres", "Facilities with donated equipment"],
    faqs: [
      ["Do you service equipment you did not supply?", "Yes. After an initial inspection we confirm what we can support, and flag anything that needs manufacturer-only tools or software."],
      ["Where do your engineers cover?", "Our engineers are based in Accra and respond fastest across Greater Accra. Facilities in other regions are covered through scheduled visits, remote triage and engineers dispatched for critical faults."],
      ["Are spare parts genuine?", "Genuine manufacturer parts wherever available, or approved equivalents with your sign-off. Every part is recorded on the asset history."],
      ["Can maintenance be bundled into a lease?", "Yes. Leased or managed equipment can include a Comprehensive plan for the full term."],
    ],
    related: ["medical-equipment", "diagnostics-laboratory", "consulting-training"],
    extra: "plans",
  },
  {
    slug: "diagnostics-laboratory",
    image: ["/images/people/lab.jpg", "A laboratory scientist examining a sample"],
    pillar: "equip",
    code: "LAB",
    name: "Diagnostics & Laboratory",
    short: "Analysers, reagents, point-of-care testing and lab set-up.",
    icon: "FlaskConical",
    lead: "Labs that open on time",
    accent: "and keep results flowing.",
    intro: "Laboratory and diagnostic centre set-up, analysers on purchase or reagent-rental terms, and the reliable reagent supply that keeps results on time.",
    outcomes: [["Buy", "or reagent-rental terms"], ["One", "supplier for analyser, reagents and service"], ["QA", "support towards accreditation"]],
    included: [
      ["Haematology & chemistry", "Analysers sized to your daily volumes, from 3-part to fully automated."],
      ["Immunoassay & molecular", "Hormones, infectious disease, cardiac markers and PCR capacity."],
      ["Point-of-care testing", "Rapid testing for clinics, outreach and emergency departments."],
      ["Reagent-rental agreements", "We place the analyser; you pay through the reagents you use."],
      ["Lab design & workflow", "Layouts, biosafety and sample flow designed for throughput."],
      ["Quality & accreditation", "SOPs, internal QC and preparation for external assessment."],
    ],
    steps: [["Assess", "Test menu and volumes"], ["Design", "Layout and workflow"], ["Place", "Install and validate"], ["Supply", "Reagents and service"]],
    forWho: ["Hospital labs", "Standalone diagnostic centres", "Public-health programmes", "Clinics adding testing"],
    faqs: [
      ["How does reagent rental work?", "We install and maintain the analyser at no upfront cost. You commit to buying reagents at an agreed price per test over the term."],
      ["Can you help us open a new lab?", "Yes — from layout and equipment through staffing support, SOPs and reagent supply."],
    ],
    related: ["medical-equipment", "supply-chain", "financing-ppp"],
  },
  {
    slug: "supply-chain",
    pillar: "supply",
    code: "SCM",
    name: "Supply Chain & Procurement",
    short: "Sourcing, warehousing, distribution and procurement advisory.",
    icon: "Truck",
    lead: "The right product, at the right place,",
    accent: "on time.",
    intro: "Institutional procurement, sourcing, warehousing and distribution for public and private providers, governments, development partners and commercial organisations.",
    outcomes: [["End-to-end", "sourcing to last mile"], ["Vetted", "suppliers and documented chain of custody"], ["Tender", "ready documentation"]],
    included: [
      ["Sourcing & supplier vetting", "Qualified manufacturers and distributors, checked for quality and compliance."],
      ["Import, clearing & logistics", "Customs, regulatory permits and freight handled end to end."],
      ["Warehousing & inventory", "Stock held, rotated and tracked so it's there when you need it."],
      ["Last-mile distribution", "Delivery to facilities across regions, with proof of delivery."],
      ["Tender & procurement advisory", "Specifications, evaluation and contract support for buyers."],
      ["Donor programme procurement", "Compliant procurement and reporting for development partners."],
    ],
    steps: [["Plan", "Forecast and specify"], ["Source", "Vet and contract"], ["Move", "Import and store"], ["Deliver", "Distribute and report"]],
    forWho: ["Ministries & agencies", "Development partners & NGOs", "Hospital groups", "Commercial buyers"],
    faqs: [["Do you handle regulatory permits?", "Yes. We manage import permits and product registration requirements as part of procurement, subject to the relevant approvals."]],
    related: ["pharmaceuticals", "medical-equipment", "consulting-training"],
  },
  {
    slug: "pharmaceuticals",
    pillar: "supply",
    code: "PHR",
    name: "Pharmaceuticals, Consumables & Lab Products",
    short: "Medicines, reagents, surgical and hospital consumables.",
    icon: "Pill",
    lead: "Never run out of",
    accent: "what care needs.",
    intro: "Lawful procurement, import, wholesale and supply of regulated healthcare products — subject to the applicable regulatory approvals.",
    outcomes: [["Licensed", "products and supply chain"], ["Scheduled", "deliveries to your consumption"], ["One", "order for many product lines"]],
    included: [
      ["Medicines & vaccines", "Essential medicines and cold-chain products from approved sources."],
      ["Laboratory reagents", "Reagents and controls matched to your analysers."],
      ["Diagnostic kits", "Rapid tests and kits for clinics and programmes."],
      ["Surgical & hospital consumables", "Theatre, ward and infection-prevention consumables."],
    ],
    steps: [["List", "Your formulary and volumes"], ["Price", "A consolidated quote"], ["Schedule", "Standing orders"], ["Deliver", "Tracked and documented"]],
    forWho: ["Hospitals & pharmacies", "Laboratories", "Programmes & NGOs", "Clinics"],
    faqs: [["Are your products registered?", "We supply only products with the required regulatory approvals from the Ghana FDA and Pharmacy Council."]],
    related: ["supply-chain", "diagnostics-laboratory", "healthcare-operations"],
  },
  {
    slug: "infrastructure",
    image: ["/images/people/ward-round.jpg", "Clinicians on a ward round in a hospital room"],
    pillar: "supply",
    code: "INF",
    name: "Infrastructure & General Contracting",
    short: "Turnkey hospital, theatre, lab and diagnostic centre builds.",
    icon: "Building2",
    lead: "We build the places",
    accent: "where care happens.",
    intro: "Turnkey healthcare infrastructure — designed, equipped, financed and maintained by one accountable partner, from a single room to a whole facility.",
    outcomes: [["5", "phases, one project lead"], ["Turnkey", "works, equipment and training"], ["One", "contract, one accountable partner"]],
    included: [
      ["Operating theatres", "Modular theatres with HVAC, medical gases, pendants, lights and tables."],
      ["ICU, HDU & NICU", "Critical care units equipped, networked and ready for staff."],
      ["Diagnostic centres", "Imaging and laboratory centres, including district-level networks."],
      ["Laboratories", "Clinical and public-health labs designed for workflow and biosafety."],
      ["Oxygen & medical gas", "Oxygen generation, pipelines and outlets with full certification."],
      ["Facility upgrades", "Renovation, power resilience and re-equipping of existing hospitals."],
    ],
    steps: [["Plan", "Needs and feasibility"], ["Design", "Layouts and engineering"], ["Build & equip", "Works and commissioning"], ["Operate", "Maintain and report"]],
    forWho: ["Government & agencies", "Private hospital groups", "Development partners", "Investors"],
    faqs: [["Can you finance the project too?", "Yes. We structure leasing, managed equipment services and PPPs through authorised financial institutions."]],
    related: ["financing-ppp", "medical-equipment", "consulting-training"],
    extra: "ppp",
  },
  {
    slug: "manufacturing",
    pillar: "supply",
    code: "MFG",
    name: "Research, Innovation & Manufacturing",
    short: "Local assembly, packaging and product development.",
    icon: "Factory",
    lead: "Made — and increasingly",
    accent: "assembled — in Ghana.",
    intro: "Product development, assembly, packaging and integration of healthcare products, devices and electronic systems — subject to manufacturing and product approvals. Shorter supply chains, faster parts, local jobs.",
    outcomes: [["Local", "assembly and integration"], ["Faster", "parts and shorter lead times"], ["Jobs", "and skills built in Ghana"]],
    included: [
      ["Local assembly & integration", "Assembly of devices and systems with quality control."],
      ["Packaging & distribution", "Kitting, packaging and labelling for local markets."],
      ["Technology commercialisation", "Taking validated health innovations from prototype to market."],
      ["Applied health research", "Field evaluation and evidence generation with clinical partners."],
    ],
    steps: [["Partner", "Identify the product"], ["Develop", "Adapt and validate"], ["Approve", "Regulatory pathway"], ["Produce", "Assemble and supply"]],
    forWho: ["Manufacturers seeking local partners", "Innovators & universities", "Government industrial programmes", "Investors"],
    faqs: [["Do you partner with foreign manufacturers?", "Yes — we're looking for OEM partners interested in local assembly, packaging and service in Ghana."]],
    related: ["supply-chain", "infrastructure", "consulting-training"],
  },
  {
    slug: "financing-ppp",
    pillar: "grow",
    code: "FIN",
    name: "Healthcare Financing & PPPs",
    short: "Leasing, managed equipment services and partnerships.",
    icon: "Landmark",
    lead: "Don't let capital be",
    accent: "the bottleneck.",
    intro: "We structure projects so facilities pay from the services they deliver — leasing, managed equipment services and PPPs, with financing arranged through appropriately authorised institutions.",
    outcomes: [["Leasing", "with maintenance bundled in"], ["Managed", "equipment services"], ["PPPs", "concessions & joint ventures"]],
    included: [
      ["Equipment leasing", "Spread cost over the asset's useful life with service bundled in."],
      ["Managed equipment services", "We supply, maintain and refresh equipment for a fixed periodic fee."],
      ["Pay-per-use", "We place and run the equipment; you pay per test, scan or reagent pack."],
      ["Concessions & PPPs", "Partner with government to build and run diagnostic or specialist services."],
      ["Joint ventures", "Co-invest with hospitals in new service lines and share the upside."],
    ],
    steps: [["Model", "Revenue and volumes"], ["Structure", "Pick the model"], ["Approve", "Finance partner sign-off"], ["Deliver", "Install, run, report"]],
    forWho: ["Private hospitals", "Diagnostic centres", "Government & agencies", "Investors"],
    faqs: [["Who provides the finance?", "Lease and financing arrangements are provided through appropriately authorised financial institutions and are subject to their approval. Final terms are confirmed in writing."]],
    related: ["medical-equipment", "infrastructure", "diagnostics-laboratory"],
    extra: "ppp",
  },
  {
    slug: "healthcare-operations",
    image: ["/images/people/team-tall.jpg", "A clinician reviewing a scan on a laptop with colleagues"],
    pillar: "grow",
    code: "OPS",
    name: "Healthcare Services & Operations",
    short: "Department set-up, managed services and performance improvement.",
    icon: "Activity",
    lead: "Run better",
    accent: "every day.",
    intro: "Operational support that helps facilities run better day to day — from commissioning a new department to managed diagnostic services and quality systems.",
    outcomes: [["New", "departments opened faster"], ["Managed", "diagnostic services"], ["Safer", "care through quality systems"]],
    included: [
      ["Department commissioning", "Policies, staffing models, workflows and go-live support."],
      ["Operational improvement", "Throughput, turnaround and utilisation reviewed and improved."],
      ["Managed diagnostic services", "We run imaging or lab services on your behalf."],
      ["Quality & patient-safety systems", "Incident reporting, audits and accreditation readiness."],
    ],
    steps: [["Diagnose", "Where time and money leak"], ["Design", "The fix and the metrics"], ["Implement", "Alongside your team"], ["Sustain", "Report and refine"]],
    forWho: ["Private hospitals", "Public hospitals", "New facilities", "Hospital groups"],
    faqs: [["Do you replace our staff?", "No. We work alongside your team, and can run specific services under a managed contract if you prefer."]],
    related: ["consulting-training", "digital-health", "diagnostics-laboratory"],
  },
  {
    slug: "consulting-training",
    image: ["/images/people/consultation.jpg", "A doctor in conversation with a patient at a clinic desk"],
    pillar: "grow",
    code: "ADV",
    name: "Consulting, Advisory & Training",
    short: "Hospital planning, health systems advisory and capacity building.",
    icon: "GraduationCap",
    lead: "Advice grounded in",
    accent: "implementation.",
    intro: "Clinician-led advisory for hospitals, ministries and development partners — not slide decks. And training that builds the people who keep care running.",
    outcomes: [["Clinician", "led — physician-founded"], ["Practical", "plans you can execute"], ["Skills", "that stay in your team"]],
    included: [
      ["Hospital planning", "Service planning, sizing and equipment schedules for new or expanding facilities."],
      ["Health systems strengthening", "Programme design and delivery with ministries and partners."],
      ["Digital transformation", "EMR, connected devices and data strategy that fits real workflows."],
      ["Procurement advisory", "Specifications, tenders and evaluation support."],
      ["Monitoring & evaluation", "Indicators, data collection and impact reporting."],
      ["Professional training", "Biomedical, clinical-user and management training programmes."],
    ],
    steps: [["Listen", "Scope the question"], ["Analyse", "Data and site visits"], ["Recommend", "Costed, practical options"], ["Support", "Implementation"]],
    forWho: ["Ministries & agencies", "Development partners", "Hospital boards", "Universities & training bodies"],
    faqs: [["Do you deliver training on site?", "Yes — on site, at our workshop, or blended with remote modules."]],
    related: ["healthcare-operations", "infrastructure", "clinical-engineering"],
  },
];

/** Digital health is presented as a product family, but listed among services. */
export const digitalEntry = {
  slug: "digital-health",
  href: "/products",
  pillar: "grow" as PillarKey,
  code: "DIG",
  name: "Digital Health & AI",
  short: "Fornix Link, Fornix AI and connected asset tracking.",
  icon: "Cpu",
};

export const allServiceLinks = [
  ...services.map((s) => ({ slug: s.slug, href: `/services/${s.slug}`, pillar: s.pillar, code: s.code, name: s.name, short: s.short, icon: s.icon })),
  digitalEntry,
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const linkFor = (slug: string) => allServiceLinks.find((s) => s.slug === slug);
