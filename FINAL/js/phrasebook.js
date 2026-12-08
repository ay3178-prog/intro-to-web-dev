// PHRASEBOOK JS: loads my phrases, search + filter, and a popup for each one

// ---------- STATE: everything that can change lives up here (let) ----------
let phrases = []        // empty until the json arrives
let language = 'All'    // which filter button is on
let searchText = ''     // whatever is typed in the search box
let openPhrase = null   // the phrase showing in the popup right now

// bootstrap's modal: i make it once and reuse it for every card
const modal = new bootstrap.Modal(document.querySelector('#phraseModal'))

// ---------- LOADING THE DATA (fetch, week 13) ----------
async function getPhrases() {
  const response = await fetch('data/phrases.json')
  if (!response.ok) {
    throw new Error(`Couldn't load phrases (status ${response.status})`)
  }
  return await response.json()
}

// ---------- WHICH PHRASES SHOW ----------
// a phrase shows if it matches the language button AND the search box
function visiblePhrases() {
  const search = searchText.trim().toLowerCase()
  return phrases.filter((p) => {
    const rightLanguage = language === 'All' || p.language === language
    // search the phrase, the english meaning, AND the hindi script
    const words = `${p.phrase} ${p.meaning} ${p.native} ${p.category}`.toLowerCase()
    const matchesSearch = search === '' || words.includes(search)
    return rightLanguage && matchesSearch
  })
}

// ---------- render(): draws the cards from state ----------
function render() {
  const list = visiblePhrases()
  const status = document.querySelector('#status')

  // ternary so it never says "1 phrases"
  const word = list.length === 1 ? 'phrase' : 'phrases'
  if (list.length === 0) {
    // empty state: tell people what happened instead of showing a blank page
    status.textContent = `No phrases match "${searchText.trim()}" in ${language === 'All' ? 'any language' : language}. Yet!`
  } else {
    status.textContent = `Showing ${list.length} ${word} (out of ${phrases.length})`
  }

  let html = ''
  for (let i = 0; i < list.length; i++) {
    const p = list[i]
    // hindi shows the real script under the english letters
    const native = p.language === 'Hindi' ? `<span class="native">${p.native}</span>` : ''
    // each card is a button so you can tab to it with a keyboard too
    html += `
      <button class="phrase-card" type="button" data-id="${p.id}">
        <span class="post-label">${p.language} &middot; ${p.category}</span>
        <span class="card-phrase">${p.phrase}${native}</span>
        <span class="card-meaning">${p.meaning}</span>
      </button>`
  }
  document.querySelector('#cards').innerHTML = html

  // the filter button that's on gets the cream fill (classList, week 11)
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.language === language)
  })
}

// ---------- POPUP (bootstrap modal) ----------
function openModal(id) {
  // find the phrase object whose id matches the card you clicked
  openPhrase = phrases.find((p) => p.id === id)
  if (!openPhrase) return

  document.querySelector('#modal-language').textContent = openPhrase.language
  document.querySelector('#modal-phrase').textContent = openPhrase.phrase
  // only hindi has a different script, so the line is empty for the others
  document.querySelector('#modal-native').textContent = openPhrase.language === 'Hindi' ? openPhrase.native : ''
  document.querySelector('#modal-meaning').textContent = `"${openPhrase.meaning}"`
  document.querySelector('#modal-note').textContent = openPhrase.note
  document.querySelector('#modal-category').textContent = openPhrase.category
  document.querySelector('#modal-hear-note').textContent = ''
  // the practice button opens the quiz already set to this language (?lang=Turkish)
  document.querySelector('#modal-practice').href = `practice.html?lang=${openPhrase.language}`

  modal.show()
}

// ---------- LISTENERS ----------
// search: updates as you type
document.querySelector('#search').addEventListener('input', function (event) {
  searchText = event.target.value
  render()
})

// filter buttons
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', function () {
    language = this.dataset.language
    render()
  })
})

// cards: one listener on the whole grid instead of 28 listeners
// (the cards get rebuilt every render, so listeners on each card would disappear)
document.querySelector('#cards').addEventListener('click', function (event) {
  const card = event.target.closest('.phrase-card')
  if (card) {
    openModal(Number(card.dataset.id)) // data- attributes are always strings, so Number()
  }
})

document.querySelector('#modal-hear').addEventListener('click', function () {
  if (openPhrase) {
    document.querySelector('#modal-hear-note').textContent = speak(openPhrase.native, openPhrase.lang)
  }
})

// stop talking if you close the popup mid-sentence
document.querySelector('#phraseModal').addEventListener('hidden.bs.modal', function () {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
})

// ---------- START ----------
async function start() {
  try {
    phrases = await getPhrases()
    render()
  } catch (err) {
    console.error(err)
    document.querySelector('#status').textContent =
      'The phrases got lost in translation. Try refreshing the page.'
  }
}

start()
