# Business Web Templates

Two production-grade, **100% zero-dependency** multi-page website templates built with pure **HTML5, CSS3, and vanilla JavaScript** — complete with bespoke local editorial photography, dark/light mode, interactive filters, modals, and zero external CDNs or frameworks.

**Live Demo:** https://tefamsl.github.io/business-web-templates/

| Template | Pages | Highlights | Live Demo |
|---|---|---|---|
| [`corporate-site`](./corporate-site) | `index`, `about`, `services`, `contact` | Bilingual **Arabic / English** with automatic RTL mirroring, Dark/Light mode, animated KPI counters, interactive portfolio filter, case study & consultation modals, FAQ accordion, WhatsApp CTA, and engagement tiers. | [Open Corporate Demo](https://tefamsl.github.io/business-web-templates/corporate-site/) |
| [`clinic-site`](./clinic-site) | `index`, `departments`, `doctors`, `appointment` | Modern private healthcare center with live doctor search & specialty filters, dedicated **Appointment Booking Portal** (time-slot picker + live visit confirmation pass), quick-book modal, insurance partners, FAQ, and Dark/Light mode. | [Open Clinic Demo](https://tefamsl.github.io/business-web-templates/clinic-site/) |

## Key Highlights

- **100% Zero External Dependencies:** No CSS frameworks, no npm build step, no external CDNs, no Google Fonts requests — all 11 bespoke editorial photographs live locally inside `assets/images/`.
- **Multi-Page Architecture:** Each template ships with 4 cohesive pages sharing a modular design system (`css/style.css`) and vanilla JS engine (`js/app.js`).
- **Dark & Light Mode:** Both templates include a persisted dark/light theme switcher (`localStorage` + `prefers-color-scheme`).
- **Full Bilingual RTL/LTR (`corporate-site`):** Switch seamlessly between English and Arabic on every page with CSS logical properties (`inset-inline`, `margin-inline`, etc.) and persisted preference.
- **Interactive UX:** Scroll-reveal animations, animated KPI counters, portfolio category filters, case-study lightbox modal, live doctor directory search, interactive appointment time-slot picker, FAQ accordions, and floating WhatsApp + Back-to-Top actions.

## Project Structure

```text
business-web-templates/
├── index.html                        # Showcase gallery (GitHub Pages landing)
├── corporate-site/
│   ├── index.html                    # Home (Hero, Partners, Services, Process, Portfolio, FAQ)
│   ├── about.html                    # Story, Mission/Vision/Values, Milestones Timeline
│   ├── services.html                 # Capabilities & Engagement Models
│   ├── contact.html                  # Regional Offices, Stylized Map & Inquiry Form
│   ├── css/style.css                 # Design system + Dark Mode + RTL
│   ├── js/app.js                     # Bilingual, Theme, Filters, Modals, Counters, FAQ
│   └── assets/images/                # 5 local corporate editorial photographs
├── clinic-site/
│   ├── index.html                    # Home (Hero, Hours, Insurance, Departments, Doctors, FAQ)
│   ├── departments.html              # Medical Centers of Excellence
│   ├── doctors.html                  # Searchable & Filterable Medical Directory
│   ├── appointment.html              # Interactive Booking Portal + Live Visit Pass
│   ├── css/style.css                 # Clinical design system + Dark Mode
│   ├── js/app.js                     # Theme, Directory Filter/Search, Slot Picker, Modal
│   └── assets/images/                # 6 local clinic & doctor portraits
├── LICENSE
└── README.md
```

## Getting Started

```bash
git clone https://github.com/TefaMSL/business-web-templates.git
cd business-web-templates
```

Open `index.html`, `corporate-site/index.html`, or `clinic-site/index.html` directly in any modern browser — no server or build step required.

## License

[MIT](./LICENSE) — Free for personal and commercial projects.
