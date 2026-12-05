# Internship Web Project

**Year:** 2023 · **Role:** Web Developer Intern, Chaya Technologies · **Stack:** HTML5, CSS3, JavaScript

During my internship I developed a company webpage. This repository is a portfolio version of that work: same structure and techniques, with a placeholder brand ("Nova IT Solutions") and sample content so no client material is published.

## Features

- Responsive layout with CSS Grid and a mobile menu (no frameworks)
- Sticky, blurred navigation bar and smooth scrolling between sections
- Sections reveal on scroll using `IntersectionObserver`
- Animated statistic counters with an ease-out curve
- Contact form with client-side validation and accessible status messages
- Respects `prefers-reduced-motion` for users who turn animations off

## Page structure

| Section | Purpose |
|---|---|
| Hero | Value proposition and calls to action |
| Services | Four service cards with hover effects |
| Process | Numbered steps generated with CSS counters |
| Results | Animated counters |
| Contact | Validated enquiry form |

## Run

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## What I learned on the internship

- Turning a design brief into a responsive, accessible page
- Writing clean CSS with custom properties instead of repeating values
- Testing on phones and different browsers before handing over
- Working with feedback from a team and iterating quickly
