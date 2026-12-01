# Final Project Proposal: Lost in Translation 2.0

**Aparna Yellamraju · Web Dev F26**
**Option:** Continue with my midterm idea, expanded into a full language-learning site
**Midterm:** [ay3178-prog.github.io/intro-to-web-dev/Midterm](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/)

---

## Where the Midterm Is Now

*Lost in Translation* is a blog about learning languages, based on my own experiences.

| Page | What it has now |
|---|---|
| **Home** | Hero image + looping music, intro with "hello" in 5 languages, scrolling strip of 4 story photos, Why Learn a Language (Respect / Connection / Confidence), Phrases I Live By, Get in Touch button |
| **Blog** | One long page with 4 short stories (Hindi, Spanish, Turkish, Italian). Italian is still marked "still being written" |
| **About** | Photo, bio, languages I speak |
| **Contact** | Name, email, message form |

**What it does not have:** Bootstrap, any JavaScript of my own, a Gallery page (it was in my midterm sitemap but never built), and anything the visitor can *do* besides read.

---

## The Big Change for the Final

The midterm is a site you **read**. The final will be a site you can also **use**: search phrases, hear them spoken out loud, quiz yourself, and plan a trip to practice. Everything gets rebuilt in Bootstrap with my own theme, so it looks the same as my design, not like Bootstrap.

---

## New and Rebuilt Pages (4 pages → 11 pages)

| Page | Status | What is on it |
|---|---|---|
| **Home** | Rebuilt | Bootstrap carousel hero, custom music button, phrase of the day, featured stories as cards, scroll animations |
| **Blog** | Rebuilt | Story cards with **filter buttons by language** |
| **Hindi story** | New page | Full story, photo row, accordion of phrases I learned |
| **Spanish story** | New page | Same layout |
| **Turkish story** | New page | Same layout |
| **Italian story** | New page | Finished story (currently "still being written") |
| **Gallery** | New page | Photo grid filtered by language; click a photo to open it large in a modal |
| **Phrasebook** | New page | Searchable phrase library with a **"hear it"** button for each phrase |
| **Practice** | New page | Flashcard quiz with a score and a best streak that is saved |
| **Trip Planner** | New page | My Week 9 and 10 random trip generator, restyled to match |
| **About + Contact** | Rebuilt | Contact form with Bootstrap validation and a "message sent" pop-up |

---

## Bootstrap Components

- **Navbar + Dropdown:** Languages menu (Hindi / Spanish / Turkish / Italian) that collapses into a menu button on phones
- **Carousel:** home page hero (replaces the single hero image)
- **Cards:** blog stories, featured stories, phrasebook entries
- **Grid:** every layout, laptop and phone
- **Modal:** Gallery photo viewer
- **Accordion:** "phrases I learned" on each story page
- **Forms + validation:** contact form
- **Toast:** small pop-up after the contact form is sent

### Making Bootstrap look custom (no default colors or fonts)
I will override Bootstrap's CSS (Cascading Style Sheets) variables in my own stylesheet, using my midterm design:

| Role | Color |
|---|---|
| Background | warm paper `#F3EADF` |
| Text | dark brown `#3B2A20` |
| Accent | rust `#C0532B` |
| Highlight | mustard `#E2A93B` |

- **Fonts:** typewriter-style monospace for headings, DM Sans for body (Google Fonts), the same as my Figma design
- Restyle buttons, cards, navbar, carousel arrows and dots, form fields, and the modal so nothing shows default Bootstrap blue

---

## Custom JavaScript (my own code, not Bootstrap's)

1. **Phrasebook search:** the list filters as you type (input listener), plus language filter buttons
2. **"Hear it" pronunciation:** reads each phrase aloud in the right accent using the browser's built-in speech feature (Web Speech API, where API means Application Programming Interface)
3. **Practice quiz:** shows a phrase, you pick the right translation, it tracks your score and saves your best streak with `localStorage` so it is still there when you come back
4. **Phrase of the day:** random phrase on the home page with a reveal-translation button
5. **Blog and Gallery filters:** show only one language's stories or photos (jQuery)
6. **Custom music button:** my own play/pause toggle instead of the default audio player
7. **Trip Planner:** state, `render()`, steppers with limits, and name input from my Week 10 homework

## External JavaScript Framework
- **AOS (Animate On Scroll):** sections, cards, and photos fade in as you scroll. Loaded from a CDN (Content Delivery Network)

---

## To-Do List

**Setup**
- [ ] Add Bootstrap, jQuery, and AOS to every page
- [ ] Write my theme stylesheet (colors, fonts, buttons, cards, navbar)
- [ ] Build the shared navbar and footer and copy them onto every page

**Rebuild existing pages in Bootstrap**
- [ ] Home: carousel, featured story cards, phrase of the day, music button
- [ ] Blog: story cards with filter buttons
- [ ] About + Contact: form validation and toast

**New pages**
- [ ] 4 story pages (finish the Italian story)
- [ ] Gallery page with modal photos and filter
- [ ] Phrasebook page with search and "hear it" buttons
- [ ] Practice quiz page with score and saved streak
- [ ] Trip Planner page (move over Week 10 code)

**Finish**
- [ ] Add AOS animations across the site
- [ ] Test every page at laptop and phone sizes
- [ ] Click every button and link on the live GitHub Pages site
- [ ] Fix the empty alt text on the repeated photo strip images
- [ ] Update the README with sources and credits

---

## Sources
- Bootstrap documentation: getbootstrap.com
- AOS library: michalsnik.github.io/aos
- MDN (Mozilla Developer Network): Web Speech API and localStorage
- W3Schools: HTML Audio, loop attribute
- Music: "Foreign" by Moavii, freetouse.com
- Inspiration: A Luxury Travel Blog, Darling Escapes
