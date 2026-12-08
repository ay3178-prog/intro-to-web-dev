// GALLERY OF PHRASES JS: search, one card you can hear, and people adding their own phrases

// only ONE card gets the "hear it" button: Kolay gelsin, the phrase from my Turkish story
const AUDIO_CARD_ID = 17

// ---------- STATE (let) ----------
let phrases = []      // mine + added, once they arrive
let searchText = ''

// ---------- WHICH CARDS SHOW ----------
function visiblePhrases() {
  const search = searchText.trim().toLowerCase()
  if (search === '') return phrases
  // search the language, the phrase, and the meaning
  return phrases.filter((p) => `${p.language} ${p.phrase} ${p.meaning}`.toLowerCase().includes(search))
}

// ---------- render(): draws the cards from state ----------
function render() {
  const list = visiblePhrases()
  const status = document.querySelector('#status')

  // only show a message when the search finds nothing
  status.textContent = list.length === 0 ? `Nothing matches "${searchText.trim()}" yet. Add it below!` : ''

  let html = ''
  for (let i = 0; i < list.length; i++) {
    const p = list[i]
    // added phrases get a little remove button, mine don't
    const remove = p.added ? `<button class="remove-btn" type="button" data-remove="${p.id}" aria-label="Remove ${escapeHTML(p.phrase)}">&times;</button>` : ''
    html += `
      <div class="phrase-card ${p.added ? 'is-added' : ''} ${p.id === AUDIO_CARD_ID ? 'has-audio' : ''}">
        ${remove}
        <span class="card-language">${escapeHTML(p.language)}</span>
        <span class="card-phrase">${escapeHTML(p.phrase)}</span>
        <span class="card-meaning">${escapeHTML(p.meaning)}</span>
        ${p.id === AUDIO_CARD_ID ? `<button class="hear-btn" type="button" data-hear="${p.id}">&#128264; Hear it</button>` : ''}
      </div>`
  }
  document.querySelector('#cards').innerHTML = html
}

// ---------- LISTENERS ----------
// search: updates as you type
document.querySelector('#search').addEventListener('input', function (event) {
  searchText = event.target.value
  render()
})

// one listener on the whole grid for the hear + remove buttons
// (the cards get rebuilt every render, so listeners on each card would disappear)
document.querySelector('#cards').addEventListener('click', function (event) {
  const hear = event.target.closest('[data-hear]')
  if (hear) {
    // ids can be numbers (mine) or strings (added), so i compare them as strings
    const p = phrases.find((x) => String(x.id) === hear.dataset.hear)
    if (p) document.querySelector('#status').textContent = speak(p.native || p.phrase, p.lang || '')
    return
  }

  const remove = event.target.closest('[data-remove]')
  if (remove) {
    const kept = getAddedPhrases().filter((x) => x.id !== remove.dataset.remove)
    saveAddedPhrases(kept)
    phrases = phrases.filter((x) => String(x.id) !== remove.dataset.remove)
    render()
  }
})

// ---------- ADDING A PHRASE ----------
document.querySelector('#add-form').addEventListener('submit', function (event) {
  event.preventDefault() // stops the page from reloading and losing everything (week 8 form thing)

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

  // capital first letter so "turkish" and "Turkish" look the same
  const niceLanguage = language.charAt(0).toUpperCase() + language.slice(1).toLowerCase()

  // a new phrase is an object, just like the ones in my json (week 12)
  const newPhrase = {
    id: 'added-' + Date.now(), // Date.now() is different every millisecond, so ids never repeat
    language: niceLanguage,
    lang: VOICE_CODES[niceLanguage.toLowerCase()] || '',
    phrase: phrase,
    meaning: meaning,
    added: true,
  }

  const added = getAddedPhrases()
  added.push(newPhrase)
  saveAddedPhrases(added)
  phrases.push(newPhrase)

  form.reset() // clears the boxes (and i clear the state behind them too)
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
