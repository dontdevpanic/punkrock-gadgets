# PunkRock Gadgets

**DIY Gear for Loud People** – A handmade electronics shop landing page with punk rock attitude.

[![Live Demo](https://img.shields.io/badge/demo-live-purple)](https://dontdevpanic.github.io/punkrock-gadgets/) &nbsp; 
[![More Projects](https://img.shields.io/badge/more-projects-steelblue)](https://github.com/dontdevpanic)
  

![PunkRock Gadgets](assets/images/punkrock-gadgets-preview.jpg)


---

## Origin Story

This project started with a simple curiosity: *"What happens if I just ask an AI to build a punk rock website?"*

I stumbled across [lovable.dev](https://lovable.dev) and wanted to test it out. My prompt was *embarrassingly* short and vague:

> *"Create a Punkrock Website 'PUNK GADGETS', dark theme with colorful accent colors"*

I was thinking about studs, skulls, band merch – you know, the classic punk aesthetic. But lovable surprised me with something different: **A neon-soaked, 80s-inspired electronics shop** selling guitar pedals, synth kits, and noise machines.

It wasn't what I expected, but it was *awesome*. The vibe was less studded leather, more colorful chaos – which, let's be honest, is exactly what punk was about in the 80s when PUNK was still written in capital letters (well... PUNK will never die) and colors ruled the underground scene.

### Why Rebuild It?

lovable generated the site in **React + SASS** – two languages I don't speak. I loved the design so much that I wanted to actually *understand* it, own it, and build on it.

So I rebuilt the entire thing from scratch in **pure Vanilla HTML & CSS**. No frameworks. No preprocessors. Just raw, hand-coded markup and stylesheets – exactly how punk rock would do web development if it was a programming philosophy.

The result? A fully functional, responsive landing page that I actually understand line by line.

---

## Features

### Core Functionality
- **Responsive Design** – Works seamlessly on desktop, tablet, and mobile
- **Mobile Navigation** – Smooth burger menu with dropdown animation
- **ScrollSpy** – Active link highlighting based on scroll position
- **Smooth Scroll** – Animated navigation between sections
- **To-Top Button** – Fade-in button with smooth scroll to top
- **Interactive Feedback** – "Add to Cart" animations and form validation

### Design Features
- **Dark Theme** with neon accent colors (pink, green, yellow, cyan, orange)
- **Custom Typography** – Bebas Neue headings + monospace code font
- **Gradient Borders** – Animated section dividers
- **Hover Effects** – Glowing cards and icon animations
- **Product Badges** – Visual indicators (New, Limited, Sale)

---

## Tech Stack

### Pure Vanilla Stack
- **HTML5** – Semantic markup
- **CSS3** – Modern features (Grid, Flexbox, Custom Properties)
- **Vanilla JavaScript** – No frameworks, no dependencies

### Architecture
**Component-based approach** for better maintainability:

```
assets/css/
├── variables.css    → Design tokens
├── base.css         → Reset, typography, globals
├── sections.css     → Shared section styles
├── navigation.css   → Nav + mobile menu
├── components.css   → Reusable UI (buttons, cards)
├── hero.css         → Hero section (layout + styles + responsive)
├── products.css     → Products section
├── diy.css          → DIY section
├── manifesto.css    → Manifesto section
├── contact.css      → Contact section
├── footer.css       → Footer section
└── utilities.css    → Helper classes
```
**Why this structure?**
- Each section is self-contained (layout, styles, and media queries in one file)
- Zero scrolling between files when making changes
- Easy to find and modify specific features
- Scalable and maintainable


### Why Vanilla?

1. **Learning** – I wanted to understand every line of code
2. **Performance** – Zero framework overhead
3. **Maintainability** – No build tools, no dependencies to update
4. **Architecture** – Feature-based CSS for better organization
5. **Philosophy** – DIY or die, just like the site's manifesto says

---

## Design System

### Color Palette
```css
--accent-primary:    #ff0080  /* Hot Pink */
--accent-secondary:  #00ff00  /* Neon Green */
--accent-tertiary:   #ffff00  /* Electric Yellow */
--accent-quaternary: #ff8800  /* Bright Orange */
--accent-quinary:    #00ffff  /* Cyan */
```

### Typography
- **Headings:** Bebas Neue (uppercase, wide letter-spacing)
- **Body:** System font stack
- **Code/Labels:** Monospace

### Spacing
- Mobile-first approach
- Fluid typography using `clamp()`
- Consistent padding/margin scale

### Approach
- Mobile-first responsive design
- Fluid typography with `clamp()`
- Semantic HTML5 elements
- WCAG accessibility considerations

---

## Philosophy

> **"DIY is not about Perfection. It's about Ownership."**  

This project embodies that philosophy. I didn't use a framework because someone told me it was "best practice." I built it by hand because I wanted to understand every piece, own every decision, and learn by doing.

**Noize is Music. Chaos is Order. Loud is Beautiful.**

---

## More Projects

Check out my other tools:
- **[HTML Entity Encoder & Decoder](https://github.com/dontdevpanic/html-code-escaper)** – Encode/decode HTML entities with live preview and bilingual support

**See all projects:** [github.com/dontdevpanic](https://github.com/dontdevpanic)

---

## License

This project is open source and available under the MIT License.  
**No Rights Reserved. Steal this Idea.** 🤘

---

## Credits

- **lovable.dev** – For the initial inspiration and design concept
- **The Punk Rockers** – For the fact that DIY means doing it *your* way
- **80s Neon Aesthetic** – For proving that punk can be colorful

---

**Made with ♥ and Noize**  
© 2026 Bianca | [DontDevPanic](https://github.com/dontdevpanic)
