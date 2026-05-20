// ─── Brand Colors ────────────────────────────────────────────────────────────
export const C = {
  primary:      '#1B5E3B',
  primaryDark:  '#0D3D25',
  primaryLight: '#2E7D52',
  gold:         '#F4B942',
  goldLight:    '#FEF3C7',
  bgLight:      '#F0F9F4',
  border:       '#D1FAE5',
  textDark:     '#0D2B1A',
  textGray:     '#4B5563',
  textMuted:    '#9CA3AF',
  white:        '#ffffff',
}

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { label: 'Home',     path: '/' },
  { label: 'Features', path: '/features' },
  { label: 'About',    path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Policies', path: '/policies' },
  { label: 'Contact',  path: '/contact' },
]

// ─── Insurance Services ───────────────────────────────────────────────────────
// icon field = key string for Icons.jsx <Icon name={s.icon} />
export const SERVICES = [
  {
    id: 'life',
    icon: 'shield',
    title: 'Life Insurance',
    desc: 'Protect your loved ones and secure their future with dependable life insurance solutions tailored to your personal goals and long-term plans.',
    price: 'From KES 1,500/mo',
    features: ['Death benefit coverage', 'Terminal illness rider', 'Flexible premiums', 'Tax benefits'],
  },
  {
    id: 'health',
    icon: 'heartPulse',
    title: 'Health Insurance',
    desc: 'Access reliable healthcare protection that helps you prepare for medical needs, hospital care and everyday treatment with confidence.',
    price: 'From KES 2,500/mo',
    features: ['Inpatient & outpatient', 'Dental & optical', 'Maternity cover', 'Emergency cover'],
  },
  {
    id: 'auto',
    icon: 'car',
    title: 'Auto Insurance',
    desc: 'Stay protected on the road with flexible cover designed to support vehicle owners against accidents, risks and unexpected events.',
    price: 'From KES 800/mo',
    features: ['Comprehensive cover', 'Third party liability', 'Roadside assistance', 'Windscreen cover'],
  },
  {
    id: 'property',
    icon: 'home',
    title: 'Property Insurance',
    desc: 'Safeguard your home, business or valuable assets with insurance solutions built for real-world protection and peace of mind.',
    price: 'From KES 1,200/mo',
    features: ['Fire & theft', 'Natural disasters', 'Liability coverage', 'Contents insurance'],
  },
  {
    id: 'savings',
    icon: 'savings',
    title: 'Smart Saving',
    desc: 'Build disciplined savings while also building long-term protection. A smart way to grow your wealth and secure your financial future.',
    price: 'From KES 3,000/mo',
    features: ['Guaranteed returns', 'Bonus additions', 'Flexible contributions', 'Loan facility'],
  },
  {
    id: 'education',
    icon: 'graduation',
    title: 'Education Insurance',
    desc: "Plan ahead for your children's school and university education needs with structured long-term savings and insurance protection.",
    price: 'From KES 2,000/mo',
    features: ['School fees cover', 'University savings', 'Premium waiver on death', 'Guaranteed payouts'],
  },
  {
    id: 'goals',
    icon: 'target',
    title: 'Goals Insurance',
    desc: 'Stay focused on key life goals while maintaining dependable financial protection. Designed for people who plan with purpose.',
    price: 'From KES 1,800/mo',
    features: ['Custom goal setting', 'Milestone payouts', 'Life cover included', 'Flexible terms'],
  },
]

// ─── Policies ─────────────────────────────────────────────────────────────────
// icon = key string for Icons.jsx
export const POLICIES = [
  {
    icon: 'target',
    title: 'Goals Insurance',
    tag: 'Most Popular',
    color: '#1B5E3B',
    price: 'From KES 1,800/mo',
    desc: 'Designed for people who want to stay focused on key life goals while maintaining dependable financial protection. Set milestones, track progress and stay protected every step of the way.',
    features: ['Custom goal setting', 'Milestone payouts', 'Life cover included', 'Annual review meetings'],
  },
  {
    icon: 'savings',
    title: 'Smart Saving',
    tag: 'Best Value',
    color: '#2E7D52',
    price: 'From KES 3,000/mo',
    desc: 'A disciplined approach to saving while building long-term protection. Watch your money grow with guaranteed returns while your family stays fully covered.',
    features: ['Guaranteed returns', 'Bonus additions', 'Flexible contributions', 'Loan facility'],
  },
  {
    icon: 'graduation',
    title: 'Education Insurance',
    tag: 'For Families',
    color: '#0B4F6C',
    price: 'From KES 2,000/mo',
    desc: "Supports families planning ahead for school and university education needs. Structured long-term savings with guaranteed payouts timed to school fee cycles.",
    features: ['School fees cover', 'University savings', 'Premium waiver on death', 'Guaranteed payouts'],
  },
]

// ─── Team ─────────────────────────────────────────────────────────────────────
export const TEAM = [
  { name: 'James Mwangi',  role: 'CEO & Founder',       initials: 'JM' },
  { name: 'Sarah Njeri',   role: 'Head of Operations',   initials: 'SN' },
  { name: 'David Ochieng', role: 'Chief Actuary',        initials: 'DO' },
  { name: 'Grace Wambui',  role: 'Customer Relations',   initials: 'GW' },
]

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: 'Mary Kamau',
    location: 'Nairobi',
    text: 'Samcy Insurance helped me find the perfect education policy for my children. The team was patient and explained everything clearly. Truly professional service.',
    rating: 5,
  },
  {
    name: 'Peter Otieno',
    location: 'Kisumu',
    text: "When I had a health emergency, they processed my claim within 48 hours. Outstanding support — I'll never go anywhere else.",
    rating: 5,
  },
  {
    name: 'Fatuma Hassan',
    location: 'Mombasa',
    text: 'The free consultancy helped me understand what I actually needed. I saved money and got better coverage. Highly recommend Samcy Insurance.',
    rating: 5,
  },
]

// ─── FAQs ─────────────────────────────────────────────────────────────────────
export const FAQS = [
  {
    q: 'How do I get a quote?',
    a: "Click 'Get a Quote' on any page, fill in your details and select your preferred insurance type. Our team will respond within 24 hours with a personalized proposal.",
  },
  {
    q: 'Can I switch policies later?',
    a: 'Yes. You can upgrade, downgrade or switch between policies at any renewal period. Our team guides you through the process with no hidden charges.',
  },
  {
    q: 'How are claims processed?',
    a: 'Standard claims are processed within 48–72 hours. Emergency medical claims are fast-tracked. You can submit via WhatsApp, email or in person.',
  },
  {
    q: 'Are there discounts for families?',
    a: 'Yes! We offer family bundle discounts of up to 20% when you insure multiple family members. Ask about our Family Protection packages.',
  },
  {
    q: 'What documents do I need to get started?',
    a: 'A valid National ID or Passport, KRA PIN certificate, and a recent passport photo. Additional documents may be required depending on the policy.',
  },
  {
    q: 'Is my personal data safe with Samcy?',
    a: 'Absolutely. We use industry-standard encryption and never share your personal data with third parties without your consent. Your privacy is our priority.',
  },
]

// ─── Features ─────────────────────────────────────────────────────────────────
// icon = key string for Icons.jsx
export const FEATURES = [
  { icon: 'phone',      title: '24/7 Customer Support',     desc: 'Our team is always available via phone, WhatsApp or email to assist with insurance needs, policy questions and claims at any time.' },
  { icon: 'creditCard', title: 'Flexible Premiums',          desc: 'Choose payment plans that match your budget — monthly, quarterly or annually. Premiums start from as low as KES 800/month with no hidden charges.' },
  { icon: 'lock',       title: 'Secure Processes',           desc: 'All personal data and policy information is handled with the highest security standards. Simple, transparent and reliable insurance handling.' },
  { icon: 'sliders',    title: 'Control Over Policy',        desc: 'Manage your policies online or in person. Upgrade, downgrade or switch coverage at any renewal period with full flexibility and expert guidance.' },
  { icon: 'shield',     title: 'Reliable Protection',        desc: 'Our products are designed to protect you when you need it most. Standard claims are processed within 48–72 hours. No delays, no excuses.' },
  { icon: 'message',    title: 'Free Consultancy',           desc: 'Every new client gets a free consultation. Our experts help you understand your options and choose the best coverage with zero sales pressure.' },
  { icon: 'smartphone', title: 'WhatsApp Claims',            desc: "Submit and track your claims directly on WhatsApp — the easiest, fastest way to get support without visiting an office or filling paper forms." },
  { icon: 'users',      title: 'Family Bundle Discounts',    desc: 'Insure your entire family under one account and save up to 20% on premiums. Family protection packages designed for Kenyan households.' },
  { icon: 'monitor',    title: 'Digital Policy Access',      desc: 'Access and manage all your policies, documents and payment history from any device at any time. No paperwork, no queues, full digital control.' },
]

// ─── Coverage Stats ───────────────────────────────────────────────────────────
export const STATS = [
  { value: '5,000+', label: 'Happy Clients' },
  { value: '7',      label: 'Insurance Products' },
  { value: '98%',    label: 'Satisfaction Rate' },
  { value: '48hrs',  label: 'Claims Processing' },
  { value: '10+',    label: 'Years Experience' },
]

// ─── Contact Info ─────────────────────────────────────────────────────────────
// icon = key string for Icons.jsx
export const CONTACT_INFO = [
  { icon: 'mapPin',    label: 'Address',       value: 'Samcy House, 4th Floor\nKimathi Street, Nairobi CBD' },
  { icon: 'phone',     label: 'Phone',         value: '+254 700 000 000\n020 810 0450' },
  { icon: 'mail',      label: 'Email',         value: 'info@samcyinsurance.co.ke' },
  { icon: 'whatsapp',  label: 'WhatsApp',      value: '+254 789 668 042' },
  { icon: 'clock',     label: 'Working Hours', value: 'Mon–Fri: 8:00am – 6:00pm\nSaturday: 9:00am – 1:00pm\nSunday: Closed' },
]

// ─── Coverage Amounts ─────────────────────────────────────────────────────────
export const COVERAGE_AMOUNTS = [
  'KES 500,000 – 1,000,000',
  'KES 1,000,000 – 5,000,000',
  'KES 5,000,000 – 10,000,000',
  'KES 10,000,000+',
]
