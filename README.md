# Business Web Templates

Two free website templates for businesses. They're responsive and built with plain **HTML5 + CSS3**. No frameworks, no build step, no external fonts or CDNs.

**Live demo:** https://tefamsl.github.io/business-web-templates/

| Template | Description | Demo |
|---|---|---|
| [`corporate-site`](./corporate-site) | Corporate company website in **Arabic and English**, with a hero, about, services, portfolio and contact sections. | [View](https://tefamsl.github.io/business-web-templates/corporate-site/) |
| [`clinic-site`](./clinic-site) | Healthcare clinic landing page with appointment info, a booking form, departments, doctors and contact sections. | [View](https://tefamsl.github.io/business-web-templates/clinic-site/) |

## Features

- **Zero dependencies.** Each template is one `index.html` plus one `style.css`.
- **Responsive and mobile-first.** Fluid type with `clamp()`, CSS Grid and Flexbox.
- **CSS-only mobile menu.** It uses the checkbox technique, so no JavaScript is needed.
- **Accessible.** Semantic landmarks, a skip link, visible focus styles, labelled form fields and `prefers-reduced-motion` support.
- **No images needed.** Graphics are made with CSS gradients and inline SVG icons, so pages load fast and are easy to rebrand.
- **Easy theming.** Colors, radius, shadows and fonts are CSS custom properties in `:root`.

### Corporate site: bilingual (EN / AR)
- One page holds both languages, using `<span lang="en">` and `<span lang="ar">` pairs.
- CSS shows the right language based on `<html lang>`. The layout mirrors for RTL automatically through CSS logical properties (`margin-inline`, `inset-inline-start`, …).
- A small inline script (about 20 lines, optional) toggles `lang`/`dir` and saves the choice in `localStorage`. Without JavaScript the page shows in English.

### Clinic site
- **No JavaScript at all.** It's pure HTML and CSS.
- Opening hours, emergency contact, a 3-step booking guide and an appointment request form.

## Project structure

```
business-web-templates/
├── index.html            # Demo gallery (GitHub Pages landing page)
├── corporate-site/
│   ├── index.html
│   └── css/style.css
├── clinic-site/
│   ├── index.html
│   └── css/style.css
├── LICENSE
└── README.md
```

## Getting started

```bash
git clone https://github.com/TefaMSL/business-web-templates.git
cd business-web-templates
```

Open `corporate-site/index.html` or `clinic-site/index.html` in your browser. You don't need a server or a build step.

## Customization

1. **Branding.** Edit the CSS variables at the top of each `style.css`:
   ```css
   :root {
     --primary: #0b3d6e;
     --accent:  #f5a524;
   }
   ```
2. **Content.** Change the text in `index.html`. In the corporate template, edit both the `lang="en"` and `lang="ar"` spans.
3. **Forms.** The forms use `action="#"` as a placeholder. Point them to your own endpoint, such as [Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/forms/setup/) or your own backend.
4. **Images.** Replace the CSS gradient placeholders (portfolio cards, doctor avatars) with real `<img>` tags.

## Browser support

Works in all current versions of Chrome, Edge, Firefox and Safari.

## License

[MIT](./LICENSE). Free for personal and commercial use.
