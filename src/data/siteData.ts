export type ServiceId =
  | 'govt-services'
  | 'career-counselling'
  | 'typing-work'
  | 'accounting'
  | 'school-projects';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  categoryMeta: string;
  gifPath: string;
  gifAlt: string;
  summary: string;
  description: string;
  subItems: string[];
  included: string[];
  turnaround: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'govt-services',
    number: '01',
    title: 'Online Portal Service',
    shortTitle: 'Online Portal Service',
    categoryMeta: 'Citizen & Online Portal Services',
    gifPath: 'assets/gifs/govt-services.gif',
    gifAlt: 'Animated illustration of citizen documentation and online portal filings',
    summary:
      'Complete citizen documentation, online portal filings, official certificates, and ID record updates handled accurately.',
    description:
      'Skip confusing portals, formatting errors, and repeat visits. We handle citizen-centric online applications, official certificates, document updates, and online registrations with careful verification before submission.',
    subItems: [
      'Certificates & Portals',
      'ID & Record Updates',
      'Schemes & Registrations',
    ],
    included: [
      'Income, caste, domicile, birth, and residence certificate applications',
      'Aadhaar demographic/address update guidance, PAN corrections & Voter ID services',
      'Passport, driving licence, ration card, and pension portal submissions',
      'Scholarship, exam, and welfare scheme online registrations',
      'Document scanning, PDF sizing, attestation prep, and status tracking',
    ],
    turnaround: 'Same-day filing · Portal confirmation receipt provided',
  },
  {
    id: 'career-counselling',
    number: '02',
    title: 'Career Counselling',
    shortTitle: 'Career Counselling',
    categoryMeta: 'Students & Job Seekers',
    gifPath: 'assets/gifs/career-counselling.gif',
    gifAlt: 'Animated illustration of academic roadmaps and career counselling guidance',
    summary:
      'One-on-one academic stream selection, college shortlisting, and structured career roadmaps for students and job seekers.',
    description:
      'Clear, practical guidance tailored to each student’s strengths, budget, and long-term goals. Whether choosing streams after Class 10/12, targeting entrance exams, or planning a job transition, we help you map realistic next steps.',
    subItems: [
      'Stream & Subject Selection',
      'College & Entrance Roadmaps',
      'Job Seeker Career Planning',
    ],
    included: [
      'Post-Class 10 and Class 12 stream evaluation (Science, Commerce, Arts, Vocational)',
      'University, diploma, ITI, and competitive exam shortlisting',
      'Application timeline tracking for admissions and counselling rounds',
      'Resume review and career pathway planning for fresh graduates & job seekers',
      'Parent-student consultation sessions for informed family decisions',
    ],
    turnaround: '45–60 min structured session · Written roadmap summary',
  },
  {
    id: 'typing-work',
    number: '03',
    title: 'Typing Work',
    shortTitle: 'Typing Work',
    categoryMeta: 'Fast & Proofread Documents',
    gifPath: 'assets/gifs/typing-work.gif',
    gifAlt: 'Animated illustration of professional document typing and resume formatting',
    summary:
      'Fast, error-free document typing, official formatting, clean resumes, and print-ready letters in clean layouts.',
    description:
      'Precision typing and layout formatting for individuals, students, legal drafts, and local offices. Every document is proofread, cleanly aligned, and delivered in both editable and print-ready formats.',
    subItems: [
      'Official Letters & Forms',
      'Resumes & Bio-Data',
      'Data Entry & Manuscripts',
    ],
    included: [
      'Formal applications, affidavits, agreements, and office correspondence',
      'Modern ATS-friendly resumes, CVs, and marriage/job bio-data layouts',
      'Academic reports, question papers, tables, and project manuscript typing',
      'Handwritten-to-digital conversion with careful proofreading',
      'Delivery in Word (DOCX), PDF, and ready-to-print hardcopy formats',
    ],
    turnaround: 'Express same-day turnaround for standard documents',
  },
  {
    id: 'accounting',
    number: '04',
    title: 'Accounting Service',
    shortTitle: 'Accounting Service',
    categoryMeta: 'Bookkeeping & Business Records',
    gifPath: 'assets/gifs/accounting.gif',
    gifAlt: 'Animated illustration of bookkeeping ledgers and accounting balance charts',
    summary:
      'Dependable bookkeeping, day-to-day ledger maintenance, invoicing records, and organized business accounting documentation.',
    description:
      'Keep your shop, firm, or small business financially organized year-round. We maintain clear books of accounts, reconcile bills and vouchers, and prepare clean summaries ready for audits or tax professionals.',
    subItems: [
      'Bookkeeping & Ledgers',
      'Billing & Reconciliation',
      'Business Documentation',
    ],
    included: [
      'Daily, weekly, and monthly ledger posting and voucher organization',
      'Purchase, sales, and inventory record compilation',
      'Invoice preparation, party-wise statement matching, and receivable tracking',
      'Bank statement reconciliation and monthly income/expense summaries',
      'Organized annual documentation packs for smooth compliance review',
    ],
    turnaround: 'Monthly retainers or per-assignment compilation',
  },
  {
    id: 'school-projects',
    number: '05',
    title: 'School/College Projects',
    shortTitle: 'School/College Projects',
    categoryMeta: 'Charts, Models & Presentations',
    gifPath: 'assets/gifs/school-projects.gif',
    gifAlt: 'Animated illustration of custom school and college models, charts, and academic presentations',
    summary:
      'Custom-crafted school and college projects, neat educational charts, slide decks, and working or display models built to syllabus guidelines.',
    description:
      'Thoughtfully designed academic projects for school and college students that follow teacher rubrics and help learners present with confidence. From crisp hand-crafted charts and files to PowerPoint decks and exhibition models.',
    subItems: [
      'Working & Display Models',
      'Handcrafted Charts & Files',
      'Slide Decks & Project Reports',
    ],
    included: [
      'Subject-aligned project files (Science, Social Studies, Commerce, Computer Science)',
      'Neat labelled charts, diagrams, maps, and poster boards',
      '3D exhibition and classroom models built with durable materials',
      'Clean PowerPoint / Google Slides presentations with speaker notes',
      'Complete bibliography, index, and viva-ready quick revision sheets',
    ],
    turnaround: '2–5 days depending on complexity · Urgent slots available',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: '24×07×365 Availability',
    description:
      'Round-the-clock, every-day support—accommodating urgent deadlines, working professionals, and student schedules whenever help is needed.',
  },
  {
    number: '02',
    title: 'Accurate Documentation',
    description:
      'Every certificate form, typed draft, and ledger entry is double-checked for spelling, formatting, and portal requirements before submission.',
  },
  {
    number: '03',
    title: 'Student & Business Friendly',
    description:
      'One dependable roof for school projects, career roadmaps, citizen documentation, and small-business bookkeeping at clear, fair rates.',
  },
  {
    number: '04',
    title: 'Dedicated Personal Guidance',
    description:
      'Direct one-on-one attention from Mr. Satish Jarial and team—no rushed counters, automated runarounds, or confusing jargon.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isLead?: boolean;
  photoUrl: string;
  imageClassName: string;
  initials: string;
  accentVariant: 'teal' | 'orange' | 'rose';
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'vivaan-rekha',
    name: 'Mr. Vivaan Rekha',
    role: 'Manager',
    isLead: true,
    photoUrl: '/assets/aistudio/image_16342da6.png',
    imageClassName: 'object-cover object-[50%_45%]',
    initials: 'VR',
    accentVariant: 'orange',
    focus:
      'Oversees daily operations, quality verification, client schedules, and service coordination across all five OHS desks.',
  },
  {
    id: 'tamanna',
    name: 'Ms. Tamanna',
    role: 'Co-ordinator',
    photoUrl: '/assets/aistudio/image_eb2b40fd.png',
    imageClassName: 'object-cover object-[50%_32%]',
    initials: 'TM',
    accentVariant: 'rose',
    focus:
      'Coordinates student projects, client intakes, and timely document preparation checklists.',
  },
  {
    id: 'ashish',
    name: 'Mr. Ashish',
    role: 'Co-ordinator',
    photoUrl: '/assets/aistudio/image_a4e32e95.png',
    imageClassName: 'object-cover object-[50%_18%]',
    initials: 'AS',
    accentVariant: 'teal',
    focus:
      'Supports online portal filings, document scanning, and formatting accuracy.',
  },
  {
    id: 'deepika',
    name: 'Ms. Deepika',
    role: 'Co-ordinator',
    photoUrl: '/assets/aistudio/image_7e5c800b.png',
    imageClassName: 'object-cover object-[50%_25%]',
    initials: 'DP',
    accentVariant: 'rose',
    focus:
      'Manages client follow-ups, academic schedules, and organized delivery handoffs.',
  },
];

export type ProjectCategory =
  | 'All'
  | 'School Projects'
  | 'Typing & Documentation'
  | 'Counselling & Support';

export interface ShowcaseProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  subLabel: string;
  summary: string;
  deliverables: string[];
  outcome: string;
  serviceId: ServiceId;
  visualType:
    | 'solar-model'
    | 'biology-chart'
    | 'commerce-report'
    | 'resume-suite'
    | 'portal-dossier'
    | 'ledger-pack'
    | 'career-roadmap'
    | 'hindi-english-manuscript';
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'renewable-energy-model',
    title: 'Solar & Wind Micro-Grid Exhibition Model',
    category: 'School Projects',
    subLabel: 'Class 10 Science · 3D Working Model',
    summary:
      'Compact tabletop demonstration model illustrating hybrid solar-wind generation with neat labelled circuitry and an accompanying viva explanation booklet.',
    deliverables: [
      'Mounted 3D baseboard model with working LED indicators',
      'Hand-drawn circuit schematic and energy conversion chart',
      '12-page bound project report with index & conclusion',
    ],
    outcome: 'Selected for inter-school science exhibition display with full internal practical marks.',
    serviceId: 'school-projects',
    visualType: 'solar-model',
  },
  {
    id: 'cbse-biology-charts',
    title: 'Botanical & Human Anatomy Chart Series',
    category: 'School Projects',
    subLabel: 'Class 11–12 Biology · Hand-Labelled Charts',
    summary:
      'Set of four crisp, accurately proportioned educational charts using colour-coded keys and clear calligraphy designed for classroom visibility.',
    deliverables: [
      '4 heavyweight A1 display charts with protective lamination',
      'Accurate scientific labelling checked against NCERT syllabus',
      'Summary revision flashcards for oral viva preparation',
    ],
    outcome: 'Completed within 72 hours ahead of practical examination schedule.',
    serviceId: 'school-projects',
    visualType: 'biology-chart',
  },
  {
    id: 'commerce-case-dossier',
    title: 'Business Studies Marketing Mix Project File',
    category: 'School Projects',
    subLabel: 'Class 12 Commerce · Bound Dossier + Slides',
    summary:
      'Comprehensive 38-page board project analyzing product positioning, pricing tables, and consumer survey charts paired with a clean 14-slide presentation.',
    deliverables: [
      'Formatted 38-page hardbound project report with survey graphs',
      'Matching 14-slide presentation deck for classroom briefing',
      'Executive summary and examiner Q&A sheet',
    ],
    outcome: 'Delivered ready for CBSE external examiner review with zero formatting revisions needed.',
    serviceId: 'school-projects',
    visualType: 'commerce-report',
  },
  {
    id: 'executive-resume-pack',
    title: 'Graduate Resume & Application Portfolio',
    category: 'Typing & Documentation',
    subLabel: 'Job Seeker Package · ATS-Ready Formatting',
    summary:
      'Clean two-page professional CV, tailored cover letter template, and properly scanned academic credential dossier sized for online recruitment portals.',
    deliverables: [
      'ATS-compatible DOCX and print-ready PDF resume',
      'Editable cover letter tailored for private & PSU applications',
      'Compressed, named document bundle meeting strict portal KB limits',
    ],
    outcome: 'Enabled smooth single-sitting submissions across 9 state and private job portals.',
    serviceId: 'typing-work',
    visualType: 'resume-suite',
  },
  {
    id: 'portal-scholarship-pack',
    title: 'State Scholarship & Certificate Filing Bundle',
    category: 'Typing & Documentation',
    subLabel: 'Online Portal Service · End-to-End Filing',
    summary:
      'Coordinated preparation and online submission of domicile, income certificate renewal, and state merit scholarship portal registration for college admission.',
    deliverables: [
      'Verified online applications for domicile & income certificates',
      'Scanned self-declaration forms and portal photo-signature resizing',
      'Printed acknowledgement receipts and tracking reference sheet',
    ],
    outcome: 'Zero rejection notices; all approvals issued ahead of college admission deadline.',
    serviceId: 'govt-services',
    visualType: 'portal-dossier',
  },
  {
    id: 'retail-ledger-cleanup',
    title: 'Annual Retail Bookkeeping & Ledger Pack',
    category: 'Counselling & Support',
    subLabel: 'Accounting Service · Small Business Records',
    summary:
      'Twelve months of paper bills, supplier invoices, and expense registers reconciled into organized monthly ledgers and clean party-wise balances.',
    deliverables: [
      'Digitized monthly sales, purchase, and expense registers',
      'Supplier outstanding reconciliation summary',
      'Year-end folder organized for effortless CA tax filing',
    ],
    outcome: 'Cut year-end audit preparation time in half for a local hardware enterprise.',
    serviceId: 'accounting',
    visualType: 'ledger-pack',
  },
  {
    id: 'post-12-career-plan',
    title: 'Post-Class 12 Stream & Entrance Roadmap',
    category: 'Counselling & Support',
    subLabel: 'Career Counselling · 1-on-1 Student Session',
    summary:
      'Structured career guidance mapping aptitude, three viable degree tracks, entrance exam calendar, and realistic college shortlist for a Class 12 student and parents.',
    deliverables: [
      '60-minute joint student and parent consultation',
      'Comparison matrix of 3 career tracks with fee & duration clarity',
      'Month-by-month entrance exam and application deadline tracker',
    ],
    outcome: 'Resolved family uncertainty and secured timely registration for target entrance tests.',
    serviceId: 'career-counselling',
    visualType: 'career-roadmap',
  },
  {
    id: 'official-manuscript-typing',
    title: 'Multi-Chapter Academic & Official Manuscript',
    category: 'Typing & Documentation',
    subLabel: 'Typing Work · 65-Page Formatted Draft',
    summary:
      'Handwritten notes and tabular annexures converted into a consistently styled, proofread 65-page document with automated table of contents and page numbering.',
    deliverables: [
      'Cleanly typeset 65-page DOCX with uniform headings & margins',
      'Formatted data tables and verified spelling throughout',
      'Print-ready PDF and spiral-binding layout export',
    ],
    outcome: 'Delivered 24 hours ahead of institutional submission deadline.',
    serviceId: 'typing-work',
    visualType: 'hindi-english-manuscript',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  serviceTag: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rohan Sharma',
    role: 'Class 12 Science Student',
    serviceTag: 'School Projects & Career Counselling',
    rating: 5,
    quote:
      'I was completely confused between engineering diplomas and B.Sc. options after boards. Mr. Satish Jarial sat down with my parents, mapped out clear timelines, and also helped me complete my physics project file neatly on time.',
  },
  {
    id: 't2',
    name: 'Meena Verma',
    role: 'Boutique & Retail Proprietor',
    serviceTag: 'Accounting Service',
    rating: 5,
    quote:
      'My purchase bills and monthly expenses used to pile up every quarter. Odd Hours Solutions organized all twelve months of ledgers accurately so our year-end review went through without a single missing voucher.',
  },
  {
    id: 't3',
    name: 'Ankit Thakur',
    role: 'Job Seeker & Graduate',
    serviceTag: 'Typing Work & Online Portal Service',
    rating: 5,
    quote:
      'They formatted my resume cleanly and submitted my online recruitment application late in the evening before the portal closed. Having genuine support outside regular office hours saved my attempt.',
  },
  {
    id: 't4',
    name: 'Sunita Devi',
    role: 'Local Resident',
    serviceTag: 'Online Portal Service',
    rating: 5,
    quote:
      'For my daughter’s domicile and scholarship forms, every single scan and spelling was checked patiently before uploading. Everything was approved smoothly on the very first try.',
  },
  {
    id: 't5',
    name: 'Vikram Negi',
    role: 'Small Business Owner',
    serviceTag: 'Typing Work',
    rating: 5,
    quote:
      'Whenever I need formal quotations, client agreements, or clean letterheads typed quickly, Odd Hours Solutions delivers error-free work with zero back-and-forth.',
  },
  {
    id: 't6',
    name: 'Priya Chauhan',
    role: 'Parent of Class 9 Student',
    serviceTag: 'School/College Projects',
    rating: 5,
    quote:
      'What I appreciate most is that the charts and models are neat, syllabus-accurate, and easy for my son to explain in class—not generic copy-paste work.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-24x07x365',
    question: 'How does your 24×07×365 support work?',
    answer:
      'Odd Hours Solutions operates around the clock, 365 days a year, so urgent portal filings, late-evening typing drafts, and short-notice school or college projects never miss a deadline. You can reach us anytime via Call or WhatsApp on +91 98103 43222 or +91 97176 27935.',
  },
  {
    id: 'faq-govt-scope',
    question: 'Which Online Portal Services do you provide?',
    answer:
      'We handle citizen documentation and online portal services including applications for income, caste, domicile, and residence certificates, PAN/Voter ID/passport form filings, scholarship and recruitment portals, and document updates.',
  },
  {
    id: 'faq-govt-docs',
    question: 'What documents should I bring for Online Portal Service applications?',
    answer:
      'For most citizen portal services, bring your original Aadhaar card, two passport-size photographs, an active mobile number for OTP verification, and any supporting proof relevant to the specific certificate (such as ration card, utility bill, or school marksheet). If you are unsure, message us on WhatsApp first and we will share the exact checklist before you visit.',
  },
  {
    id: 'faq-turnaround',
    question: 'What are your typical turnaround times for typing and documentation work?',
    answer:
      'Standard official letters, resumes, applications, and single-portal online submissions are completed the same day—often within 30 to 90 minutes depending on length. Multi-page manuscripts, tabular reports, or bulk accounting ledgers are scheduled with a clear delivery time agreed upon upfront.',
  },
  {
    id: 'faq-school-projects',
    question: 'How early should students request school projects, charts, or models?',
    answer:
      'For neat project files and educational charts, we recommend reaching out 2 to 3 days before your submission date. For custom 3D display or working exhibition models, 4 to 5 days gives the best finish. For urgent school deadlines, contact us directly and we will confirm express slot availability.',
  },
  {
    id: 'faq-counselling',
    question: 'How do I book a Career Counselling session with Mr. Satish Jarial?',
    answer:
      'You can book a session anytime by calling or messaging us on WhatsApp (+91 98103 43222 or +91 97176 27935), or sending a Quick WhatsApp Message from our Contact Us page. Let us know the student’s current class or qualification so we can prepare relevant stream, college, or career options in advance.',
  },
  {
    id: 'faq-accounting',
    question: 'Do you support small shops and self-employed professionals with bookkeeping?',
    answer:
      'Yes. We assist local shops, traders, contractors, and self-employed professionals with regular bookkeeping, bill and voucher entry, ledger maintenance, party reconciliations, and organized financial records—either on a monthly basis or for periodic backlog cleanup.',
  },
];
