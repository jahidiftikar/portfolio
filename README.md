# Jahid Iftikar — Portfolio

![HTML5](https://img.shields.io/badge/HTML5-212529?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-212529?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-212529?style=flat-square&logo=javascript&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-087B68?style=flat-square&logo=github&logoColor=white)

> Responsive, static portfolio website for Jahid Iftikar showcasing technical writing, instructional design, case studies, and interactive documentation workflows.

---

## Highlights

| Area | Details |
| :--- | :--- |
| **Case Studies & Workflows** | Interactive tabbed views covering field-ready installation guides, video-based eLearning tutorials, and AI-powered release notes automation. |
| **Inline Resume Viewer** | Borderless, in-browser PDF rendering paired with a one-click download option. |
| **Light & Dark Themes** | Seamless theme switching with consistent color tokens across desktop and mobile views. |
| **Responsive & Lightweight** | Zero-dependency static architecture with WebP/SVG assets, smooth micro-interactions, and mobile-first navigation. |
| **Direct Contact** | Built-in email composer alongside direct LinkedIn and phone links. |

---

## Tech Stack

- **Core:** HTML5, CSS3, Vanilla JavaScript *(modular structure, no build step required)*
- **Assets:** Optimized WebP images, crisp inline SVGs, and full cross-platform favicon suite
- **Deployment:** Static hosting via GitHub Pages

---

## Project Structure

```text
portfolio/
├── index.html                        # Main semantic markup & section views
├── css/
│   └── style.css                     # Design tokens, light/dark themes & responsive rules
├── js/
│   └── main.js                       # Navigation, interactive tabs & inline PDF renderer
└── assets/
    ├── Jahid_Iftikar_Resume.pdf      # Inline-rendered & downloadable resume
    ├── favicons/                     # Web manifest & cross-device icon suite
    └── images/                       # Optimized WebP & PNG visual assets
```

---

## Local Preview

Since the inline resume viewer fetches the PDF dynamically, open the project using a local server rather than opening `index.html` directly:

```bash
npx serve .
```
