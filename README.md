# BuildWithAshok portfolio

A recruiter-focused portfolio for Yeduru Venkata Ashok Kumar Reddy, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and React Router.

## Development

```sh
npm install
npm run dev
npm run build
npm run lint
```

## Content and routes

Portfolio details are maintained in `src/data/content.ts`. Routes cover the homepage, about, skills, experience, projects, resume, and contact. Project cards use local screenshots under `public/projects/` where verified assets are available. The PGManagementHub repository is linked, while its feature and technology details remain unpublished until its source can be inspected.

The contact form validates input in the browser and opens the visitor's email application. It does not send mail from the website.

## Resume

`resume-source.html` is the editable resume source. `public/Ashok_Kumar_Reddy_Resume.pdf` is the generated one-page PDF used by the site download and preview links.

## SEO and deployment

The production domain is `https://buildwithashok.vercel.app`. Canonicals are route-specific, and `public/robots.txt`, `public/sitemap.xml`, Open Graph, Twitter metadata, and Person structured data are configured. The site is a client-rendered Vite SPA with Vercel rewrites configured for route fallback.

The visual style retains the dark and light themes and developer-focused accents. The decorative hero backdrop is CSS-based and does not require WebGL.
