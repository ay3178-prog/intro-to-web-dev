// HOME PAGE JS: hero timeline, my music button, and the phrase flashcards

// if someone turned animations off on their computer, i skip mine (same as my css)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- 1. HERO TIMELINE (GSAP, week 14) ----------
// the title, then the line under it, then the music button, one after the other
// i used .from() because the css already puts everything where it should END up
if (!reduceMotion) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  tl.from('.hero-text h1', { opacity: 0, y: 40, duration: 0.8 })
    .from('.hero-line', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3') // starts a little early so it feels smooth
    .from('.music-btn', { opacity: 0, scale: 0.8, duration: 0.4 })
}

// ---------- 2. MUSIC BUTTON ----------
// the default audio player looked grey and random on my hero, so i made my own button.
// browsers block autoplay anyway, so a button is the only way music can start
const song = document.querySelector('#song')
const musicBtn = document.querySelector('#music-btn')
const musicLabel = document.querySelector('#music-label')

musicBtn.addEventListener('click', function () {
  if (song.paused) {
    song.play()
  } else {
    song.pause()
  }
})

// the label changes when the song actually starts/stops, so it can't say the wrong thing
song.addEventListener('play', function () {
  musicLabel.textContent = 'Pause the music'
  musicBtn.classList.add('is-playing')
  musicBtn.setAttribute('aria-pressed', 'true')
})

song.addEventListener('pause', function () {
  musicLabel.textContent = 'Play the music'
  musicBtn.classList.remove('is-playing')
  musicBtn.setAttribute('aria-pressed', 'false')
})

// ---------- 3. FLASHCARDS (fetch, week 13) ----------
// one card per language. every day each card moves to the next phrase for that language,
// and when it gets to the end of the list it loops back to the start
const languages = ['Hindi', 'Spanish', 'Turkish', 'Italian']

async function getPhrases() {
  const response = await fetch('data/phrases.json?v=3')
  // fetch says "success" even on a 404, so i check myself
  if (!response.ok) {
    throw new Error(`Couldn't load phrases (status ${response.status})`)
  }
  return await response.json()
}

// how many days since 1970. it goes up by 1 every day, so it's my "today" number
function dayNumber() {
  return Math.floor(Date.now() / (1000 * 60 * 60 * 24))
}

function renderCards(phrases) {
  const today = dayNumber()
  let html = ''
  for (let i = 0; i < languages.length; i++) {
    const list = phrases.filter((p) => p.language === languages[i])
    // % makes it loop: day 7 with 7 phrases goes back to phrase 0
    const p = list[today % list.length]
    html += `
      <button class="flashcard" type="button" aria-label="${p.language}: ${p.phrase}. Click to flip.">
        <span class="flash-inner">
          <span class="flash-front">
            <span class="flash-language">${p.language}</span>
            <span class="flash-phrase">${p.phrase}</span>
          </span>
          <span class="flash-back">${p.meaning}</span>
        </span>
      </button>`
  }
  document.querySelector('#flashcards').innerHTML = html
}

// click a card to flip it (classList, week 11)
// one listener on the whole row, because the cards get made after the page loads
document.querySelector('#flashcards').addEventListener('click', function (event) {
  const card = event.target.closest('.flashcard')
  if (card) card.classList.toggle('is-flipped')
})

async function showCards() {
  try {
    const phrases = await getPhrases()
    renderCards(phrases)
  } catch (err) {
    console.error(err)
    document.querySelector('#flashcards').innerHTML =
      '<p class="flash-loading">The phrases got lost in translation. Try refreshing!</p>'
  }
}

showCards()

/* what i decided NOT to animate: the hero timeline is the only GSAP on this page.
   no scroll animations here, because the photo carousel is already moving
   and two moving things at once felt like too much. */
