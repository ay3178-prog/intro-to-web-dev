# Lost in Translation (Final)

[Live site](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/)

[Documentation: my final presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=95-2)

[My midterm, to compare](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/)

## Design (Figma)
I designed the site in Figma before coding it. Everything is in one file: [my Figma file](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal).

- [Proposal page](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=0-1): concept, inspiration, Pinterest board, skills, sitemap, wireframe
- [Midterm presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=76-2)
- [Final presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=95-2)

**Sitemap** ([open in Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=20-49))

![Sitemap](docs/sitemap.png)

For the final I added a **Learn** menu to this sitemap, with three new pages: Gallery of Phrases, Practice quiz, and Trip Planning Calculator.

**Wireframe** ([open in Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=40-2))

![Wireframe for laptop and phone](docs/wireframe.png)

**Inspiration** ([open in Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=19-34))

![Inspiration: A Luxury Travel Blog and Darling Escapes](docs/inspiration.png)

## What it is
My language blog. At the midterm it was something you could only read: my stories, a few phrases, an about page and a contact form. My proposal for the final was a **Learn** section, so people could actually practice the phrases from my stories instead of just reading them.

## What I added
**Learn (my proposal)**
- **Gallery of Phrases:** all my phrases on cards (language, phrase, meaning). You can search them and add your own. Added phrases save on your computer, so they're still there after a refresh. One card, Kolay gelsin, has a **Hear it** button that says it out loud in a Turkish voice.
- **Practice quiz:** 10 questions from the gallery. Pick the meaning, the box turns gold if you're right, your streak goes up, and a progress bar fills as you go.
- **Trip Planning Calculator:** my week 9 to 12 homework, moved into the site. It picks a random trip, works out the cost, and pulls phrases from the gallery for that language.

**Something I learned on my own (not from class):** the Hear it button uses the browser's built-in voices (the Web Speech API, from MDN).

**The rest of the site**
- **Home:** the title comes in with a GSAP timeline, my own play/pause music button, and four flashcards (one phrase from each of my blog stories) that flip over when you click them.
- **My Blogs:** the language buttons glide down to each story (ScrollTo), the stories slide up and fade in after a short pause as you scroll (ScrollTrigger), and the language you're reading lights up.

## Class things I used
- **Arrays, loops, `%`, template literals (week 9):** quiz, gallery, trip calculator, flashcards
- **State + `render()`, event listeners, disabled buttons at a limit (week 10):** quiz, gallery, trip calculator
- **`classList` (week 10):** flipping the flashcards, the quiz screens, the scrollspy
- **Objects + local storage with JSON (week 12):** added phrases, the saved trip
- **`fetch` + JSON (week 13):** the gallery, quiz and calculator read `data/phrases.json`
- **Transforms + transitions (week 7):** the flashcard flip and the hover effects
- **GSAP timeline, ScrollTo, ScrollTrigger, reduced motion (week 14):** home and My Blogs
- **Bootstrap:** the form on the Gallery page, recolored so it matches my site

## What went wrong
- **The Hear it button sounded English.** At first I didn't tell the browser what language the phrase was, so it read "Kolay gelsin" with an English voice. Setting the language to `tr-TR` and picking the Turkish voice fixes it, but only on computers that have a Turkish voice installed. On mine it still has an American accent, so I'm still figuring that part out. You can hear both on the [before and after page](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/audio-demo.html).
- **The trip calculator kept giving me the same city.** With only 5 trips, clicking "New random trip" landed on the same one about 1 in 5 times, so it looked broken. Now it keeps picking until it's a different trip.
- **The blog links stopped in the wrong spot.** The stories slide up as they fade in, so a story that hadn't shown up yet was still 40px lower when ScrollTo measured it. Now the link puts that story in its real place first (`y: 0`), then scrolls, using the `offsetY: 80` from the ScrollTo notes so my sticky header doesn't cover it.
- **Two quiz answers said "hello".** Every language has a "hello", so now the quiz skips meanings that are already on a button.
- **People could type code into the add form.** I build each card with `createElement` and fill it with `textContent`, which always shows text as plain text, so typed code can't run.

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
├── docs/           sitemap, wireframe + inspiration from my Figma file
├── img/
└── audio/
```

## Where I learned each part
Everything is from class except the **Hear it** button (taught myself) and the **Bootstrap** form styling.

| What | Where it's used | Where I learned it |
|---|---|---|
| Hover effects, flashcard flip (`transform`, `transition`, `perspective`) | Everywhere, home flashcards | [Week 7: Transforms & Transitions](https://github.com/Kadee80/WebDevF26/blob/main/Week07/Week7_1/CSS3_Transforms_Transitions/README.md) |
| Random picks (`randomBetween`), `%` | Trip Planning Calculator | [Week 9: Math.random() & random content](https://github.com/Kadee80/WebDevF26/blob/main/Week09/Week9_2/Math_Random_Content/README.md) |
| State + one `render()`, event listeners, disabled buttons, `createElement` + `textContent` | Gallery, quiz, calculator | [Week 10: The DOM & event listeners](https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_1/DOM_Events_Listeners/README.md) |
| `classList` (flipping cards, quiz screens, scrollspy) | Home, quiz, My Blogs | [Week 10: classList](https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_2/ClassList_Show_Hide/README.md) |
| Search that updates as you type | Gallery | [Week 11: User input](https://github.com/Kadee80/WebDevF26/blob/main/Week11/User_Input/README.md) |
| Saving to local storage | Gallery (added phrases), calculator (saved trip) | [Week 11: Local storage](https://github.com/Kadee80/WebDevF26/blob/main/Week11/LocalStorage/README.md) |
| Objects, arrays of objects, JSON.stringify / parse, `.sort()` | Everywhere with phrases or trips, quiz | [Week 12: JavaScript objects](https://github.com/Kadee80/WebDevF26/blob/main/Week12/JS_Objects/README.md) |
| `fetch` + `response.ok` + loading/error messages | Gallery, quiz, calculator | [Week 13: JSON and APIs](https://github.com/Kadee80/WebDevF26/blob/main/Week13/JSON_APIs/README.md) |
| Hero timeline, quiz progress bar (`scaleX`) | Home, quiz | [Week 14: GSAP](https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP/README.md) |
| Smooth jump links (`offsetY` for the sticky header) | My Blogs | [Week 14: ScrollTo](https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP_ScrollTo/README.md) |
| Stories fading in, scrollspy, reduced motion | My Blogs, home | [Week 14: ScrollTrigger](https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP_ScrollTrigger/README.md) |
| Music player (`<audio>`, `loop`, play/pause) | Home | My midterm ([W3Schools: HTML audio](https://www.w3schools.com/html/html5_audio.asp)) |
| Form validation look (`novalidate`, `.was-validated`) | Gallery form | [Bootstrap docs: validation](https://getbootstrap.com/docs/5.3/forms/validation/) |

### The Hear it button (I taught myself this, it wasn't in class)
1. [MDN: Using the Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API): how to make the browser say something with `SpeechSynthesisUtterance` and `speechSynthesis.speak()`.
2. [MDN: SpeechSynthesisUtterance.lang](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/lang): if you don't set the language, the browser uses the page's `<html lang>`, which is English on my site. That's why "Kolay gelsin" sounded English at first.
3. [MDN: SpeechSynthesisUtterance.voice](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/voice) and [MDN: getVoices()](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices): how to find the Turkish voice on the computer and actually use it.

You can hear the before and after on the [audio demo page](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/audio-demo.html). On computers without a Turkish voice it still falls back to an American accent, and I'm still figuring that part out.

### Other credits
- Music: "Foreign" by Moavii, from freetouse.com
- Fonts: Courier Prime and DM Sans (Google Fonts)
- Inspiration from my midterm: A Luxury Travel Blog, Darling Escapes
