# 🛡️ Samcy Insurance — Full React + Supabase Website + Admin Panel

A complete, production-ready insurance website with a full admin panel, built with **React**, **React Router** and **Supabase**.

---

## 📁 Project Structure

```
samcy-insurance/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx                    # App entry point
│   ├── App.jsx                     # Router + QuoteModal context + SettingsContext
│   ├── index.css                   # All styles + animations + mobile responsive
│   ├── context/
│   │   └── SettingsContext.jsx     # Loads dynamic settings from Supabase
│   ├── lib/
│   │   ├── supabase.js             # Supabase client + form submission helpers
│   │   └── adminApi.js             # All admin Supabase operations
│   ├── hooks/
│   │   └── useScrollAnimation.js  # Intersection Observer + counter animations
│   ├── data/
│   │   └── constants.js           # Default data (fallback if Supabase is empty)
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky nav with mobile hamburger
│   │   ├── Footer.jsx              # Footer with dynamic brand/contact data
│   │   ├── QuoteModal.jsx          # 3-step quote form → saves to Supabase
│   │   ├── MapEmbed.jsx            # Free Google Maps embed (no API key needed)
│   │   └── Animate.jsx             # Scroll-triggered animation wrapper
│   └── pages/
│       ├── Home.jsx                # Homepage (dynamic stats, services, testimonials)
│       ├── Features.jsx            # Features + comparison table
│       ├── About.jsx               # About (dynamic story, team, testimonials)
│       ├── Services.jsx            # All 7 services (dynamic pricing)
│       ├── Policies.jsx            # Policies + dynamic FAQ accordion
│       ├── Contact.jsx             # Contact form + dynamic info + map
│       └── Admin.jsx               # 🔐 Full admin panel (10 tabs)
├── supabase/
│   ├── schema.sql                  # Core tables (quote_requests, contact_messages)
│   └── schema_admin.sql           # Admin tables (settings, team, testimonials, faqs, services)
├── .env.example                    # Environment variable template
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
**a)** Create a free project at [supabase.com](https://supabase.com)

**b)** Go to **SQL Editor → New Query**, run `supabase/schema.sql` first, then `supabase/schema_admin.sql`

**c)** Go to **Settings → API** and copy your URL and anon key

### 3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_ADMIN_PASSWORD=YourStrongPassword123
```

### 4. Start dev server
```bash
npm run dev
```

Website: [http://localhost:5173](http://localhost:5173)
Admin panel: [http://localhost:5173/admin](http://localhost:5173/admin)

---

## 🔐 Admin Panel

### Access
Navigate to `/admin` on your website. Log in with the password set in `VITE_ADMIN_PASSWORD`.

### Admin Tabs

| Tab | What you can do |
|-----|----------------|
| 📊 **Dashboard** | View total quotes, messages, weekly activity |
| 🏢 **Brand & Company** | Edit company name, tagline, IRA number, hero badge, about story |
| 📞 **Contact Info** | Edit address, phones, email, WhatsApp, hours, map address |
| 📈 **Statistics** | Edit all 5 homepage stat values and labels |
| 👥 **Team Members** | Add, edit, delete team members shown on About page |
| ⭐ **Testimonials** | Add, edit, hide/show, delete client testimonials |
| 🛡️ **Services** | Override pricing and descriptions for all 7 services |
| ❓ **FAQs** | Add, edit, delete FAQ items shown on Policies page |
| 📋 **Quote Requests** | View all quote submissions, filter by status, update status |
| ✉️ **Messages** | View all contact messages, mark read/replied, reply by email |

### How changes appear on the website
All admin changes save to Supabase instantly. The website reads from Supabase on every page load via `SettingsContext`. Changes are live immediately — no rebuild needed.

### Fallback behaviour
If Supabase is not configured or unavailable, all pages fall back to the default data in `src/data/constants.js`. The website never breaks.

---

## 🗄️ Database Tables

### Core tables (schema.sql)
| Table | Purpose |
|-------|---------|
| `quote_requests` | Quote form submissions |
| `contact_messages` | Contact form messages |

### Admin tables (schema_admin.sql)
| Table | Purpose |
|-------|---------|
| `site_settings` | Key-value store for brand, contact, stats settings |
| `team_members` | Team members (name, role, initials) |
| `testimonials` | Client testimonials with active/inactive toggle |
| `faqs` | FAQ questions and answers |
| `services` | Service price and description overrides |

---

## ✏️ Customisation

### Change content without coding
Log into `/admin` and edit everything from the admin panel.

### Change default fallback data
Edit `src/data/constants.js` — this is used as fallback when Supabase has no data.

### Change colours
Edit the CSS variables at the top of `src/index.css`:
```css
:root {
  --primary:       #1B5E3B;  /* Main green */
  --gold:          #F4B942;  /* Accent gold */
  --primary-dark:  #0D3D25;  /* Dark green */
  ...
}
```

### Change map location
Log into `/admin` → **Contact Info** → update the **Map Address Query** field.

---

## 🔒 Security Notes

- Change `VITE_ADMIN_PASSWORD` to a strong password before going live
- Never commit `.env` to Git (it's in `.gitignore`)
- Supabase RLS policies allow public INSERT (forms) but only authenticated users can SELECT/UPDATE (admin operations)
- For production, consider upgrading admin auth to Supabase Auth (email + password)

---

## 🏗️ Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

**Vercel (recommended):**
```bash
npm i -g vercel
vercel deploy
```

Add your environment variables in your hosting platform's dashboard.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Vite | Build tool |
| Supabase | Database + API |
| CSS (plain) | Styling — no Tailwind dependency |
| Intersection Observer | Scroll animations |

---

## ⚠️ What Requires Hand Coding (not in admin panel)

These items need a developer to implement:

1. **Favicon** — Replace `public/favicon.svg` with your real logo
2. **Privacy Policy page** — Create `/privacy` route and content
3. **Terms of Service page** — Create `/terms` route and content
4. **Cookie Policy page** — Create `/cookies` route and content
5. **Email notifications** — Set up Supabase webhook to email you on new quote/message
6. **Domain setup** — Configure your custom domain on your hosting platform
7. **Supabase Auth upgrade** — Replace password login with proper email auth for production

---

*© 2025 Samcy Insurance. Built with React + Supabase.*
