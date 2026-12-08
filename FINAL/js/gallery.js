// GALLERY OF PHRASES JS: search, one card you can hear, and people adding their own phrases
//
// WHERE I LEARNED THIS:
// - state at the top + one render() + listeners: week 10
//   https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_1/DOM_Events_Listeners/README.md
// - the search box that updates as you type: week 11
//   https://github.com/Kadee80/WebDevF26/blob/main/Week11/User_Input/README.md
// - making the cards with createElement + textContent: weeks 10 + 11
// - each added phrase is an object, saved in local storage: weeks 11 + 12
// - the red outline on empty boxes (novalidate + .was-validated): Bootstrap form validation docs
//   https://getbootstrap.com/docs/5.3/forms/validation/
// - the Hear it button: taught myself from MDN (see speak.js)

// only ONE card gets the "hear it" button: Kolay gelsin, the phrase from my Turkish story
const AUDIO_PHRASE = 'Kolay gelsin'

// ---------- STATE (let) ----------
let phrases = []      // mine + added, once they arrive
let searchText = ''

// ---------- WHICH CARDS SHOW ----------
// a card shows if the search box is empty, or if its language, phrase or meaning has the search in it
function matchesSearch(p) {
  const search = searchText.trim().toLowerCase()
  if (search === '') return true
  const words = (p.language + ' ' + p.phrase + ' ' + p.meaning).toLowerCase()
  return words.includes(search) // includes = does this text have the search in it?
}

// ---------- ONE CARD ----------
// i build each card piece by piece and fill it with textContent.
// textContent always shows text as plain text, so if someone types code into the form, it can't run
function makeCard(p) {
  const card = document.createElement('div')
  card.classList.add('phrase-card')
  if (p.added) card.classList.add('is-added')

  const language = document.createElement('span')
  language.classList.add('card-language')
  language.textContent = p.language

  const phrase = document.createElement('span')
  phrase.classList.add('card-phrase')
  phrase.textContent = p.phrase

  const meaning = document.createElement('span')
  meaning.classList.add('card-meaning')
  meaning.textContent = p.meaning

  card.appendChild(language)
  card.appendChild(phrase)
  card.appendChild(meaning)

  // the one card with audio
  if (!p.added && p.phrase === AUDIO_PHRASE) {
    const hear = document.createElement('button')
    hear.classList.add('hear-btn')
    hear.textContent = '🔈 Hear it'
    hear.addEventListener('click', function () {
      document.querySelector('#status').textContent = speak(p.phrase, p.lang)
    })
    card.appendChild(hear)
  }

  // phrases people added get an x so they can take theirs back out
  if (p.added) {
    const remove = document.createElement('button')
    remove.classList.add('remove-btn')
    remove.textContent = '×'
    remove.setAttribute('aria-label', 'Remove ' + p.phrase)
    remove.addEventListener('click', function () {
      removePhrase(p)
    })
    card.appendChild(remove)
  }

  return card
}

// ---------- render(): draws the cards from state ----------
function render() {
  const cards = document.querySelector('#cards')
  cards.innerHTML = '' // clear out the old cards first

  let shown = 0
  for (let i = 0; i < phrases.length; i++) {
    if (matchesSearch(phrases[i])) {
      cards.appendChild(makeCard(phrases[i]))
      shown++
    }
  }

  // only show a message when the search finds nothing
  document.querySelector('#status').textContent =
    shown === 0 ? `Nothing matches "${searchText.trim()}" yet. Add it below!` : ''
}

// ---------- REMOVING AN ADDED PHRASE ----------
// make new lists that keep everything except the one you clicked
function removePhrase(target) {
  const keptAdded = []
  const keptAll = []
  for (let i = 0; i < phrases.length; i++) {
    if (phrases[i] !== target) {
      keptAll.push(phrases[i])
      if (phrases[i].added) keptAdded.push(phrases[i])
    }
  }
  phrases = keptAll
  saveAddedPhrases(keptAdded)
  render()
}

// ---------- LISTENERS ----------
// search: updates as you type
document.querySelector('#search').addEventListener('input', function (event) {
  searchText = event.target.value
  render()
})

// adding a phrase
document.querySelector('#add-form').addEventListener('submit', function (event) {
  event.preventDefault() // stops the page from reloading and losing everything

  const form = this
  const language = document.querySelector('#add-language').value.trim()
  const phrase = document.querySelector('#add-phrase').value.trim()
  const meaning = document.querySelector('#add-meaning').value.trim()
  const note = document.querySelector('#add-note')

  // guard: all three boxes need something in them
  if (language === '' || phrase === '' || meaning === '') {
    form.classList.add('was-validated') // bootstrap's red outline on the empty boxes
    note.textContent = 'Fill in all three boxes first!'
    return
  }

  // a new phrase is an object, just like the ones in my json (week 12)
  const newPhrase = {
    language: language,
    phrase: phrase,
    meaning: meaning,
    added: true,
  }

  const added = getAddedPhrases()
  added.push(newPhrase)
  saveAddedPhrases(added) // JSON.stringify -> local storage
  phrases.push(newPhrase)

  // clear the boxes
  document.querySelector('#add-language').value = ''
  document.querySelector('#add-phrase').value = ''
  document.querySelector('#add-meaning').value = ''
  form.classList.remove('was-validated')
  searchText = ''
  document.querySelector('#search').value = ''
  note.textContent = `Added! "${phrase}" is in the gallery and the quiz now.`
  render()
})

// ---------- START ----------
async function start() {
  try {
    phrases = await getAllPhrases()
    render()
  } catch (err) {
    console.error(err)
    document.querySelector('#status').textContent = 'The phrases got lost in translation. Try refreshing!'
  }
}

start()
