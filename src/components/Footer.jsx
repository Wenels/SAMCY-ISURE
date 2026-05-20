import { Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'
import { Icon } from './Icons'
import { NAV_ITEMS, SERVICES } from '../data/constants'

export default function Footer() {
  const { settings } = useSettings()

  const brandName  = settings?.brandName  || 'SAMCY Insurance'
  const tagline    = settings?.brandTagline || 'Making insurance simple, flexible and reliable for every Kenyan.'
  const iraNumber  = settings?.iraNumber  || 'IRA-A123456'
  const address    = settings?.raw?.contact_address  || 'Samcy House, 4th Floor\nKimathi Street, Nairobi CBD'
  const phone1     = settings?.raw?.contact_phone1   || '+254 700 000 000'
  const phone2     = settings?.raw?.contact_phone2   || '020 810 0450'
  const email      = settings?.raw?.contact_email    || 'info@samcyinsurance.co.ke'
  const hours      = settings?.raw?.contact_hours    || 'Mon–Fri: 8am–6pm\nSat: 9am–1pm'

  const contactRows = [
    { icon: 'mapPin',  label: 'Address', value: address },
    { icon: 'phone',   label: 'Phone',   value: `${phone1}\n${phone2}` },
    { icon: 'mail',    label: 'Email',   value: email },
    { icon: 'clock',   label: 'Hours',   value: hours },
  ]

  return (
    <footer className="footer">
      <div className="container" style={{ padding: '60px 24px 36px' }}>
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: '#F4B942', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#0D3D25', fontSize: 18, fontFamily: "'Playfair Display',serif" }}>
                {brandName.charAt(0)}
              </div>
              <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 18 }}>{brandName}</span>
            </div>
            <p style={{ color: '#9CA3AF', fontSize: 14, lineHeight: 1.75, marginBottom: 14 }}>{tagline}</p>
            <div style={{ color: '#6B7280', fontSize: 13 }}>
              Registered in Kenya<br />IRA Reg. No. {iraNumber}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            {NAV_ITEMS.map(({ label, path }) => (
              <Link key={path} to={path} className="footer-link">{label}</Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <div className="footer-col-title">Services</div>
            {SERVICES.map(s => (
              <Link key={s.id} to="/services" className="footer-link">{s.title}</Link>
            ))}
          </div>

          {/* Support */}
          <div>
            <div className="footer-col-title">Support</div>
            {[
              { label: 'Get a Quote',        path: null },
              { label: 'File a Claim',       path: '/contact' },
              { label: 'Customer Support',   path: '/contact' },
              { label: 'FAQs',               path: '/policies' },
              { label: 'Speak to Us',        path: '/contact' },
              { label: 'Request Assistance', path: '/contact' },
            ].map(({ label, path }) =>
              path
                ? <Link key={label} to={path} className="footer-link">{label}</Link>
                : <span key={label} className="footer-link">{label}</span>
            )}
          </div>

          {/* Contact */}
          <div>
            <div className="footer-col-title">Contact</div>
            {contactRows.map(({ icon, label, value }) => (
              <div key={label} style={{ display: 'flex', gap: 10, marginBottom: 14, alignItems: 'flex-start' }}>
                <div style={{ marginTop: 1, flexShrink: 0 }}>
                  <Icon name={icon} size={14} color="#F4B942" strokeWidth={2} />
                </div>
                <div>
                  <div style={{ color: '#6B7280', fontSize: 12, fontWeight: 600, marginBottom: 1, textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                  <div style={{ color: '#9CA3AF', fontSize: 13, lineHeight: 1.65, whiteSpace: 'pre-line' }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ color: '#6B7280', fontSize: 13 }}>© {new Date().getFullYear()} {brandName}. All rights reserved.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <span key={l} style={{ color: '#6B7280', fontSize: 13, cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
