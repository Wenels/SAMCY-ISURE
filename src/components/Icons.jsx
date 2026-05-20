/**
 * SAMCY INSURANCE — Icon Library
 * All icons are stroke-based SVGs (Feather Icons style).
 * ViewBox: 0 0 24 24 | strokeLinecap: round | strokeLinejoin: round
 *
 * Usage:
 *   import { Icon } from '../components/Icons'
 *   <Icon name="shield" size={28} color="#1B5E3B" strokeWidth={1.75} />
 */

// ── Base SVG wrapper ──────────────────────────────────────────────
function I({ s = 24, c = 'currentColor', w = 1.75, fill = 'none', children }) {
  return (
    <svg
      width={s} height={s} viewBox="0 0 24 24"
      fill={fill} stroke={c}
      strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'block', flexShrink: 0 }}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

// ═══════════════════════════════════════════════════════════════════
// SERVICE / PRODUCT ICONS
// ═══════════════════════════════════════════════════════════════════

// Life Insurance
export const ShieldIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </I>
)

// Health Insurance
export const HeartPulseIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    <path d="M12 3.5c1 1 2 2 2 3.5a2 2 0 01-4 0c0-1.5 1-2.5 2-3.5z" fill="none" />
  </I>
)

// Auto / Car Insurance
export const CarIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M19 17H5m14 0a2 2 0 002-2v-3l-2-6H5L3 12v3a2 2 0 002 2m14 0a2 2 0 01-2 2H7a2 2 0 01-2-2" />
    <circle cx="7.5" cy="17.5" r="1.5" />
    <circle cx="16.5" cy="17.5" r="1.5" />
  </I>
)

// Property / Home Insurance
export const HomeIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </I>
)

// Smart Saving / Banknote
export const SavingsIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </I>
)

// Education / Graduation
export const GraduationIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
    <path d="M6 12v5c2 2 4 3 6 3s4-1 6-3v-5" />
    <line x1="22" y1="10" x2="22" y2="16" />
    <circle cx="22" cy="16.5" r=".5" fill="currentColor" />
  </I>
)

// Goals / Target
export const TargetIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </I>
)

// ═══════════════════════════════════════════════════════════════════
// FEATURE ICONS
// ═══════════════════════════════════════════════════════════════════

// Phone / 24/7 Support
export const PhoneIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 010 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91A16 16 0 0016.09 18l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0124 19v3" />
  </I>
)

// Credit Card / Flexible Premiums
export const CreditCardIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
  </I>
)

// Lock / Secure
export const LockIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </I>
)

// Sliders / Control Over Policy
export const SlidersIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </I>
)

// Chat Bubble / Free Consultancy
export const MessageIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
  </I>
)

// Smartphone / WhatsApp Claims
export const SmartphoneIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </I>
)

// Users / Family Bundle
export const UsersIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87" />
    <path d="M16 3.13a4 4 0 010 7.75" />
  </I>
)

// Monitor / Digital Access
export const MonitorIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </I>
)

// ═══════════════════════════════════════════════════════════════════
// CONTACT / LOCATION ICONS
// ═══════════════════════════════════════════════════════════════════

// Map Pin / Address
export const MapPinIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </I>
)

// Mail / Email
export const MailIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </I>
)

// Clock / Working Hours
export const ClockIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </I>
)

// WhatsApp / Chat
export const WhatsAppIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
  </I>
)

// ═══════════════════════════════════════════════════════════════════
// UI / STATUS ICONS
// ═══════════════════════════════════════════════════════════════════

// Check (list items)
export const CheckIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="20 6 9 17 4 12" />
  </I>
)

// Check Circle (success state)
export const CheckCircleIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </I>
)

// X / Close
export const XIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </I>
)

// X Circle (error)
export const XCircleIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </I>
)

// Arrow Right
export const ArrowRightIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </I>
)

// Star (ratings/testimonials)
export const StarIcon = ({ s, c, w, filled = false }) => (
  <I s={s} c={c} w={w} fill={filled ? c : 'none'}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </I>
)

// Zap / Quick Response
export const ZapIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </I>
)

// Briefcase / Professional
export const BriefcaseIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
  </I>
)

// Handshake / Reliable Support (custom drawn)
export const HandshakeIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M6 9L2 12l4 3" />
    <path d="M18 9l4 3-4 3" />
    <path d="M8 12h8" />
    <path d="M10 9V6a1 1 0 011-1h2a1 1 0 011 1v3" />
    <path d="M10 15v3a1 1 0 001 1h2a1 1 0 001-1v-3" />
  </I>
)

// Lightbulb / Practical Solutions
export const LightbulbIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="9" y1="18" x2="15" y2="18" />
    <line x1="10" y1="22" x2="14" y2="22" />
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14" />
  </I>
)

// Calendar / Future Planning
export const CalendarIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </I>
)

// UserCheck / Professional Guidance
export const UserCheckIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <polyline points="17 11 19 13 23 9" />
  </I>
)

// Trending Up / Stats / Savings
export const TrendingUpIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </I>
)

// Bar Chart / Dashboard
export const BarChartIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </I>
)

// Building / Brand & Company
export const BuildingIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="3" y="3" width="13" height="18" />
    <path d="M21 8h-4v13" />
    <path d="M7 7h2M7 11h2M7 15h2M13 7h2M13 11h2M13 15h2" />
  </I>
)

// Clipboard / Quote Requests
export const ClipboardIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    <line x1="9" y1="12" x2="15" y2="12" />
    <line x1="9" y1="16" x2="13" y2="16" />
  </I>
)

// Inbox / Messages
export const InboxIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
  </I>
)

// Help Circle / FAQ
export const HelpCircleIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </I>
)

// Key / Login
export const KeyIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </I>
)

// Log Out
export const LogOutIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </I>
)

// Bell / Notifications
export const BellIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </I>
)

// Eye / View
export const EyeIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </I>
)

// Eye Off / Hide
export const EyeOffIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </I>
)

// Plus / Add
export const PlusIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </I>
)

// Edit / Pencil
export const EditIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </I>
)

// Trash / Delete
export const TrashIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </I>
)

// Save / Floppy Disk
export const SaveIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </I>
)

// Plus Circle
export const PlusCircleIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </I>
)

// Globe (location/international)
export const GlobeIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
  </I>
)

// Umbrella / Insurance general
export const UmbrellaIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M23 12a11.05 11.05 0 00-22 0zm-5 7a3 3 0 01-6 0v-7" />
  </I>
)

// Activity / Health
export const ActivityIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </I>
)

// Plane / Travel
export const PlaneIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
  </I>
)

// Award / Achievement
export const AwardIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </I>
)

// Settings / Gear
export const SettingsIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </I>
)

// Parking / Car marker
export const ParkingIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 17V7h4a3 3 0 010 6H9" />
  </I>
)

// Search
export const SearchIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </I>
)

// ChevronDown (FAQ toggle)
export const ChevronDownIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <polyline points="6 9 12 15 18 9" />
  </I>
)

// External Link
export const ExternalLinkIcon = ({ s, c, w }) => (
  <I s={s} c={c} w={w}>
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </I>
)

// ═══════════════════════════════════════════════════════════════════
// ICON LOOKUP MAP + GENERIC <Icon> COMPONENT
// ═══════════════════════════════════════════════════════════════════

const ICON_MAP = {
  // Services
  shield:      ShieldIcon,
  heartPulse:  HeartPulseIcon,
  car:         CarIcon,
  home:        HomeIcon,
  savings:     SavingsIcon,
  graduation:  GraduationIcon,
  target:      TargetIcon,
  // Features
  phone:       PhoneIcon,
  creditCard:  CreditCardIcon,
  lock:        LockIcon,
  sliders:     SlidersIcon,
  message:     MessageIcon,
  smartphone:  SmartphoneIcon,
  users:       UsersIcon,
  monitor:     MonitorIcon,
  // Contact
  mapPin:      MapPinIcon,
  mail:        MailIcon,
  clock:       ClockIcon,
  whatsapp:    WhatsAppIcon,
  // UI
  check:       CheckIcon,
  checkCircle: CheckCircleIcon,
  x:           XIcon,
  xCircle:     XCircleIcon,
  arrowRight:  ArrowRightIcon,
  star:        StarIcon,
  zap:         ZapIcon,
  briefcase:   BriefcaseIcon,
  handshake:   HandshakeIcon,
  lightbulb:   LightbulbIcon,
  calendar:    CalendarIcon,
  userCheck:   UserCheckIcon,
  trendingUp:  TrendingUpIcon,
  barChart:    BarChartIcon,
  building:    BuildingIcon,
  clipboard:   ClipboardIcon,
  inbox:       InboxIcon,
  helpCircle:  HelpCircleIcon,
  key:         KeyIcon,
  logOut:      LogOutIcon,
  bell:        BellIcon,
  eye:         EyeIcon,
  eyeOff:      EyeOffIcon,
  plus:        PlusIcon,
  plusCircle:  PlusCircleIcon,
  edit:        EditIcon,
  trash:       TrashIcon,
  save:        SaveIcon,
  globe:       GlobeIcon,
  umbrella:    UmbrellaIcon,
  activity:    ActivityIcon,
  plane:       PlaneIcon,
  award:       AwardIcon,
  settings:    SettingsIcon,
  parking:     ParkingIcon,
  search:      SearchIcon,
  chevronDown: ChevronDownIcon,
  externalLink:ExternalLinkIcon,
}

/**
 * Generic Icon component — renders any icon by name.
 *
 * @param {string}  name         Icon name from ICON_MAP
 * @param {number}  size         Width & height in px (default 24)
 * @param {string}  color        Stroke color (default 'currentColor')
 * @param {number}  strokeWidth  Stroke thickness (default 1.75)
 */
export function Icon({ name, size = 24, color = 'currentColor', strokeWidth = 1.75 }) {
  const Comp = ICON_MAP[name]
  if (!Comp) {
    console.warn(`Icon "${name}" not found in Icons.jsx`)
    return null
  }
  return <Comp s={size} c={color} w={strokeWidth} />
}

/**
 * IconBox — Icon inside a styled rounded square.
 * Gives the "green chip" look used in feature/service cards.
 *
 * @param {string}  name      Icon name
 * @param {number}  size      Box size in px (default 52)
 * @param {number}  iconSize  SVG size inside box (default 26)
 * @param {string}  bg        Background color (default light green)
 * @param {string}  color     Icon stroke color (default primary green)
 * @param {number}  radius    Border radius (default 14)
 */
export function IconBox({
  name,
  size = 52,
  iconSize = 26,
  bg = '#F0F9F4',
  color = '#1B5E3B',
  radius = 14,
  style = {},
}) {
  return (
    <div style={{
      width: size, height: size, borderRadius: radius,
      background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      ...style,
    }}>
      <Icon name={name} size={iconSize} color={color} strokeWidth={1.75} />
    </div>
  )
}

export default Icon
