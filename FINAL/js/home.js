// HOME PAGE JS: hero timeline, my music button, and flipping the flashcards
//
// WHERE I LEARNED THIS:
// - the hero timeline: week 14, GSAP
//   https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP/README.md
// - flipping the cards with classList: week 10
//   https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_2/ClassList_Show_Hide/README.md
// - the music button: my midterm audio player (W3Schools HTML audio), now with my own button

// ---------- 1. HERO TIMELINE (GSAP, week 14) ----------
// the title, then the line under it, then the music button, one after the other
// i used .from() because the css already puts everything where it should END up
const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
tl.from('.hero-text h1', { opacity: 0, y: 40, duration: 0.8 })
  .from('.hero-line', { opacity: 0, y: 20, duration: 0.5 })
  .from('.music-btn', { opacity: 0, scale: 0.8, duration: 0.4 })

// ---------- 2. MUSIC BUTTON ----------
const song = document.querySelector('#song')
const musicBtn = document.querySelector('#music-btn')
const musicLabel = document.querySelector('#music-label')

musicBtn.addEventListener('click', function () {
  if (song.paused) {
    song.play()
    musicLabel.textContent = 'Pause the music'
    musicBtn.classList.add('is-playing')
  } else {
    song.pause()
    musicLabel.textContent = 'Play the music'
    musicBtn.classList.remove('is-playing')
  }
})

// ---------- 3. FLASHCARDS ----------
// every card gets its own click listener. clicking adds or removes "is-flipped",
// and the css does the actual flip (week 7 transforms + transitions)
const cards = document.querySelectorAll('.flashcard')
cards.forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('is-flipped')
  })
})

/* what i decided NOT to animate: the hero timeline is the only GSAP on this page.
   no scroll animations here, because the photo carousel is already moving
   and two moving things at once felt like too much. */
