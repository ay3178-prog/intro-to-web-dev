# Lost in Translation (Final)

[Live site](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/)

[Documentation: my final presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=95-2)

[My midterm, to compare](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/)

## What it is
My language blog. At the midterm it was something you could only read: my stories, a few phrases, an about page and a contact form. My proposal for the final was a **Learn** section, so people could actually practice the phrases from my stories instead of just reading them.

## What I added
**Learn (my proposal)**
- **Gallery of Phrases:** all my phrases on cards (language, phrase, meaning). You can search them and add your own. Added phrases save on your computer, so they're still there after a refresh. One card, Kolay gelsin, has a **Hear it** button that says it out loud in a Turkish voice.
- **Practice quiz:** 10 questions from the gallery. Pick the meaning, the box turns gold if you're right, and your streak goes up.
- **Trip Planning Calculator:** my week 9 to 12 homework, moved into the site. It picks a random trip, works out the cost, and pulls phrases from the gallery for that language.

**Something I learned on my own (not from class):** the Hear it button uses the browser's built-in voices (the Web Speech API, from MDN).

**The rest of the site**
- **Home:** the title comes in with a GSAP timeline, my own play/pause music button, and four flashcards (one per language) that flip over. They change every day.
- **My Blogs:** the language buttons glide down to each story (ScrollTo), the stories fade in as you scroll (ScrollTrigger), and the language you're reading lights up.

## Class things I used
- **Arrays, loops, `%`, template literals (week 9):** quiz, gallery, trip calculator, flashcards
- **State + `render()`, event listeners, disabled buttons at a limit (week 10):** quiz, gallery, trip calculator
- **`classList` (week 11):** flipping the flashcards, the quiz screens, the scrollspy
- **Objects + local storage with JSON (week 12):** added phrases, the saved trip
- **`fetch` + JSON (week 13):** every page that shows phrases reads `data/phrases.json`
- **GSAP timeline, ScrollTo, ScrollTrigger, reduced motion (week 14):** home and My Blogs
- **Bootstrap:** the form on the Gallery page, recolored so it matches my site

## What went wrong
- **The Hear it button sounded English.** At first I didn't tell the browser what language the phrase was, so it read "Kolay gelsin" with an English voice. Setting the language to `tr-TR` fixed it. You can hear both on the [before and after page](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/audio-demo.html).
- **The trip calculator kept giving me the same city.** With only 5 trips, clicking "New random trip" landed on the same one about 1 in 5 times, so it looked broken. Now it keeps picking until it's a different trip.
- **The blog links stopped too high.** The stories hadn't faded in yet, so they were still shifted down when GSAP measured them. I fixed it by using `offsetTop`, which ignores the animation.
- **Two quiz answers said "hello".** Every language has a "hello", so now the quiz skips meanings that are already on a button.
- **People could type code into the add form.** If someone typed HTML, it would have run on the page. Now everything people type gets shown as plain text.

## What I decided not to animate
Only the home title (timeline) and the blog stories (reveals) move. The home page already has the photo carousel moving, so I didn't add scroll effects there. If someone's computer is set to reduce motion, all of it is skipped.

## Next steps
- Record my own voice for each phrase instead of the computer voice
- Let added phrases be shared with everyone, not just saved on one computer
- Finish my Italian story once I can hold a real conversation

## Files
```
FINAL/
├── index.html      home
├── blog.html       My Blogs
├── gallery.html    Gallery of Phrases
├── practice.html   quiz
├── trip.html       Trip Planning Calculator
├── audio-demo.html before/after of the Hear it button (for my presentation)
├── about.html
├── contact.html
├── css/            var.css + xstyle.css (midterm), final.css (new)
├── js/             one file per page, plus phrases-data.js and speak.js that a few pages share
├── data/           phrases.json
├── img/
└── audio/
```

## Sources
- GSAP docs (gsap.com) and class notes, week 14
- Bootstrap 5.3 (getbootstrap.com)
- MDN, Web Speech API, for the Hear it button (I learned this one on my own)
- Class notes, week 13, for fetch + JSON
- W3Schools, HTML audio
- Music: "Foreign" by Moavii, from freetouse.com
- Fonts: Courier Prime and DM Sans (Google Fonts)
