import { createContext, useContext, useState, useEffect } from 'react'
import { getSettings, getTeam, getTestimonials, getFaqs, getServiceOverrides } from '../lib/adminApi'
import {
  SERVICES as DEFAULT_SERVICES,
  TEAM as DEFAULT_TEAM,
  TESTIMONIALS as DEFAULT_TESTIMONIALS,
  FAQS as DEFAULT_FAQS,
  STATS as DEFAULT_STATS,
  CONTACT_INFO as DEFAULT_CONTACT,
} from '../data/constants'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(null)
  const [loading,  setLoading]  = useState(true)

  useEffect(() => { loadAll() }, [])

  async function loadAll() {
    try {
      const [raw, team, testimonials, faqs, serviceOverrides] = await Promise.all([
        getSettings(),
        getTeam(),
        getTestimonials(),
        getFaqs(),
        getServiceOverrides(),
      ])

      // Merge service overrides with defaults
      const services = DEFAULT_SERVICES.map(s => ({
        ...s,
        ...(serviceOverrides[s.id] || {}),
      }))

      // Build contact info — icon keys match Icons.jsx ICON_MAP
      const contactInfo = raw.contact_address ? [
        { icon: 'mapPin',   label: 'Address',       value: raw.contact_address || '' },
        { icon: 'phone',    label: 'Phone',         value: [raw.contact_phone1, raw.contact_phone2].filter(Boolean).join('\n') },
        { icon: 'mail',     label: 'Email',         value: raw.contact_email || '' },
        { icon: 'whatsapp', label: 'WhatsApp',      value: raw.contact_whatsapp || '' },
        { icon: 'clock',    label: 'Working Hours', value: raw.contact_hours || '' },
      ] : DEFAULT_CONTACT

      // Build stats array
      const stats = raw.stat_1_value ? [
        { value: raw.stat_1_value, label: raw.stat_1_label },
        { value: raw.stat_2_value, label: raw.stat_2_label },
        { value: raw.stat_3_value, label: raw.stat_3_label },
        { value: raw.stat_4_value, label: raw.stat_4_label },
        { value: raw.stat_5_value, label: raw.stat_5_label },
      ] : DEFAULT_STATS

      setSettings({
        raw,
        brandName:    raw.brand_name    || 'SAMCY Insurance',
        brandTagline: raw.brand_tagline || 'Making insurance simple, flexible and reliable.',
        iraNumber:    raw.brand_ira_number || 'IRA-A123456',
        heroBadge:    raw.hero_badge    || "🛡️ Kenya's Trusted Insurance Partner",
        aboutStory1:  raw.about_story_1 || '',
        aboutStory2:  raw.about_story_2 || '',
        aboutStory3:  raw.about_story_3 || '',
        aboutStats: {
          clients:      raw.about_stat_clients      || '5,000+',
          claims:       raw.about_stat_claims       || 'KES 200M+',
          satisfaction: raw.about_stat_satisfaction || '98%',
          years:        raw.about_stat_years        || '10+',
        },
        contactInfo,
        mapQuery:     raw.map_query || 'Kimathi Street Nairobi CBD Kenya',
        stats,
        team:         team.length ? team : DEFAULT_TEAM,
        testimonials: testimonials.filter(t => t.active !== false).length
                        ? testimonials.filter(t => t.active !== false)
                        : DEFAULT_TESTIMONIALS,
        faqs: faqs.filter(f => f.active !== false).length
                ? faqs.filter(f => f.active !== false)
                : DEFAULT_FAQS,
        services,
        whatsappNumber: raw.contact_whatsapp?.replace(/[^0-9]/g, '') || '254789668042',
      })
    } catch (err) {
      console.warn('SettingsContext: Could not load from Supabase, using defaults.', err)
      setSettings(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SettingsContext.Provider value={{ settings, loading, reload: loadAll }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>')
  return ctx
}
