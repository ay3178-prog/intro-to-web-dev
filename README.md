# Intro to Web Development

Aparna Yellamraju · Fall 2026

All my homework, my midterm and my final for Intro to Web Dev. Every project is in its own folder, and the live links open the real page on GitHub Pages.

**Quick links**
- [Final: Lost in Translation (live)](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/) · [code](https://github.com/ay3178-prog/intro-to-web-dev/tree/main/FINAL) · [final README](FINAL/README.md)
- [Midterm: Lost in Translation (live)](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/) · [code](https://github.com/ay3178-prog/intro-to-web-dev/tree/main/Midterm) · [midterm README](Midterm/README.md)
- [Figma file: proposal, midterm presentation and final presentation](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal)

---

## Homework

| Week | What I made | Links |
|---|---|---|
| Week 1 | My favorite pasta recipe written in Markdown | [recipe.md](Week01/recipe.md) |
| Week 2 | The same recipe as my first HTML page, with headings, lists, bold, italics and a photo | [live](https://ay3178-prog.github.io/intro-to-web-dev/Week02/week2_1.html) · [code](Week02/week2_1.html) |
| Week 3 | A site map of Allrecipes, a wireframe for a recipe page, and my recipe marked up with semantic HTML and some CSS | [live](https://ay3178-prog.github.io/intro-to-web-dev/week03/) · [site map](week03/sitemap.png) · [wireframe](week03/wireframe.png) |
| Week 4 | My midterm proposal for Lost in Translation: concept, inspiration, Pinterest board, skills, sitemap and wireframe | [slides](week04/) · [Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=0-1) |
| Week 5 | The proposal slides again (same as week 4) | [slides](week05/) |
| Week 9 | A random language trip generator: arrays, `pickRandom()`, `randomBetween()`, real math for the cost, `toFixed(2)`, if / else if / else, a ternary and a `for` loop | [live](https://ay3178-prog.github.io/intro-to-web-dev/week09/) · [code](week09/index.html) |
| Week 10 | The same trip page, now clickable: one `render()`, state at the top, steppers with limits that disable at the end, a new trip button and a name box that updates as you type | [live](https://ay3178-prog.github.io/intro-to-web-dev/week10/) · [code](week10/index.html) |
| Week 11 | My final project proposal: keep building Lost in Translation and add a Learn section | [PROPOSAL.md](week11/PROPOSAL.md) |
| Week 12 | The trip page rebuilt with objects: an array of trip objects, a method using `this`, a details list from `Object.keys`, and saving the trip in local storage (with my answer about what happens to methods after a reload) | [live](https://ay3178-prog.github.io/intro-to-web-dev/week12/) · [code](week12/index.html) |
| Weeks 13 and 14 | The homework for these weeks was to use `fetch` + JSON and GSAP in our final project, so it lives in the FINAL folder | [FINAL](FINAL/) |

---

## Midterm: Lost in Translation

[Live site](https://ay3178-prog.github.io/intro-to-web-dev/Midterm/) · [Code](https://github.com/ay3178-prog/intro-to-web-dev/tree/main/Midterm) · [Midterm presentation in Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=76-2)

**What it is:** a blog about learning languages, told through my own stories in Hindi, Spanish, Turkish and Italian. Speaking someone's language is a way of showing respect for where they come from, so nothing gets lost in translation.

**The site:** four pages.
- **Home:** a beach hero with my music player, a hello from me, a sliding row of my story photos, why learn a language, phrases I live by, and a contact band
- **Blog:** my four stories next to their photos. The photos zoom and show the place name when you hover
- **About:** my photo and bio
- **Contact:** a contact form in a box on a rust background

**Where I started:** I used W3Schools for help with the audio tag. At first I wanted a video to autoplay, but I decided to make the music loop instead.

**My code:** the music player uses the same pieces as W3Schools: `audio`, `controls`, `loop`, `source`, and the fallback text. I gave it `width: 100%` and a `max-width` so it fits inside the hero and shrinks on a phone.

**Skills I used:** the box model, flexbox and positioning, a CSS-only dropdown nav, a hero with text over the image, hover effects, CSS variables for my colors, and a media query for phones.

**Next steps I had at the midterm:** write a real story for each language and make the links clickable, build a Gallery page, and add an about page and a contact form.

**Sources:** W3Schools HTML audio and the loop attribute, "Foreign" by Moavii (free from freetouse.com), and our class exercises (week 4 flexbox, week 5 dropdown nav and portfolio page, week 6 media queries).

---

## Final: Lost in Translation

[Live site](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/) · [Code](https://github.com/ay3178-prog/intro-to-web-dev/tree/main/FINAL) · [Final presentation in Figma](https://www.figma.com/design/bIez48AqWjGJoVxegPsJao/Midterm-Proposal?node-id=95-2) · [Final README with every source](FINAL/README.md)

### What it is
A blog about learning languages, told through my own stories and experiences :) Before, I had made it to be something to read, but not really something to interact with. I wanted to make the website feel more engaging and exciting.

### My final proposal
To make my website more than just stories, I added a **Learn** section with three new pages and refined the whole site.
1. **Gallery of Phrases:** phrases I have picked up, and people can add their own
2. **Practice quiz:** quiz yourself on the phrases, helpful before a trip
3. **Trip Planning Calculator:** costs, phrases and a basic itinerary for a trip

### Things I'm proud of
- **The scrolling on My Blogs:** the language buttons glide down to each story, and each story waits a moment, then slides up as you scroll. *(Week 14: ScrollTo + ScrollTrigger)*
- **Gallery of Phrases:** my phrases plus ones that people have added, and they stay after a refresh. *(Week 11: local storage + Week 12: objects)*
- **Practice quiz:** 10 questions from the gallery, a streak, and a progress bar that fills as you go. *(Week 10: DOM + classList, Week 13: JSON, Week 14: GSAP progress bar)*
- **Audio card:** you can listen to "Kolay gelsin" said out loud. *(Taught myself from MDN, the Web Speech API)*

### Something that went well: adding your own phrase
```js
const newPhrase = {
  language: language,
  phrase: phrase,
  meaning: meaning,
  added: true,
}

const added = getAddedPhrases()
added.push(newPhrase)

// local storage only holds text
localStorage.setItem('ltAddedPhrases', JSON.stringify(added))
```
- `const newPhrase = { ... }`: each new phrase is an object with the same keys as the phrases in my JSON file, so the gallery, quiz and calculator can all use it
- `added: true`: marks it as one somebody added, so it gets a gold line and an x button to delete it. My own phrases don't have this
- `added.push(newPhrase)`: adds it to the end of the list of phrases people have added
- `JSON.stringify(added)`: local storage can only save text, so this turns the list into text. When the page loads, `JSON.parse` turns it back into objects

### Something that went wrong: the audio
```js
const voice = new SpeechSynthesisUtterance('Kolay gelsin')

voice.lang = 'tr-TR'

const turkish = speechSynthesis.getVoices()
  .find((v) => v.lang.startsWith('tr'))

if (turkish) {
  voice.voice = turkish
}

speechSynthesis.speak(voice)
```
- `new SpeechSynthesisUtterance(...)`: creates the object for what the voice will say
- `voice.lang = 'tr-TR'`: tells it the words are Turkish
- `getVoices().find(...)`: looks for a Turkish voice on the computer
- `if (turkish) { ... }`: if there is a Turkish voice, it uses it. If not, the browser uses its default voice, so on my laptop it still has an American accent
- `speechSynthesis.speak(voice)`: says the phrase

At first it read "Kolay gelsin" like English words, because I hadn't told it the language. Now it says the word, but laptops without a Turkish voice still use an American accent. I'm still figuring that part out. You can hear the before and after on the [audio demo page](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/audio-demo.html).

Citation: [Tuts+, How to Build a Text-to-Voice Application with JavaScript](https://webdesign.tutsplus.com/how-to-build-a-text-to-voice-application-with-javascript--cms-108609t) and [MDN, Using the Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

### Live demo
[ay3178-prog.github.io/intro-to-web-dev/FINAL](https://ay3178-prog.github.io/intro-to-web-dev/FINAL/)

### Future plans
- Record my own voice saying each phrase
- Add some sort of camera feature, maybe a selfie gallery that people can add to
