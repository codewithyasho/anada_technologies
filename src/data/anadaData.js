export const COMPANY_INFO = {
  brand: 'AnadaTech',
  legalName: 'Anada Technologies Private Limited',
  tagline: 'Smart Fintech Infrastructure',
  location: 'Pune, Maharashtra, India',
  phone: '+91 95451 44446',
  emailHello: 'hello@anadatech.com',
  emailSupport: 'support@anadatech.com',
  emailRefundSupport: 'support@anadatech.in',
  website: 'https://anadatech.com',
  logoLight: '/images/transparent_small_logo.png',
  logoMark: '/images/small_logo.jpeg',
  logoFull: '/images/Anada_main_logo2.jpeg',
};

export const HERO_SLIDES = [
  {
    id: 'bharat-fintech',
    badge: 'INNOVATION • FINTECH • INFRASTRUCTURE',
    headlineStart: 'Powering Bharat ',
    headlineHighlight: 'Fintech',
    headlineEnd: ' Infrastructure',
    description:
      'AEPS, DMT, BBPS & CMS with same-day settlement, secure APIs & full device support for retailers, NBFCs, and enterprise networks.',
    primaryCta: { label: 'Explore Fintech Rails', target: '#fintech-rails' },
    secondaryCta: { label: 'Contact Sales', action: 'contact' },
    image: '/assets/hero-slide-1.png',
    imageAlt: 'Developer engineering AnadaTech fintech APIs on laptop and dual display',
    spotlightLabel: 'Unified Payment Rails',
    spotlightTitle: 'AEPS • DMT • BBPS • CMS',
  },
  {
    id: 'api-first',
    badge: 'DEVELOPER FIRST • SANDBOX • WEBHOOKS',
    headlineStart: 'API-First ',
    headlineHighlight: 'Digital Banking',
    headlineEnd: ' Stack',
    description:
      'Clear responses, sandbox testing, real-time monitoring & blazing-fast onboarding across payments and KYB/KYC verification rails.',
    primaryCta: { label: 'View Verification APIs', target: '#verification-apis' },
    secondaryCta: { label: 'Talk to Engineering', action: 'contact' },
    image: '/assets/hero-slide-2.png',
    imageAlt: 'Real-time financial analytics and settlement monitoring interface',
    spotlightLabel: 'Verification & Compliance',
    spotlightTitle: 'Aadhaar • PAN • GST • MCA',
  },
  {
    id: 'ready-devices',
    badge: 'HARDWARE • PLUG & PLAY • BHARAT REACH',
    headlineStart: 'Ready-to-Deploy ',
    headlineHighlight: 'Fintech Devices',
    headlineEnd: ' at Scale',
    description:
      'Android POS terminals, Micro ATM, STQC biometric scanners & thermal printers — pre-provisioned, whitelisted, and plug-n-play.',
    primaryCta: { label: 'Browse Products', target: '#products' },
    secondaryCta: { label: 'Become a Partner', action: 'partner' },
    image: '/assets/hero-slide-3.png',
    imageAlt: 'Pre-provisioned Android POS, biometric scanner, and thermal receipt printer',
    spotlightLabel: 'Field-Ready Hardware',
    spotlightTitle: 'Android POS • Mantra MFS100',
  },
];

export const CORE_VALUES = [
  {
    id: 'trust',
    title: 'Trust',
    description: 'Bank-grade encryption, audit-ready systems, and compliance built from day one.',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'From micro-ATM to dynamic UPI, we build what the market needs next.',
  },
  {
    id: 'reach',
    title: 'Reach',
    description: 'Empowering agents and merchants across Bharat, one API and device at a time.',
  },
  {
    id: 'support',
    title: 'Support',
    description: 'Live assistance, transparent onboarding, and 24×7 technical response.',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'security',
    title: 'Bank-grade Security',
    summary: 'AES encryption, audited APIs, RD-Service device binding, and strict KYC compliance.',
    bullets: [
      'Consent-first KYB/KYC workflows',
      'Tamper-evident audit logs & PII masking',
      'Role-based access & device whitelisting',
    ],
  },
  {
    id: 'developer',
    title: 'Developer Friendly',
    summary: 'Clean REST API docs, idempotency keys, real-time webhooks, and sandbox access.',
    bullets: [
      'Fast onboarding & sandbox testing',
      'Clear error codes & retry logic',
      'Downloadable MIS & reconciliation APIs',
    ],
  },
  {
    id: 'settlement',
    title: 'T+0 Settlement',
    summary: 'Same-day settlement windows for faster fund availability and clear fee statements.',
    bullets: [
      'Multiple T+0 / T+1 settlement windows',
      'Automated RRN/UCI reconciliation',
      'Transparent ledger & commission tracking',
    ],
  },
  {
    id: 'uptime',
    title: '24×7 Uptime Support',
    summary: 'On-call technical support, proactive uptime monitoring, and field device telemetry.',
    bullets: [
      'Live status alerts & SLA tracking',
      'Pre-provisioned POS & RD-Service support',
      'Dedicated partner & distributor onboarding',
    ],
  },
];

export const FINTECH_RAILS = [
  {
    id: 'aeps',
    shortName: 'AEPS',
    title: 'Aadhaar Enabled Payment System',
    subtitle: 'Aadhaar enabled cash-in/out & balance inquiry.',
    heroTag: 'NPCI Interoperable Banking',
    description:
      'AEPS enables interoperable banking services at retail points using Aadhaar number and biometric authentication. Customers can access their bank account without a card or passbook.',
    image: '/assets/aeps-hero.png',
    imageAlt: 'Biometric authentication on mobile device for AEPS banking',
    servicesList: [
      'Cash Withdrawal (CW)',
      'Balance Inquiry (BE)',
      'Mini Statement (MS)',
      'Aadhaar to Aadhaar Fund Transfer (AAFT)*',
    ],
    footnote: '*Availability depends on sponsor bank configuration.',
    howItWorks: [
      { step: '1. Initiate', detail: 'Agent selects service (CW/BE/MS) and enters Aadhaar + bank (IIN) / VID.' },
      { step: '2. Capture', detail: 'Biometric capture via RD-service device (L0/L1 compliance).' },
      { step: '3. Authenticate', detail: 'Request routed to NPCI switch; bank validates Aadhaar + biometric.' },
      { step: '4. Settle', detail: 'Transaction result returned; settlement posted to agent ledger.' },
    ],
    features: [
      { title: 'Bank-grade Security', detail: 'Encrypted APIs, RD-Service integration, device whitelisting, and audit logs.' },
      { title: 'Realtime Monitoring', detail: 'Dashboards, webhooks, and proactive alerts for uptime and success rates.' },
      { title: 'T+0 Settlement', detail: 'Same-day settlement windows and transparent fee statements.' },
      { title: 'Device Ready', detail: 'Supports Mantra MFS100/110 and Android POS/micro-ATM terminals.' },
      { title: 'Dispute Flows', detail: 'Auto-tracking for timeouts, reversals, and chargeback references.' },
      { title: 'White-Label', detail: 'Custom branding, domains, and role hierarchies for networks.' },
    ],
    compliance: [
      'Aadhaar authentication via STQC-certified RD-compliant devices',
      'NPCI AEPS guidelines & sponsor bank policies',
      'Data protection, consent capture & audit trails',
    ],
    settlement: 'T+0/T+1 options with multiple settlement windows. Detailed MIS and downloadable statements available in the dashboard.',
    faqs: [
      { q: 'Do customers need a debit card?', a: 'No. AEPS uses Aadhaar number + biometric authentication linked to the bank account.' },
      { q: 'Which devices are supported?', a: 'STQC-certified scanners (e.g., Mantra MFS100/110) with active RD-Service; Android POS & micro-ATM as applicable.' },
      { q: 'What happens if the transaction times out?', a: 'We auto-track the final status via reconciliation. Reversals/chargebacks follow bank/NPCI timelines.' },
    ],
  },
  {
    id: 'dmt',
    shortName: 'DMT',
    title: 'Domestic Money Transfer',
    subtitle: 'Secure domestic remittances with instant payout.',
    heroTag: 'IMPS & NEFT Remittance Rails',
    description:
      'Domestic Money Transfer enables cash-to-bank and wallet-to-bank remittances at retail points or via APIs. Funds move to any Indian bank account using secure IMPS and NEFT rails.',
    image: '/assets/dmt-hero.png',
    imageAlt: 'Digital domestic money transfer network across India',
    servicesList: [
      'IMPS: Instant bank credit (24×7, subject to bank availability)',
      'NEFT: Bank working hours settlement (per bank windows)',
      'Account verification (penny drop) & beneficiary management',
      'Optional UPI VPA verification for risk checks',
    ],
    footnote: 'Availability and cut-offs depend on sponsor bank configuration.',
    howItWorks: [
      { step: '1. Register', detail: 'Customer KYC (as required), add beneficiary (name, account, IFSC) and verify.' },
      { step: '2. Fund', detail: 'Collect cash at agent point or fund via wallet/ledger; start transfer.' },
      { step: '3. Transfer', detail: 'Process via IMPS/NEFT; get reference (RRN/UCI). Webhook notifies final status.' },
      { step: '4. Settle', detail: 'Fees, TDS (if any) & commissions applied; settlement posted to ledger.' },
    ],
    features: [
      { title: 'Instant/Timed Payouts', detail: 'IMPS for near-instant credit; NEFT for scheduled windows with auto-fallback.' },
      { title: 'Strong Verification', detail: 'Account verification (penny drop), IFSC validation, optional VPA checks.' },
      { title: 'Transparent Status', detail: 'RRN/UCI mapping, webhooks, and clear dispute/refund flows.' },
      { title: 'Control & Limits', detail: 'Configurable per-txn/day limits, velocity checks, and beneficiary caps.' },
      { title: 'Compliance First', detail: 'KYB/KYC, AML screening hooks, audit trails, and consent capture.' },
      { title: 'White-Label Ready', detail: 'Custom branding, multi-tier commissions, and distributor/retailer hierarchy.' },
    ],
    compliance: [
      'Sponsor bank policies, NPCI/Banking guidelines',
      'AML screening, sanctions checks (where applicable)',
      'Data protection, customer consent & audit logging',
    ],
    settlement: 'T+0/T+1 options with multiple daily windows depending on volume and risk profile. Download detailed MIS from the dashboard.',
    faqs: [
      { q: 'How fast does IMPS credit happen?', a: 'Typically near-instant, subject to bank availability and maintenance windows.' },
      { q: 'Do I need beneficiary verification?', a: 'Strongly recommended. We support penny-drop verification and IFSC/VPA checks to reduce failures.' },
      { q: 'What if a transfer fails or times out?', a: 'We auto-reconcile with the bank/NPCI reference (RRN/UCI). Refunds follow sponsor-bank timelines.' },
    ],
  },
  {
    id: 'micro-atm',
    shortName: 'Micro ATM',
    title: 'Micro ATM Terminals',
    subtitle: 'Chip & magstripe transactions with mini-POS devices.',
    heroTag: 'Card-Present Retail Banking',
    description:
      'Micro ATM enables card-present banking at last-mile retail points. Customers insert their debit card, enter a secure PIN, and perform cash withdrawal or balance inquiry through an acquiring bank.',
    image: '/assets/micro-atm-hero.png',
    imageAlt: 'Retail agent operating Micro ATM terminal for card-present cash withdrawal',
    servicesList: [
      'Cash Withdrawal (CW)',
      'Balance Inquiry (BE)',
      'Mini Statement (MS) — where enabled',
      'Interoperable debit cards (RuPay/Visa/Mastercard per acquirer)',
    ],
    footnote: 'Network/issuer support depends on acquiring bank setup.',
    howItWorks: [
      { step: '1. Initiate', detail: 'Agent selects service (CW/BE/MS) on terminal and enters withdrawal amount.' },
      { step: '2. Insert & Verify', detail: 'Customer inserts card (chip/magstripe) and enters PIN on secure PIN pad.' },
      { step: '3. Authorize', detail: 'Transaction routed via acquiring bank and card network; issuer authorizes.' },
      { step: '4. Dispense & Settle', detail: 'Agent dispenses cash on approval; ledger updates & settlement posted.' },
    ],
    features: [
      { title: 'Secure PIN Entry', detail: 'Encrypted PIN block with secure PIN pad; configurable risk & velocity rules.' },
      { title: 'Interoperable Networks', detail: 'Support for multiple card schemes as per acquiring bank configuration.' },
      { title: 'Realtime Monitoring', detail: 'Live dashboards, webhooks, and alerts for success rates and reversals.' },
      { title: 'Device Lifecycle', detail: 'Provisioning, remote updates, terminal binding & device health telemetry.' },
      { title: 'Dispute Handling', detail: 'Clear references for chargebacks, partial reversals, and offline reconciliation.' },
      { title: 'White-Label Ready', detail: 'Branding, multi-tier commissions, and distributor/retailer hierarchy support.' },
    ],
    compliance: [
      'Acquiring bank & card-scheme operating rules',
      'Data protection, consent capture & audit logging',
      'Strong operational controls for cash reconciliation',
    ],
    settlement: 'T+0/T+1 settlement options with multiple windows. Detailed MIS, agent ledger, and commission statements in dashboard.',
    faqs: [
      { q: 'Which cards are supported?', a: 'Interoperable debit cards. Actual coverage (RuPay/Visa/Mastercard) depends on acquiring setup and issuer policies.' },
      { q: 'Is PIN always required?', a: 'Yes, for card-present withdrawals. PIN is captured on a secure PIN pad with encrypted transmission.' },
      { q: 'What if a transaction fails?', a: 'We provide clear response codes and auto-reconciliation following acquirer & scheme timelines.' },
    ],
  },
  {
    id: 'bbps',
    shortName: 'BBPS',
    title: 'Bharat BillPay (BBPS)',
    subtitle: 'Bharat BillPay for multi-category bill payments.',
    heroTag: 'NPCI Regulated Bill Payments',
    description:
      'Bharat Bill Payment System (BBPS) is an RBI-regulated platform by NPCI enabling interoperable, accessible, and instant bill payments across 250+ billers including electricity, water, gas, DTH, telecom, and loans.',
    image: '/assets/bbps-hero.png',
    imageAlt: 'Bharat BillPay BBPS utility and EMI bill payment app on smartphone',
    servicesList: [
      '250+ billers across telecom, electricity, water, gas & loans',
      'Agent, kiosk, POS, and API workflows supported',
      'Real-time confirmation and customer SMS/WhatsApp receipts',
      'Downloadable reports and commission tracking',
    ],
    footnote: 'Supports BBPOU/Bill Aggregator integrations for bill fetch and pay.',
    howItWorks: [
      { step: '1. Select Biller', detail: 'Choose category (Electricity, Water, Gas, Telecom, Loan EMI, DTH) and biller.' },
      { step: '2. Fetch Bill', detail: 'Enter consumer parameters to retrieve real-time bill amount and due date.' },
      { step: '3. Confirm & Pay', detail: 'Process via agent portal, POS terminal, or REST API with instant authorization.' },
      { step: '4. Receipt & MIS', detail: 'Customer gets SMS/WhatsApp confirmation; commission posts to ledger.' },
    ],
    features: [
      { title: '250+ Billers', detail: 'State electricity boards, private DISCOMs, municipal water boards, gas & telecom.' },
      { title: 'Bill Fetch & Pay APIs', detail: 'Clean REST endpoints for seamless app, kiosk, and web portal integration.' },
      { title: 'Instant Receipts', detail: 'Printable thermal receipts plus automated SMS & WhatsApp notifications.' },
      { title: 'White-Label Portals', detail: 'Role-based access, multi-tier distributor margins, and branded portals.' },
    ],
    compliance: [
      'RBI-regulated NPCI BBPS operating guidelines',
      'BBPOU/Bill Aggregator settlement & complaint handling standards',
      'Full transaction audit logs and customer acknowledgment',
    ],
    settlement: 'Automated reconciliation with instant ledger updates and downloadable commission statements.',
    faqs: [
      { q: 'Which bill categories are supported?', a: 'Electricity, water, gas, telecom, DTH, loan EMIs, credit card bills, and municipal taxes.' },
      { q: 'Can we integrate BBPS via API?', a: 'Yes, we offer API access for bill fetch and pay along with white-label agent portals.' },
    ],
  },
  {
    id: 'cms',
    shortName: 'CMS',
    title: 'CMS Collection',
    subtitle: 'Cash management & collections at retail points.',
    heroTag: 'Doorstep Cash & EMI',
    description:
      'CMS (Cash Management Services) Collection enables field agents to collect EMIs, utility dues, deposits, and fees at customer premises or service points with geo-tagging, QR/UPI fallback, receipt printing, and real-time reconciliation.',
    image: '/assets/cms-hero.png',
    imageAlt: 'Field agent managing doorstep CMS cash and EMI collections',
    servicesList: [
      'Cash pickup with denomination capture',
      'Dynamic UPI/QR fallback for digital acceptance',
      'On-device thermal receipt printing / SMS & WhatsApp receipts',
      'Geo-tagging, route planning & visit logs',
    ],
    footnote: 'Built for NBFCs, MFIs, co-ops, utilities, and field networks.',
    howItWorks: [
      { step: '1. Assign & Route', detail: 'Back-office assigns customers; agent app shows route, KYC, dues, and reminders.' },
      { step: '2. Collect', detail: 'Record cash denominations or accept UPI/QR; validate payer ID and amount.' },
      { step: '3. Acknowledge', detail: 'Print receipt or send SMS; capture geo-tag, timestamp, and device fingerprint.' },
      { step: '4. Reconcile', detail: 'Auto-post to ledger/MIS; flag mismatches; settle to institution account.' },
    ],
    features: [
      { title: 'Agent App & Offline Mode', detail: 'Capture collections offline with secure local storage; sync when online.' },
      { title: 'Geo-Tag & Proof', detail: 'GPS location, optional photos, and device ID bind every collection.' },
      { title: 'Receipts & Notifications', detail: 'Thermal printouts, SMS/WhatsApp receipts with QR for verification.' },
      { title: 'Risk & Limits', detail: 'Per-agent carry limits, route caps, and vault/branch handover OTP checkpoints.' },
      { title: 'Realtime Dashboard', detail: 'Live totals, variances, heatmaps, and exception queues with SLAs.' },
      { title: 'Core Integrations', detail: 'CRM sync, UPI collection, payout rails, and S3-style document storage.' },
    ],
    compliance: [
      'AML screening for high-value cash and suspicious patterns',
      'Data protection, consent capture, and audit trails',
      'SOPs for cash handling, escorts, and vault handover',
    ],
    settlement: 'T+0/T+1 settlements to institution accounts with configurable per-visit, per-collection, or % fee models.',
    faqs: [
      { q: 'Can agents work offline?', a: 'Yes. Collections are stored securely and synced when back online, with conflict checks.' },
      { q: 'How do you prevent pilferage?', a: 'Geo-tagging, route caps, per-agent limits, OTP at handover, and reconciliation SLAs reduce risk.' },
      { q: 'Is UPI supported for CMS?', a: 'Yes. Dynamic UPI/QR receipts reconcile to the same payer record.' },
    ],
  },
  {
    id: 'indo-nepal',
    shortName: 'Indo-Nepal',
    title: 'Indo-Nepal Transfer',
    subtitle: 'Compliant cross-border remittances.',
    heroTag: 'India-Nepal Corridor',
    description:
      'Send money from India to Nepal in minutes with verified sender KYC, transparent exchange handling, instant digital receipts, and sponsor-bank compliant cross-border settlement rails.',
    image: '/assets/indo-nepal-hero.png',
    imageAlt: 'Cross-border Indo-Nepal remittance mobile interface',
    servicesList: [
      'Fast India-to-Nepal remittance initiation',
      'Sender KYC & beneficiary validation',
      'Instant digital receipts & transaction reference tracking',
      'Agent portal & API-ready compliance logging',
    ],
    footnote: 'Subject to regulatory corridor limits and sender KYC guidelines.',
    howItWorks: [
      { step: '1. Onboard Sender', detail: 'Complete sender KYB/KYC and validate identity documents.' },
      { step: '2. Beneficiary Setup', detail: 'Enter Nepal bank or payout details and verify corridor limits.' },
      { step: '3. Remit Funds', detail: 'Process compliant cross-border transfer with real-time reference.' },
      { step: '4. Confirm & Print', detail: 'Deliver verified receipt and reconcile in agent MIS.' },
    ],
    features: [
      { title: 'Corridor Compliance', detail: 'Built-in KYC checks, transaction caps, and tamper-evident audit logs.' },
      { title: 'Fast Payouts', detail: 'Send money from India to Nepal in minutes with clear tracking.' },
      { title: 'Agent Margins', detail: 'Transparent commission structures for retail and distributor networks.' },
      { title: 'Instant Receipts', detail: 'Downloadable and printable remittance receipts with reference numbers.' },
    ],
    compliance: [
      'Cross-border remittance guidelines & AML/sanctions screening',
      'Verified sender identity & consent logging',
    ],
    settlement: 'Real-time agent ledger debit with downloadable reconciliation MIS.',
    faqs: [
      { q: 'How fast are Indo-Nepal transfers?', a: 'Transfers are processed in minutes with instant reference tracking and receipts.' },
      { q: 'What is required for compliance?', a: 'Verified sender KYC and adherence to regulatory corridor transaction limits.' },
    ],
  },
];

export const ADDITIONAL_SERVICES = [
  {
    id: 'prepaid-cards',
    title: 'Prepaid Cards',
    description: 'Issue physical & virtual cards for payroll, incentive, and expense management.',
    tag: 'Card Issuance',
  },
  {
    id: 'travel-booking',
    title: 'Travel Booking',
    description: 'Book bus, flight, and train tickets from a single portal with agent margins.',
    tag: 'Utility Portal',
  },
  {
    id: 'hotel-booking',
    title: 'Hotel Booking',
    description: 'Book domestic hotels instantly with real-time rates and commission margins.',
    tag: 'Utility Portal',
  },
  {
    id: 'website-dev',
    title: 'Fintech Website Development',
    description: 'Custom fintech websites with Tailwind UI, payment integrations, KYC flows, and RBAC dashboards.',
    tag: 'Engineering',
  },
];

export const VERIFICATION_APIS = [
  {
    id: 'aadhaar',
    shortName: 'Aadhaar',
    title: 'Aadhaar Verification',
    subtitle: 'Verify identity using Aadhaar number, OTP eKYC, Offline XML, or QR decode.',
    image: '/assets/aadhaar-verify-hero.png',
    imageAlt: 'Aadhaar OTP and biometric verification interface',
    highlights: ['OTP eKYC', 'Offline XML', 'QR Decode', 'Masking & VID'],
    howItWorks: [
      { step: '1. Consent', detail: 'Collect user consent and choose OTP, XML, or QR flow.' },
      { step: '2. Verify', detail: 'Trigger OTP or upload XML/scan QR; validate response/signature.' },
      { step: '3. Map', detail: 'Map required fields (name, DOB, address) with masking rules.' },
      { step: '4. Record', detail: 'Store masked records and logs; trigger webhooks and MIS.' },
    ],
    features: [
      { title: 'OTP eKYC', detail: 'Consent-driven OTP verification with configurable timeouts and retries.' },
      { title: 'Offline XML', detail: 'Parse signed XML, validate signatures, and map fields safely.' },
      { title: 'QR Decode', detail: 'Read secure QR to extract UID/VID-masked details with checks.' },
      { title: 'Masking & VID', detail: 'Store masked Aadhaar; accept VID in place of UID wherever possible.' },
      { title: 'Logs & MIS', detail: 'Full audit trails, status analytics, exports, and webhooks for events.' },
      { title: 'Developer APIs', detail: 'REST APIs with auth, idempotency keys, and sandbox for testing.' },
    ],
    compliance: [
      'Consent-first flows with tamper-evident logs',
      'Masked Aadhaar storage; accept VID when feasible',
      'Role-based access, PII redaction, and configurable purge policies',
    ],
    faqs: [
      { q: 'Do you store unmasked Aadhaar numbers?', a: 'No. We enforce masked Aadhaar storage and accept Virtual ID (VID) wherever possible.' },
      { q: 'Are multiple verification modes supported?', a: 'Yes — OTP eKYC, signed Offline XML parsing, and secure QR code decoding.' },
    ],
  },
  {
    id: 'pan',
    shortName: 'PAN',
    title: 'PAN Verification',
    subtitle: 'Fetch & verify PAN holder details instantly with exact/fuzzy matching and ePAN OCR.',
    image: '/assets/pan-verify-hero.png',
    imageAlt: 'PAN verification and KYC dashboard on laptop',
    highlights: ['Instant Status', 'Name/DOB Match', 'ePAN OCR', 'Bulk CSV & MIS'],
    howItWorks: [
      { step: '1. Consent & Input', detail: 'Capture user consent; collect PAN and optional name/DOB.' },
      { step: '2. Verify', detail: 'Call verification API for status and holder details as permitted.' },
      { step: '3. Match', detail: 'Apply exact/fuzzy rules for name and DOB match; score results.' },
      { step: '4. Record', detail: 'Store masked PAN & logs; trigger webhooks; show MIS/exports.' },
    ],
    features: [
      { title: 'Instant Status', detail: 'Active/inactive status with category/type where available.' },
      { title: 'Name / DOB Match', detail: 'Exact, partial, and phonetic matching with configurable thresholds.' },
      { title: 'ePAN OCR', detail: 'Parse uploaded ePAN card to extract PAN, name, DOB, and father’s name.' },
      { title: 'Masking & Storage', detail: 'Persist only masked PAN and reference tokens for privacy.' },
      { title: 'Webhooks & Retries', detail: 'Async notifications, idempotent keys, and safe retries.' },
      { title: 'Bulk & MIS', detail: 'CSV import, queue processing, dashboards, and exports.' },
    ],
    compliance: [
      'Consent-first flows and audit logs',
      'Masking of PAN with strict role-based access',
      'Seamless chaining with Aadhaar, GST, and bank-account checks',
    ],
    faqs: [
      { q: 'Do you store full PAN?', a: 'We recommend storing only masked PAN and a reference token.' },
      { q: 'Is name matching exact?', a: 'You can choose exact or fuzzy matching with configurable thresholds.' },
      { q: 'Bulk verification supported?', a: 'Yes — CSV upload, queue processing, and webhooks for results.' },
    ],
  },
  {
    id: 'gst',
    shortName: 'GST',
    title: 'GST Verification',
    subtitle: 'Check GSTIN validity, business legal name, state jurisdiction & filing history.',
    image: '/assets/gst-verify-hero.png',
    imageAlt: 'GSTIN verification and compliance analytics dashboard',
    highlights: ['GSTIN Status', 'Filing History', 'Business KYB', 'API & Bulk'],
    howItWorks: [
      { step: '1. Input GSTIN', detail: 'Submit 15-digit GSTIN via API or dashboard.' },
      { step: '2. Fetch Registry', detail: 'Retrieve active/cancelled status, trade name, and taxpayer type.' },
      { step: '3. Check Filings', detail: 'Inspect GSTR filing track record and address details.' },
      { step: '4. Log & Export', detail: 'Chain with PAN verification and export KYB audit proof.' },
    ],
    features: [
      { title: 'GSTIN Validity', detail: 'Real-time check of registration status and constitution of business.' },
      { title: 'Filing History', detail: 'Monitor return compliance for vendor and merchant underwriting.' },
      { title: 'PAN-GST Linking', detail: 'Cross-validate supplier PAN against GSTIN records downstream.' },
      { title: 'KYB Audit Trail', detail: 'Timestamped verification logs for NBFC and enterprise onboarding.' },
    ],
    compliance: [
      'Audit-ready KYB records for vendor and merchant onboarding',
      'Role-based access and encrypted REST endpoints',
    ],
    faqs: [
      { q: 'What can GST verification check?', a: 'GSTIN active status, legal/trade name, registration metadata, and filing history.' },
    ],
  },
  {
    id: 'dl',
    shortName: 'DL',
    title: 'Driving License Verification',
    subtitle: 'Verify driving license issuance, vehicle classes & validity in real time.',
    image: '/assets/dl-verify-hero.png',
    imageAlt: 'Mobile driving license verification workflow',
    highlights: ['Issuance Check', 'DOB Match', 'Validity Dates', 'Fleet Onboarding'],
    howItWorks: [
      { step: '1. Consent', detail: 'Capture holder consent along with DL number and date of birth.' },
      { step: '2. Query', detail: 'Validate against official issuance registries via secure REST API.' },
      { step: '3. Verify', detail: 'Confirm holder name, vehicle class, and license expiry status.' },
      { step: '4. Record', detail: 'Log masked verification token and trigger onboarding webhook.' },
    ],
    features: [
      { title: 'Instant Issuance Check', detail: 'Verify authentic DL numbers and issuing RTO details.' },
      { title: 'Vehicle Class & Expiry', detail: 'Check transport/non-transport entitlements and validity.' },
      { title: 'Gig & Fleet Ready', detail: 'Built for logistics, delivery, and field-agent KYC pipelines.' },
    ],
    compliance: [
      'Consent-driven verification with PII masking',
      'Tamper-evident onboarding logs',
    ],
    faqs: [
      { q: 'Who uses DL Verification?', a: 'Logistics platforms, gig marketplaces, lenders, and field-agent networks.' },
    ],
  },
  {
    id: 'itr',
    shortName: 'ITR',
    title: 'ITR Compliance',
    subtitle: 'Confirm ITR filing status and compliance signals for lending and underwriting.',
    image: '/assets/itr-verify-hero.png',
    imageAlt: 'ITR compliance and tax verification dashboard',
    highlights: ['Filing Status', 'Underwriting', 'NBFC Lending', 'Audit Logs'],
    howItWorks: [
      { step: '1. Consent', detail: 'Obtain taxpayer consent and PAN details.' },
      { step: '2. Check Status', detail: 'Query ITR filing compliance status across assessment years.' },
      { step: '3. Score Risk', detail: 'Feed compliance signal into credit or vendor onboarding rules.' },
      { step: '4. Archive', detail: 'Store encrypted audit reference in MIS.' },
    ],
    features: [
      { title: 'Compliance Verification', detail: 'Confirm ITR filing status quickly during loan or vendor underwriting.' },
      { title: 'Credit Risk Controls', detail: 'Combine with PAN and GST verification for holistic financial checks.' },
      { title: 'MIS & Exports', detail: 'Track checks cleanly in partner and enterprise dashboards.' },
    ],
    compliance: [
      'Consent-first tax compliance check',
      'Encrypted transport and masked identifier retention',
    ],
    faqs: [
      { q: 'How does ITR Compliance help NBFCs?', a: 'It confirms filing status rapidly during borrower and MSME credit evaluations.' },
    ],
  },
  {
    id: 'mca',
    shortName: 'MCA',
    title: 'MCA Verification',
    subtitle: 'Fetch company master data and director records via CIN/DIN.',
    image: null,
    imageAlt: 'Corporate MCA CIN and DIN verification',
    highlights: ['CIN / DIN Lookup', 'Director Details', 'Company Status', 'Corporate KYB'],
    howItWorks: [
      { step: '1. Enter CIN/DIN', detail: 'Submit Corporate Identity Number or Director Identification Number.' },
      { step: '2. Fetch Master Data', detail: 'Retrieve incorporation date, registered address, and status.' },
      { step: '3. Verify Signatories', detail: 'Cross-check active directors and authorized signatories.' },
      { step: '4. Store KYB Proof', detail: 'Export structured JSON and audit-ready compliance logs.' },
    ],
    features: [
      { title: 'Company Master Data', detail: 'Verify active/strike-off status, ROC, and incorporation metadata via CIN.' },
      { title: 'Director Verification', detail: 'Validate DIN status and associated directorships for corporate KYB.' },
      { title: 'B2B Onboarding', detail: 'Accelerate enterprise merchant, NBFC, and distributor due diligence.' },
    ],
    compliance: [
      'Structured corporate KYB audit trail',
      'API idempotency and role-based access control',
    ],
    faqs: [
      { q: 'What identifiers are supported?', a: 'Both Company Identification Number (CIN) and Director Identification Number (DIN).' },
    ],
  },
  {
    id: 'passport',
    shortName: 'Passport',
    title: 'Passport Verification',
    subtitle: 'MRZ parsing (TD1/TD2/TD3), bio-page OCR, and expiry validation.',
    image: null,
    imageAlt: 'Passport MRZ and bio-page verification',
    highlights: ['MRZ Parsing', 'OCR Bio-Page', 'ePassport NFC', 'Sanctions Hooks'],
    howItWorks: [
      { step: '1. Capture', detail: 'Upload bio-page or scan MRZ; optionally tap NFC on ePassport.' },
      { step: '2. Parse', detail: 'Extract MRZ/OCR fields; validate checksums & formats.' },
      { step: '3. Match', detail: 'Compare name/DOB/number; optional selfie match and watchlists.' },
      { step: '4. Record', detail: 'Store masked identifiers, fire webhooks, and show MIS/exports.' },
    ],
    features: [
      { title: 'MRZ Parsing', detail: 'Read MRZ lines, validate ICAO 9303 checksums (TD1/TD2/TD3), and extract fields.' },
      { title: 'OCR Bio-Page', detail: 'High-accuracy OCR for name, passport number, DOB, expiry, nationality.' },
      { title: 'ePassport NFC', detail: 'Optional BAC/PACE read to fetch DG1/DG2 where permitted.' },
      { title: 'Holder Match', detail: 'Exact/fuzzy name match and optional selfie face match.' },
      { title: 'Expiry & Validity', detail: 'Check expiry date, issuing country code, and document type.' },
      { title: 'Audit & Exports', detail: 'Logs, webhooks, retries, dashboards, CSV/Excel exports.' },
    ],
    compliance: [
      'Consent-first flows with tamper-evident audit logs',
      'Masked storage of passport number; configurable retention/purge',
      'Optional sanctions/PEP and AML screening hooks',
    ],
    faqs: [
      { q: 'Do you support all MRZ formats?', a: 'Yes — TD1/TD2/TD3 (ICAO 9303) with checksum validation.' },
      { q: 'Is NFC/ePassport required?', a: 'No — NFC is optional; use when an ePassport chip is available.' },
    ],
  },
];

export const PRODUCTS = [
  {
    id: 'pos-device',
    category: 'Hardware Terminal',
    title: 'Android POS Devices',
    description:
      'Smart Android-based terminals with integrated card reader, secure PIN pad, biometric module, and thermal printer — preloaded with AEPS, Micro ATM, DMT & BBPS.',
    image: '/assets/hero-slide-3.png',
    specs: ['Chip & Magstripe Reader', 'Encrypted PIN Pad', 'Built-in Thermal Printer', 'Remote Firmware Telemetry'],
  },
  {
    id: 'mantra-mfs100',
    category: 'Biometric Hardware',
    title: 'Mantra MFS 100 / 110',
    description:
      'STQC-certified L0/L1 biometric fingerprint device pre-configured for AEPS cash withdrawals, balance inquiries, and Aadhaar eKYC authentication.',
    image: '/assets/aeps-hero.png',
    specs: ['STQC Certified', 'RD-Service Ready', 'L0/L1 Compliance', 'Plug-n-Play USB / OTG'],
  },
  {
    id: 'crm-software',
    category: 'Enterprise Software',
    title: 'Nidhi & Fintech CRM Software',
    description:
      'Complete lifecycle management for Nidhi companies, NBFCs, and fintech firms — covering member onboarding, loan/deposit tracking, and agent hierarchies.',
    image: '/assets/about-image.png',
    specs: ['Lead & Loan Lifecycle', 'Role-Based Access Control', 'Automated MIS Exports', 'API & Webhook Sync'],
  },
  {
    id: 'upi-collection',
    category: 'Payment Collection',
    title: 'UPI Collection & Dynamic QR',
    description:
      'Generate dynamic VPAs and QR codes for instant merchant and CMS collections with real-time webhook notifications and automated reconciliation.',
    image: '/assets/bbps-hero.png',
    specs: ['Dynamic VPA / QR', 'Auto Reconciliation', 'Instant Webhook Alerts', 'Zero Manual Matching'],
  },
  {
    id: 'saas-platform',
    category: 'White-Label BaaS',
    title: 'Hosted BaaS / SaaS Platform',
    description:
      'Launch your own white-labeled fintech business quickly with custom domains, multi-tier distributor commissions, and subscription-ready infrastructure.',
    image: '/assets/hero-slide-1.png',
    specs: ['Custom Domain & Branding', 'Multi-Tier Commission Slabs', 'Hosted High-Availability Infra', '24×7 Technical Support'],
  },
  {
    id: 'fintech-website',
    category: 'Digital Engineering',
    title: 'Fintech Website & Portal Suite',
    description:
      'Blazing-fast, SEO-ready corporate websites and RBAC portals built with React, Tailwind, and secure backends with KYC flows and payment integrations.',
    image: '/assets/pan-verify-hero.png',
    specs: ['WCAG Accessible UI', 'Core Web Vitals Ready', 'RBAC & Audit Trails', 'Starter / Business / Enterprise'],
  },
];

export const ECOSYSTEM_PARTNERS = [
  {
    id: 'retailers-agents',
    title: 'Retailers & Banking Agents',
    description:
      'Empower local kirana stores and CSP outlets to operate as full-service banking points offering AEPS cash-out, DMT, Micro ATM, and BBPS bill payments.',
    tag: 'Last-Mile Bharat',
    highlights: ['Pre-provisioned POS & Biometrics', 'T+0 Same-Day Settlement'],
  },
  {
    id: 'nbfcs-mfis',
    title: 'NBFCs & Microfinance (MFIs)',
    description:
      'Digitize doorstep EMI collections with offline-capable CMS apps, geo-tagged receipts, PAN/Aadhaar/ITR verification APIs, and automated ledger reconciliation.',
    tag: 'Lending & Collections',
    highlights: ['CMS Doorstep EMI Collection', 'Instant KYB & Credit Checks'],
  },
  {
    id: 'nidhi-coops',
    title: 'Nidhi Companies & Co-operatives',
    description:
      'Streamline member onboarding, branch operations, and collection workflows with dedicated Nidhi CRM software and real-time MIS reporting.',
    tag: 'Member Lifecycle',
    highlights: ['Nidhi CRM Software', 'Multi-Branch Hierarchy'],
  },
  {
    id: 'fintech-startups',
    title: 'Fintech Startups & API Integrators',
    description:
      'Build faster with developer-friendly REST APIs, sandbox environments, idempotency keys, dynamic UPI QR, and instant KYC/KYB verification endpoints.',
    tag: 'API-First Scale',
    highlights: ['Sandbox & Clean Docs', 'Real-Time Webhooks'],
  },
  {
    id: 'distributors-resellers',
    title: 'Distributors & SaaS Resellers',
    description:
      'Launch and scale your own branded fintech network with white-label portals, custom domains, role-based access, and multi-tier commission structures.',
    tag: 'White-Label Networks',
    highlights: ['White-Label Portals', 'Configurable Commission Slabs'],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rohit Patil',
    role: 'Retailer – Maharashtra',
    quote: 'AEPS + DMT uptime is excellent. Settlements are fast and reliable.',
  },
  {
    name: 'Nisha Mehta',
    role: 'NBFC Ops – Karnataka',
    quote: 'Verification APIs cut onboarding by 60%. Great docs and API speed.',
  },
  {
    name: 'Amit Desai',
    role: 'Distributor – Gujarat',
    quote: 'Devices arrived pre-provisioned. Field rollout was smooth.',
  },
  {
    name: 'Sana Raza',
    role: 'Fintech PM – Delhi',
    quote: 'Simple dashboard. Realtime alerts and easy API monitoring.',
  },
  {
    name: 'Rajeev Sharma',
    role: 'CMS Agent – MP',
    quote: 'CMS helped collect EMI at doorsteps. Fast reconciliation too.',
  },
  {
    name: 'Neha Joshi',
    role: 'SaaS Reseller – Telangana',
    quote: 'White-label options helped us scale and retain clients.',
  },
  {
    name: 'Vikas Kumar',
    role: 'Agent – Rajasthan',
    quote: 'BBPS collections improved our walk-in customer traffic.',
  },
  {
    name: 'Pooja Thakur',
    role: 'B2B Client – UP',
    quote: 'We integrated UPI QR in a day. Dynamic VPA generation works well.',
  },
  {
    name: 'Zaid Sheikh',
    role: 'API Integrator – Mumbai',
    quote: 'Clear API responses and real-time status. Easy to test and go live.',
  },
  {
    name: 'Simran Bhat',
    role: 'CRM Client – Pune',
    quote: 'CRM is simple and robust. Staff can manage onboarding without training.',
  },
];

export const LEGAL_POLICIES = {
  refunds: {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Know our policy on cancellations, failed transactions, and refunds.',
    intro:
      'At Anada Technologies, we prioritize transparency and fairness in our dealings. This Refund & Cancellation Policy outlines the conditions under which refunds may be issued and transactions may be canceled.',
    sections: [
      {
        heading: '1. Digital Services & APIs',
        body: 'All digital services (e.g., AEPS, DMT, BBPS, Micro ATM, API integrations) are non-refundable once delivered or credited. These are prepaid and consumable services. Any issues must be reported within 24 hours for investigation.',
      },
      {
        heading: '2. Failed Transactions',
        body: 'In case of a failed transaction, the amount will automatically be reversed to your original payment method within 5–7 business days. If the reversal is not reflected, please raise a support ticket at support@anadatech.in.',
      },
      {
        heading: '3. Cancellation Policy',
        body: 'Services once activated (e.g., KYC APIs, POS registration, onboarding) cannot be canceled or transferred. Device-based services (like Micro ATM) are non-cancellable once dispatched or activated.',
      },
      {
        heading: '4. Device Refunds',
        body: 'Refunds on POS/Micro ATM devices are applicable only if the product is damaged during shipping and reported within 48 hours. No refunds will be issued once the device is activated or linked to your ID.',
      },
      {
        heading: '5. Subscription Plans',
        body: 'Subscriptions (monthly/yearly) are non-refundable once activated. You may cancel auto-renewal from your account settings before the next billing cycle.',
      },
      {
        heading: '6. How to Request a Refund',
        body: 'If you believe you are eligible for a refund, please email us at support@anadatech.in with your order ID, transaction reference, and reason for the refund. All requests are reviewed within 72 hours.',
      },
      {
        heading: '7. Policy Updates',
        body: 'This policy may be revised at any time without notice. Updates will be posted on this page. Continued use of our services implies acceptance of the revised terms.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Anada Technologies Private Limited safeguards partner and customer data.',
    intro:
      'Anada Technologies Private Limited is committed to data protection, consent-first verification workflows, masked identifier storage, and strict role-based access controls.',
    sections: [
      {
        heading: 'Data Minimization & Masking',
        body: 'Verification workflows (such as Aadhaar, PAN, and Passport checks) enforce masked identifier storage, Virtual ID (VID) support where feasible, and PII redaction controls.',
      },
      {
        heading: 'Audit Trails & Security',
        body: 'All API calls and partner operations use AES-encrypted transport, tamper-evident audit logs, device whitelisting, and configurable data retention and purge policies.',
      },
      {
        heading: 'Contact for Privacy Inquiries',
        body: 'For privacy, compliance, or data retention questions, write to hello@anadatech.com or support@anadatech.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Enterprise service usage, KYB/KYC compliance, and settlement terms.',
    intro:
      'Use of AnadaTech fintech rails, verification APIs, and hardware terminals is governed by sponsor bank policies, NPCI/RBI operating guidelines, and completed KYB/KYC onboarding.',
    sections: [
      {
        heading: 'Partner Eligibility',
        body: 'Partners, agents, and enterprises must complete KYB/KYC verification (PAN, Aadhaar, address, and bank proof) and maintain active RD-Service or terminal provisioning as applicable.',
      },
      {
        heading: 'Settlement & SLA',
        body: 'T+0 and T+1 settlement windows apply based on volume, risk profile, and sponsor bank cut-offs. Detailed MIS and statements are available in the partner dashboard.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    subtitle: 'Essential session and preference cookies used on AnadaTech portals.',
    intro:
      'AnadaTech uses essential cookies and browser storage to maintain secure portal sessions, remember UI preferences, and monitor platform reliability.',
    sections: [
      {
        heading: 'Essential & Security Cookies',
        body: 'Required for authentication, CSRF protection, role-based dashboard routing, and API sandbox session continuity.',
      },
      {
        heading: 'Analytics & Performance',
        body: 'Helps us monitor uptime, API documentation usability, and Core Web Vitals without selling personal information to third parties.',
      },
    ],
  },
};
