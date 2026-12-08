// PHRASES DATA: the gallery, the quiz and the trip planner all use these, so they live in one file
// my phrases come from data/phrases.json, and phrases people add get saved in local storage

const MY_PHRASES_KEY = 'ltAddedPhrases'

// the voice codes for "hear it". if someone adds a language that isn't here, the browser just guesses
const VOICE_CODES = { hindi: 'hi-IN', spanish: 'es-ES', turkish: 'tr-TR', italian: 'it-IT', french: 'fr-FR', english: 'en-US' }

// my phrases (week 13: the data isn't there when the page loads, it arrives)
async function getMyPhrases() {
  const response = await fetch('data/phrases.json?v=3')
  // fetch says "success" even on a 404, so i check myself
  if (!response.ok) {
    throw new Error(`Couldn't load phrases (status ${response.status})`)
  }
  return await response.json()
}

// phrases people added. local storage only holds strings, so it goes through JSON (week 12)
function getAddedPhrases() {
  const raw = localStorage.getItem(MY_PHRASES_KEY)
  // first visit there's nothing saved, and JSON.parse(null) gives null, so i check
  return raw ? JSON.parse(raw) : []
}

function saveAddedPhrases(list) {
  localStorage.setItem(MY_PHRASES_KEY, JSON.stringify(list))
}

// everything together: mine first, then the added ones
async function getAllPhrases() {
  const mine = await getMyPhrases()
  return [...mine, ...getAddedPhrases()]
}

// IMPORTANT thing i learned: if someone types <b>hi</b> or a script into the form,
// putting it straight into innerHTML would run it as real code on the page.
// this swaps the special characters out so it only ever shows up as plain text
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
