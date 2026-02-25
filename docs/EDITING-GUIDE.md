# Editing Guide

Practical checklist for safe content and UI updates.

## Before Editing

- Confirm whether change is homepage (`index.html`) or blog/review pages
- Reuse existing color tokens (`primary-*`, `accent-*`) and utility classes
- Keep medical claims factual and patient-friendly

## Homepage Changes

### Content

- Update section copy directly in `index.html`
- Keep headings short and clear
- Maintain Hindi copy quality when editing bilingual sections

### Styles

- Edit `assets/css/index.css`
- Avoid inline style blocks in `index.html`
- Test mobile spacing for sections you changed

### Behavior

- Edit `assets/js/index.js`
- Keep `openModal`, `closeModal`, and `submitAppointment` globally available because HTML uses inline handlers

## Blog Changes

- Follow `blog/README.md`
- Use realistic, consistent thumbnail style
- Keep canonical, OG/Twitter, and JSON-LD updated per post

## Quality Checklist

- [ ] No broken links (`tel:`, blog URLs, map links)
- [ ] All changed images load correctly
- [ ] FAQ accordion and modal still work
- [ ] Hero and CTA remain prominent on mobile
- [ ] No new diagnostics in `index.html`, `assets/css/index.css`, `assets/js/index.js`
