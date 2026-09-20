# KAMPAS DIGITAL — Website

A static company website for **KAMPAS DIGITAL**, a full-service IT, digital
marketing, creative design and production company based in Putalisadak,
Kathmandu, Nepal.

---

## 1. Project Overview

- **Pages:** Home, Services, Courses, Contact, custom 404
- **Brand:** Colors and visual direction derived from the official KAMPAS
  DIGITAL logo (deep indigo, crimson red, white)
- **Contact:** Every major service has a contextual "WhatsApp Us" link, plus
  a floating WhatsApp button site-wide
- **Data:** Services, courses and portfolio content live in single data
  files under `src/data/` so they're easy to update without touching markup

## 2. Tech Stack

- [Astro](https://astro.build) (static output) — no React/Next.js
- HTML5 + CSS3 (CSS variables, `clamp()`, Grid/Flexbox)
- Vanilla JavaScript (navbar, mobile menu, portfolio carousel, contact form)
- Optional [Supabase](https://supabase.com) REST integration for the
  contact form (see section 7)
- Deploys as a static site to **Vercel**, Netlify, GitHub Pages, or any
  static host

## 3. Project Structure

```
kampas-digital/
├── public/
│   ├── config.js              # Runtime config (Supabase keys — optional)
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
│       ├── logo/               # Official logo (do not modify/replace with a new design)
│       ├── portfolio/          # Portfolio images (currently placeholders)
│       ├── services/           # Optional: service-specific imagery
│       └── courses/            # Optional: course-specific imagery
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── WhatsAppButton.astro
│   │   ├── Portfolio.astro
│   │   ├── ServiceCard.astro
│   │   ├── ServiceCategoryDetail.astro
│   │   ├── CourseCard.astro
│   │   ├── CTA.astro
│   │   ├── TeamCard.astro
│   │   ├── TeamSection.astro
│   │   └── Icon.astro
│   ├── data/
│   │   ├── site.js             # Company name, phone, WhatsApp, address
│   │   ├── services.js         # All service categories & items
│   │   ├── courses.js          # All course listings
│   │   ├── portfolio.js        # "Our Work" portfolio image list
│   │   ├── trainingGlimpses.js # Courses page "Training Glimpses" gallery
│   │   └── team.js             # Founder, Branch Managers, Tech Team
│   ├── layouts/
│   │   └── MainLayout.astro    # Shared <head>, SEO, navbar/footer wiring
│   ├── pages/
│   │   ├── index.astro
│   │   ├── services.astro
│   │   ├── courses.astro
│   │   ├── contact.astro
│   │   └── 404.astro
│   ├── scripts/
│   │   └── main.js             # Site-wide JS (navbar, mobile menu, reveal)
│   └── styles/
│       └── global.css          # Design tokens + shared styles
├── astro.config.mjs
├── package.json
└── README.md
```

## 4. Installation & Development

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:4321
```

## 5. Production Build

```bash
npm run build       # outputs static site to /dist
npm run preview      # preview the production build locally
```

## 6. Deployment (Vercel)

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, "Add New Project" → import the repository.
3. Framework preset: **Astro** (auto-detected). Build command
   `npm run build`, output directory `dist` (Vercel's Astro preset sets
   this automatically).
4. Deploy. No environment variables are required unless you connect
   Supabase (see below).

The same `dist/` output also works on Netlify, GitHub Pages, or any static
file host.

## 7. Connecting the Contact Form to Supabase (optional)

The contact form works out of the box via WhatsApp — no backend required.
To also store submissions in Supabase:

1. Create a Supabase project.
2. Create a table `contact_submissions`:
   - `id` — uuid, default `gen_random_uuid()`, primary key
   - `created_at` — timestamptz, default `now()`
   - `full_name`, `email`, `phone`, `service`, `message` — text
3. Enable Row Level Security and add an **INSERT-only** policy for the
   `anon` role (do not allow `SELECT`/`UPDATE`/`DELETE` for `anon`).
4. Open `public/config.js` and fill in:
   ```js
   window.KAMPAS_CONFIG = {
     supabaseUrl: 'https://xxxxxxxx.supabase.co',
     supabaseAnonKey: 'your-anon-public-key',
   };
   ```
5. Redeploy (or, since `config.js` is a static file, you can also edit it
   directly on your host without a rebuild).

If left blank, the form simply prompts the visitor to use the WhatsApp
button — it will never silently fail or pretend to send an email.

## 8. How to Replace the Logo

The uploaded KAMPAS DIGITAL logo is used as-is and should not be
redesigned, cropped, or distorted. To swap in an updated logo file:

1. Replace `public/images/logo/kampas-logo.jpeg` with the new file
   (keep the same filename, or update the path in `Navbar.astro` and
   `Footer.astro` if you rename it).
2. Keep the same aspect ratio to avoid distortion — the CSS scales by
   height, not fixed width.

## 9. How to Replace Portfolio Images

Portfolio images are currently branded placeholders (clearly marked as
such) since no real project photography was supplied. To add real work:

1. Add your images to `public/images/portfolio/` (JPEG/WebP recommended,
   roughly a 10:7 aspect ratio works best with the existing layout).
2. Update `src/data/portfolio.js` — each entry is:
   ```js
   { src: '/images/portfolio/your-image.jpg', alt: 'Descriptive alt text', label: 'Short Label' }
   ```
3. The same array powers the carousel on every page automatically — no
   other file needs to change.

## 10. How to Change the Phone Number / WhatsApp Number

Edit `src/data/site.js`:

```js
export const site = {
  ...
  phone: '+977 9748417925',
  phoneHref: 'tel:+9779748417925',
  whatsappNumber: '9779748417925', // country code + number, no + or spaces
  ...
};
```

This single file controls every phone link, WhatsApp link, and the
floating WhatsApp button across the whole site.

## 11. How to Change the Office Address

Edit the `address` field in `src/data/site.js`. It automatically updates
the footer and the Contact page.

## 12. How to Add or Edit Services

Edit `src/data/services.js`. Each category object looks like:

```js
{
  id: 'web',
  number: '01',
  title: 'Web & Software',
  shortDesc: 'One-line summary shown in cards.',
  icon: 'web', // see src/components/Icon.astro for available icon names
  items: [
    { name: 'Service Name', desc: 'One-line description.' },
    // ...
  ],
  note: 'Optional disclaimer or context shown under the category intro.',
}
```

Adding a new item to `items` automatically adds a row (with its own
contextual WhatsApp button) on the Services page. Adding a new category
object automatically adds a new section to both the Services page and the
homepage "What We Do" grid.

## 13. How to Add or Edit Courses

Edit `src/data/courses.js`:

```js
{
  id: 'course-id',
  title: 'Course Title',
  desc: 'One or two sentence description.',
  learn: ['Learning point one', 'Learning point two'],
}
```

This updates the Courses page grid and the homepage courses overview list
automatically. Duration, fees, certification, and similar details are
intentionally left out until they're confirmed — add them here once
available.

## 14. How to Add Real Team Photos & Names

The homepage "Our Team" section (Founder, 2 Branch Managers, 4 Tech Team
members) currently uses placeholder circular avatars and placeholder
names/roles, since no real names or photos were supplied.

Edit `src/data/team.js`:

```js
export const founder = {
  name: 'Real Name',
  role: 'Chief Executive Officer & Founder',
  photo: '/images/team/founder.jpg', // add the file to public/images/team/
};
```

Do the same for each entry in `branchManagers` and `techTeam`. As soon as a
`photo` path is set, that member's card automatically swaps the placeholder
icon for the real photo — no other file needs to change.

## 15. How to Add Real Training Glimpse Photos

The Courses page "Training Glimpses" gallery (before the site-wide
Portfolio/footer) also currently uses placeholder images. Edit
`src/data/trainingGlimpses.js` the same way you'd edit
`src/data/portfolio.js` (see section 9) — add real images to
`public/images/training/` and update the array with their paths, alt text
and labels.

## 16. Notes on Content

- No client names, testimonials, reviews, awards, team bios, or usage
  statistics have been invented anywhere on the site, per the original
  brief. Add these sections yourself once real information is available.
- Portfolio images are placeholders and should be replaced with actual
  project photography as soon as possible (see section 9).
- Security-related copy avoids absolute claims such as "100% secure" or
  "unhackable."

## 17. Accessibility & Performance Notes

- Semantic HTML, heading hierarchy, alt text, and visible focus states are
  implemented throughout.
- All animations respect `prefers-reduced-motion`.
- The portfolio carousel supports touch/swipe (via native scroll-snap),
  keyboard arrow keys, click controls, and pauses on hover/focus and when
  off-screen.
- Images are lazy-loaded except for the first two portfolio slides.
