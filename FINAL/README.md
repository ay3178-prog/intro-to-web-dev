# Lost in Translation (Final)

[Live site](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/)

[Documentation: my final presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=95-2)

[Midterm version, for comparison](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/)

## Concept
A blog about learning languages, told through my own stories in Hindi, Spanish, Turkish and Italian. For the midterm it was a site you **read**. For the final I turned it into a site you can also **use**: look up phrases, hear them out loud, quiz yourself, and plan a trip to practice.

## What's new since the midterm
| | Midterm | Final |
|---|---|---|
| Pages | 4 | 7 |
| JavaScript | none | 6 files of my own |
| Data | typed into the HTML | 28 phrases in `data/phrases.json`, loaded with `fetch` |
| Animation | CSS keyframes | GSAP timeline, ScrollTo, ScrollTrigger |
| Libraries | none | GSAP, Bootstrap (restyled) |

### New pages
- **Phrasebook** (`phrasebook.html`): all 28 phrases as cards. Search as you type, filter by language, click a card to open a popup with a **Hear it** button that says the phrase out loud in the right accent.
- **Practice quiz** (`practice.html`): rounds of 10 (or 7 for one language). 4 choices per question, score, streak, a progress bar, and your best streak is saved so it's still there tomorrow.
- **Trip planner** (`trip.html`): my Week 9 to 12 homework, moved into the site and restyled. Random trip, steppers with limits, cost breakdown, saved with local storage.

### Upgrades to the old pages
- **Home:** the hero text now comes in one piece at a time with a **GSAP timeline**. The grey default audio player is now my own play/pause button. New **phrase of the day** card (same phrase all day, a new one tomorrow).
- **Blog:** the jump links **glide** to each story with GSAP ScrollTo instead of jumping. The four stories **fade in** as you scroll (ScrollTrigger). The language you're reading lights up in the rust band (scrollspy).
- **Nav:** a second dropdown, **Learn**, for the three new pages.

## Course topics used
- **Week 9:** arrays, loops, `%` for striped rows, template literals (quiz, trip planner)
- **Week 10:** state at the top + one `render()` function, event listeners, guards with disabled buttons (quiz, phrasebook, trip)
- **Week 11:** `classList` to show, hide and highlight (filter buttons, reveal button, quiz screens)
- **Week 12:** arrays of objects, `JSON.stringify` / `JSON.parse` with local storage (quiz stats, saved trip)
- **Week 13:** `fetch` with `async` / `await`, checking `response.ok`, and a loading / error message (phrasebook, quiz, phrase of the day)
- **Week 14:** GSAP timeline, ScrollTo, ScrollTrigger, scrollspy, `prefers-reduced-motion`

## Bootstrap (restyled)
Bootstrap only loads on the Phrasebook and Practice pages, for three components: the **modal** popup, the **form-select** dropdown, and the **progress bar**. I override Bootstrap's own variables in `css/final.css` (`--bs-primary`, `--bs-body-font-family`, etc.) and restyle each piece, so it uses my rust, mustard and paper colors and my fonts. No default Bootstrap blue anywhere.

## Things I decided NOT to animate (restraint)
- Only **one** timeline (the home hero) and reveals on **one** section (the blog stories).
- No scroll animations on the home page, because the photo carousel is already moving.
- Headings, quotes and the rust banners don't animate, so reading a story never feels slow.
- If someone's computer is set to reduce motion, GSAP skips every animation and the scroll jumps instantly. I check this in my JavaScript **and** in my CSS.

## Issues I ran into
1. **The blog jump links stopped 40px too high.** The story hadn't faded in yet, so it was still shifted down by my reveal animation when GSAP measured it. Fix: add up `offsetTop`, which ignores animations, to find where the story really is.
2. **Two quiz buttons said the same thing.** All four languages have "hello" and "thank you", so a question could show "hello" twice. Fix: keep a list of meanings already used and skip repeats.
3. **"Hear it" sounded English on some computers.** Not every computer has a Hindi or Turkish voice installed. I can't fix that, so the site checks for the voice and tells you if it's missing.
4. **CSS smooth scroll fought with GSAP**, and the page stuttered. I turned the CSS `scroll-behavior: smooth` off in `final.css`.
5. **Bootstrap changed some of my midterm styles** (spacing, line height). I loaded Bootstrap first and put my styles back after it.
6. **The JSON won't load if you double-click the HTML file**, because `fetch` needs a server. It works on GitHub Pages and with VS Code Live Server, and the page shows a friendly message instead of breaking.

## What I learned
- The data isn't there when the page loads, it **arrives**. So every page that uses the JSON has a loading state and an error state.
- Keeping **one source of truth** (state) and **one `render()`** made the quiz and phrasebook way easier to fix.
- One considered animation reads as design. Six reads as a demo.

## Next steps
- Record my own voice saying each phrase instead of using the computer voice.
- Let people add their own phrases and save them.
- Finish the Italian story once I can actually hold a conversation.
- A Gallery page with my own travel photos.

## File structure
```
FINAL/
├── index.html        home: hero timeline, music button, phrase of the day
├── blog.html         4 stories: ScrollTo, ScrollTrigger reveals, scrollspy
├── phrasebook.html   NEW: search, filter, popup, hear it
├── practice.html     NEW: quiz with saved best streak
├── trip.html         NEW: trip planner (week 9-12 homework)
├── about.html        about me
├── contact.html      contact form (formsubmit.co)
├── css/
│   ├── var.css       my colors + fonts (from the midterm)
│   ├── xstyle.css    my midterm styles, unchanged
│   └── final.css     everything new + Bootstrap overrides
├── js/
│   ├── speak.js      "hear it" helper (shared by 3 pages)
│   ├── home.js       hero timeline, music, phrase of the day
│   ├── blog.js       ScrollTo, ScrollTrigger, scrollspy
│   ├── phrasebook.js search, filter, popup
│   ├── practice.js   quiz
│   └── trip.js       trip planner
├── data/
│   └── phrases.json  28 phrases, 7 per language
├── img/
├── audio/
└── README.md
```

## Sources
- GSAP (timeline, ScrollTo, ScrollTrigger): [gsap.com/docs](https://gsap.com/docs/v3/) and class notes, Week 14
- Bootstrap 5.3: [getbootstrap.com](https://getbootstrap.com/docs/5.3/)
- Web Speech API: [MDN](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis)
- fetch / JSON: class notes, Week 13
- W3Schools, HTML Audio: [w3schools.com](https://www.w3schools.com/html/html5_audio.asp)
- Music: "Foreign" by Moavii, from freetouse.com
- Fonts: Google Fonts (Courier Prime, DM Sans)
- Class exercises: Weeks 4 to 14
