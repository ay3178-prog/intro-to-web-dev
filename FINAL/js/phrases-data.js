// PHRASES DATA: the gallery, the quiz and the trip calculator all use these, so they live in one file
// my phrases come from data/phrases.json, and phrases people add get saved in local storage
//
// WHERE I LEARNED THIS:
// - fetch + JSON, checking response.ok: week 13
//   https://github.com/Kadee80/WebDevF26/blob/main/Week13/JSON_APIs/README.md
// - local storage only holds strings, so the list goes through JSON.stringify / JSON.parse: weeks 11 + 12
//   https://github.com/Kadee80/WebDevF26/blob/main/Week11/LocalStorage/README.md
//   https://github.com/Kadee80/WebDevF26/blob/main/Week12/JS_Objects/README.md

const MY_PHRASES_KEY = 'ltAddedPhrases'

// my phrases (week 13: the data isn't there when the page loads, it arrives)
async function getMyPhrases() {
  const response = await fetch('data/phrases.json?v=5')
  // fetch says "success" even on a 404, so i check myself
  if (!response.ok) {
    throw new Error(`Couldn't load phrases (status ${response.status})`)
  }
  return await response.json()
}

// phrases people added
function getAddedPhrases() {
  const raw = localStorage.getItem(MY_PHRASES_KEY)
  // first visit there's nothing saved, and JSON.parse(null) gives null, so i check
  if (raw) {
    return JSON.parse(raw)
  }
  return []
}

function saveAddedPhrases(list) {
  localStorage.setItem(MY_PHRASES_KEY, JSON.stringify(list))
}

// everything in one list: mine first, then the added ones
async function getAllPhrases() {
  const all = await getMyPhrases()
  const added = getAddedPhrases()
  for (let i = 0; i < added.length; i++) {
    all.push(added[i])
  }
  return all
}
