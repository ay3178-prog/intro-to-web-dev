// HOME PAGE JS: hero timeline, my music button, and the phrase of the day

// if someone turned animations off on their computer, i skip mine (same as my css)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- 1. HERO TIMELINE (GSAP, week 14) ----------
// each line comes in after the one before it finishes, no delays to calculate
// i used .from() because the css already puts everything where it should END up
if (!reduceMotion) {
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
  tl.from('.hero-text .eyebrow', { opacity: 0, y: 20, duration: 0.5 })
    .from('.hero-text h1', { opacity: 0, y: 40, duration: 0.8 })
    .from('.hero-line', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3') // starts a little early so it feels smooth
    .from('.hero-buttons .button', { opacity: 0, y: 20, duration: 0.4, stagger: 0.15 })
    .from('.music-btn', { opacity: 0, scale: 0.8, duration: 0.4 })
}

// ---------- 2. MUSIC BUTTON ----------
// the midterm used the default audio player, which looked grey and random on my hero
// now it's my own button. browsers block autoplay anyway, so a button is the honest way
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

// i update the button when the audio actually starts/stops (not just when you click)
// so the label can't lie if something else pauses it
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

// ---------- 3. PHRASE OF THE DAY (fetch, week 13) ----------
// the data is NOT there when the page loads, it arrives. so: loading -> phrase, or loading -> error
let todaysPhrase = null // state: stays null until the json shows up

async function getPhrases() {
  const response = await fetch('data/phrases.json')
  // fetch says "success" even on a 404, so i check myself
  if (!response.ok) {
    throw new Error(`Couldn't load phrases (status ${response.status})`)
  }
  return await response.json()
}

// same phrase all day, new one tomorrow
// days since 1970 % how many phrases = a spot in the list that moves by 1 every day
function pickForToday(phrases) {
  const daysSince1970 = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return phrases[daysSince1970 % phrases.length]
}

function renderDaily() {
  document.querySelector('#daily-language').textContent = todaysPhrase.language
  // hindi gets the real script AND the english letters, so you can read it either way
  const isHindi = todaysPhrase.language === 'Hindi'
  document.querySelector('#daily-phrase').innerHTML = isHindi
    ? `${todaysPhrase.phrase} <span class="native">${todaysPhrase.native}</span>`
    : todaysPhrase.phrase
  document.querySelector('#daily-meaning').textContent = `"${todaysPhrase.meaning}" · ${todaysPhrase.note}`
}

async function showDaily() {
  try {
    const phrases = await getPhrases()
    todaysPhrase = pickForToday(phrases)
    renderDaily()
  } catch (err) {
    console.error(err)
    // if the json can't load (like opening the file without a server), the page still makes sense
    document.querySelector('#daily-language').textContent = 'Hmm, the phrase got lost in translation.'
    document.querySelector('#reveal-btn').disabled = true
    document.querySelector('#daily-hear').disabled = true
  }
}

// reveal button: shows/hides the meaning with classList (week 11)
const revealBtn = document.querySelector('#reveal-btn')
revealBtn.addEventListener('click', function () {
  const meaning = document.querySelector('#daily-meaning')
  meaning.classList.toggle('is-shown')
  // ternary for the button words
  revealBtn.textContent = meaning.classList.contains('is-shown') ? 'Hide the meaning' : 'Reveal the meaning'
})

document.querySelector('#daily-hear').addEventListener('click', function () {
  if (todaysPhrase) {
    // speak() hands back a warning if the voice is missing, or '' if it's fine
    document.querySelector('#daily-note').textContent = speak(todaysPhrase.native, todaysPhrase.lang)
  }
})

showDaily()

/* RESTRAINT (the prof asked for this): the hero timeline is the only animation on this page.
   i did NOT add scroll animations here because the carousel is already moving,
   and two moving things fighting for attention felt like a demo, not a design. */
