import { Icon } from './Icons'

export default function MapEmbed({
  height = 420,
  rounded = 16,
  query = 'Kimathi Street Nairobi CBD Kenya',
}) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed&z=16&hl=en`

  return (
    <div style={{ borderRadius: rounded, overflow: 'hidden', border: '1.5px solid #D1FAE5', boxShadow: '0 4px 24px rgba(27,94,59,0.10)', lineHeight: 0, position: 'relative' }}>
      {/* Branded top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 2, background: 'linear-gradient(135deg,#1B5E3B,#2E7D52)', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon name="mapPin" size={16} color="#F4B942" strokeWidth={2} />
        <span style={{ color: '#fff', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans',sans-serif" }}>
          {query.split(',')[0].trim() || 'Our Location'}
        </span>
      </div>

      <iframe
        src={src}
        width="100%"
        height={height}
        style={{ border: 0, display: 'block', marginTop: 40 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Samcy Insurance Location"
      />
    </div>
  )
}
