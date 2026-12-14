# Personal Portfolio Website

**Developer:** Vishwas J  
**Live Website:** https://vishwaspoojary.lovable.app  
**GitHub Repository:** https://github.com/vishwaspoojary/My-Portfolio  

---

## Project Description

This repository contains the **Personal Portfolio Website** of **Vishwas J**, a third-year Bachelor of Computer Applications (BCA) student focused on software development, web technologies, and cybersecurity fundamentals. Built as a multi-page static web application with modular CSS and vanilla JavaScript, the portfolio presents featured software and web projects, internship experience, academic milestones, verified certifications, collaborator credits, and an integrated contact workflow.

---

## Technologies Used

### Core Stack
- **HTML5** — Semantic section structure, `<picture>` responsive portrait delivery, `<dialog>` modal and `<search>` elements, native Popover API (`popover="auto"`), Invoker Commands (`commandfor` / `command`), inline SVG graphics, and `favicon.svg`.
- **CSS3** — Modular architecture (`style.css`, `animations.css`, `responsive.css`, `effects.css`) using custom design tokens, CSS Grid and Flexbox layouts, glassmorphism cards (`backdrop-filter`), keyframe and scroll-reveal animations, `@media (prefers-reduced-motion)` handling, `@media (forced-colors: active)` support, and responsive media queries.
- **JavaScript (ES6+)** — Modular interactivity (`js/script.js`, `js/effects.js`) leveraging `IntersectionObserver`, `ResizeObserver`, `requestAnimationFrame`, and HTML5 `<canvas>` rendering without build tools or frameworks.

### External Assets, Polyfills & Services (Loaded via CDN / HTTPS)
- **Google Fonts** (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Font Awesome 6.5.1** (Icon library via cdnjs)
- **Conditional Browser Polyfills** (`@oddbird/popover-polyfill` via unpkg and `invokers-polyfill` via esm.run when native browser support is unavailable)
- **Formspree** (`https://formspree.io/f/xvkpzyyr` contact form backend endpoint)

---

## Features

- **Adaptive Header & Scroll-Spy Navigation:** Sticky header linking to `Home`, `About`, `Skills`, `Projects`, `Experience`, `Education`, `Certifications`, and `Contact`. Automatically measures navigation width with `ResizeObserver` and collapses into a native Popover drawer on smaller viewports while highlighting the active section during scroll.
- **Quick Jump Search Modal:** Searchable `<dialog>` modal accessible from the navigation bar to filter and jump directly to sections, technologies, featured projects, experience, and credentials.
- **Hero & Studio Portrait Presentation:** Two-column responsive hero section displaying role summary, social links (GitHub, LinkedIn, Email, Location), and optimized portrait assets (`.webp` and `.png`).
- **About & Interactive Skills Marquee:** Academic and focus highlights (`BCA 2024–2027`, `Software Development`, `Cybersecurity`) paired with a continuous horizontal marquee for core skills (`Python`, `SQL`, `HTML`, `CSS`) supporting hover pause, drag-to-scroll, trackpad/wheel scroll, and touch swipe.
- **Featured Projects Carousel & Collaborator Pages:** Continuous interactive carousel showcasing four projects — **AdaptIQ**, **CyberOptimus**, **Tech Manthan**, and **Quiz Master** — with live demo links, GitHub links, and dedicated collaborator pages (`collaborators.html` and `tech-manthan-collaborators.html`).
- **Experience & Verified Certifications:** Internship details (**Web Developer Intern** at **InAmigos Foundation (IAF)**) and a certification grid (**AI Fundamentals** — IBM SkillsBuild, **Introduction to Cloud Computing** — Infosys Springboard, **Python for Data Science** — SWAYAM NPTEL, **Lifelong Professional Skills** — IBM SkillsBuild) opening local certificate images.
- **Educational Journey Roadmap:** Alternating SVG-connected vertical journey map on desktop that adapts cleanly to a continuous left-track vertical route on tablet and mobile screens across **BCA**, **PUC** (`Score: 90.3%`), and **SSLC** (`Score: 78.88%`).
- **Contact Form & Toast Notifications:** Contact cards paired with a validated Formspree form and toast confirmation feedback, plus a minimal footer and back-to-top button.
- **Interactive Visual Effects & Accessibility:** Animated `<canvas>` particle network background, pointer 3D card tilt with specular glare, magnetic button hover physics on fine-pointer devices, subtle keyboard/logo HUD easter egg (`~` key or logo double-click), keyboard skip link, and reduced-motion safeguards.

---

## Project Structure

```text
My_Portfolio/
├── index.html                                 # Main portfolio page
├── collaborators.html                         # Collaborator showcase for AdaptIQ
├── tech-manthan-collaborators.html            # Collaborator showcase for Tech Manthan
├── favicon.svg                                # Site vector favicon
├── README.md                                  # Project documentation
├── IBM_AI_Fundamentals_Certificate_HQ.png     # IBM SkillsBuild AI certificate
├── Infosys.png                                # Infosys Springboard Cloud Computing certificate
├── LifeLong Professional.png                  # IBM SkillsBuild Lifelong Skills certificate
├── python_for_data_science_certificate.png    # SWAYAM NPTEL Python certificate
├── css/
│   ├── style.css                              # Design tokens, base layout, sections & roadmap styles
│   ├── animations.css                         # Scroll-reveal transitions & keyframe animations
│   ├── responsive.css                         # Tablet & mobile breakpoints and mobile roadmap track
│   ├── effects.css                            # Canvas layer, tilt glare, magnetic & HUD styles
│   └── themes.css                             # Multi-theme token system & Theme Studio styles
├── js/
│   ├── theme.js                               # Theme Studio state, persistence & transitions
│   ├── script.js                              # Responsive nav, scroll-spy, carousels, search & form toast
│   └── effects.js                             # Particle network canvas, 3D tilt, magnetic physics & HUD
└── images/
    ├── vishwas-hero-portrait.webp             # Optimized transparent WebP hero portrait
    ├── vishwas-hero-portrait.png              # Fallback transparent PNG hero portrait
    ├── vishwas-hero-studio.png                # Open Graph preview image
    ├── vishwas_profile.png                    # Profile avatar used in collaborator cards
    ├── ranjith.png                            # Collaborator avatar
    ├── rynal.png                              # Collaborator avatar
    └── amith.png                              # Collaborator avatar
```

---

## Installation and Setup

This website is built with static HTML, CSS, and JavaScript and has **no build step or `node_modules` dependencies**.

1. **Extract or Clone the Project**
   - Extract `Vishwas_Portfolio_Project.zip` (or clone `https://github.com/vishwaspoojary/My-Portfolio`) into a local folder.
2. **Run with a Local Development Server (Recommended)**
   - **Using Python:**
     ```bash
     cd My_Portfolio
     python3 -m http.server 8080
     ```
     Then open `http://localhost:8080` in your browser.
   - **Using VS Code:** Open the folder and click **Go Live** with the *Live Server* extension.
3. **Direct Browser Preview (Alternative)**
   - Open `index.html` directly in any modern web browser. *(An active internet connection is recommended so Google Fonts, Font Awesome icons, conditional browser polyfills, and the Formspree contact endpoint load properly.)*
