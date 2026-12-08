// PRACTICE QUIZ JS: 10 questions a round, 4 choices each, and my best streak gets saved

// ---------- things that never change (const) ----------
const ROUND_LENGTH = 10
const SAVE_KEY = 'ltPracticeStats'

// ---------- STATE (let) ----------
let phrases = []       // all 28, from the json
let language = 'All'   // which language you're practicing
let questions = []     // the 10 phrases picked for this round
let questionNumber = 0 // which one we're on (0 to 9)
let choices = []       // the 4 answers on the buttons right now
let answered = false   // so you can't click a second answer
let score = 0
let streak = 0         // correct answers in a row

// saved stuff is an OBJECT, so it has to go through JSON (week 12)
let stats = { bestStreak: 0, roundsPlayed: 0 }

// ---------- HELPERS ----------
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

// shuffles a COPY so i don't mess up the original list
// (swap each spot with a random earlier spot, it's called fisher-yates, i looked it up)
function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

function loadStats() {
  const raw = localStorage.getItem(SAVE_KEY)
  // first visit there's nothing saved, and JSON.parse(null) would give me null, so i check
  if (raw) {
    stats = JSON.parse(raw)
  }
}

function saveStats() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(stats))
}

// the phrases for whatever language is picked
function pool() {
  return language === 'All' ? phrases : phrases.filter((p) => p.language === language)
}

// ---------- SETTING UP A ROUND ----------
function newRound() {
  // shuffle the pool and take the first 10.
  // one language only has 7 phrases, so a round there is 7 questions, not 10
  // (Math.min stops it from asking for phrases that don't exist)
  const available = shuffle(pool())
  questions = available.slice(0, Math.min(ROUND_LENGTH, available.length))
  questionNumber = 0
  score = 0
  streak = 0
  newQuestion()
}

function newQuestion() {
  const correct = questions[questionNumber]
  // 3 wrong answers, and all 4 buttons have to say different things
  // BUG i hit: 4 languages all have "hello" and "thank you", so i once got two buttons that both said "hello".
  // fix: keep a list of meanings already used and skip any repeats
  const wrong = []
  const usedMeanings = [correct.meaning]
  const shuffled = shuffle(phrases)
  for (let i = 0; i < shuffled.length && wrong.length < 3; i++) {
    if (!usedMeanings.includes(shuffled[i].meaning)) {
      wrong.push(shuffled[i])
      usedMeanings.push(shuffled[i].meaning)
    }
  }
  choices = shuffle([correct, ...wrong])
  answered = false
  render()
}

// ---------- render(): draws the quiz from state ----------
function render() {
  const total = questions.length
  const finished = questionNumber >= total

  // show the question OR the end screen (classList, week 11)
  document.querySelector('#question-area').classList.toggle('is-hidden', finished)
  document.querySelector('#end-area').classList.toggle('is-hidden', !finished)

  // progress bar: how many you've answered out of the round, as a %
  const done = answered ? questionNumber + 1 : questionNumber
  const percent = total === 0 ? 0 : (Math.min(done, total) / total) * 100
  document.querySelector('#progress-bar').style.width = `${percent}%`
  document.querySelector('#progress').setAttribute('aria-valuenow', Math.min(done, total))

  const runWord = stats.bestStreak === 1 ? 'answer' : 'answers'
  document.querySelector('#best').textContent = `Best streak: ${stats.bestStreak} ${runWord} in a row`
  const roundWord = stats.roundsPlayed === 1 ? 'round' : 'rounds'
  document.querySelector('#stats').textContent = `You've finished ${stats.roundsPlayed} ${roundWord} on this computer.`

  if (finished) {
    // end screen: score as a percent
    const percentRight = Math.round((score / total) * 100)
    document.querySelector('#end-score').textContent = `${score} / ${total} (${percentRight}%)`
    let message
    if (percentRight === 100) {
      message = 'Perfect! Nothing got lost in translation.'
    } else if (percentRight >= 60) {
      message = 'So good! Piano piano si va lontano.'
    } else {
      message = 'Dheere dheere. Every round makes the next one easier.'
    }
    document.querySelector('#end-message').textContent = message
    return
  }

  const current = questions[questionNumber]
  document.querySelector('#count').textContent = `Question ${questionNumber + 1} of ${total} · Score ${score} · Streak ${streak}`
  // hindi gets the real script under it
  document.querySelector('#phrase').innerHTML = current.language === 'Hindi'
    ? `${current.phrase}<span class="native">${current.native}</span>`
    : current.phrase

  // the 4 answer buttons. after you answer, they lock and show right/wrong colors
  let html = ''
  for (let i = 0; i < choices.length; i++) {
    const choice = choices[i]
    let state = ''
    if (answered && choice.id === current.id) state = 'is-right'
    html += `<button class="option ${state}" type="button" data-id="${choice.id}" ${answered ? 'disabled' : ''}>${choice.meaning}</button>`
  }
  document.querySelector('#options').innerHTML = html

  document.querySelector('#next').classList.toggle('is-hidden', !answered)
  // last question says "See my score" instead of "Next"
  document.querySelector('#next').textContent = questionNumber === total - 1 ? 'See my score' : 'Next'
  if (!answered) {
    document.querySelector('#feedback').textContent = ''
    document.querySelector('#hear-note').textContent = ''
  }
}

// ---------- ANSWERING ----------
function answer(id, button) {
  if (answered) return // guard: one answer per question
  answered = true
  const current = questions[questionNumber]
  const isRight = id === current.id

  if (isRight) {
    score++
    streak++
    // new best? save it right away so a refresh can't lose it
    if (streak > stats.bestStreak) {
      stats.bestStreak = streak
      saveStats()
    }
  } else {
    streak = 0
  }

  render()
  // mark the one you clicked red if it was wrong (render already made the right one green)
  if (!isRight) {
    document.querySelector(`.option[data-id="${id}"]`).classList.add('is-wrong')
  }
  document.querySelector('#feedback').textContent = isRight
    ? `Yes! ${current.note}`
    : `Not quite, it means "${current.meaning}". ${current.note}`
}

// ---------- LISTENERS ----------
document.querySelector('#options').addEventListener('click', function (event) {
  const button = event.target.closest('.option')
  if (button) answer(Number(button.dataset.id), button)
})

document.querySelector('#next').addEventListener('click', function () {
  questionNumber++
  if (questionNumber >= questions.length) {
    stats.roundsPlayed++
    saveStats()
    render()
  } else {
    newQuestion()
  }
})

document.querySelector('#again').addEventListener('click', newRound)

document.querySelector('#language-select').addEventListener('change', function (event) {
  language = event.target.value
  newRound() // switching languages starts a fresh round
})

document.querySelector('#hear').addEventListener('click', function () {
  const current = questions[questionNumber]
  if (current) {
    document.querySelector('#hear-note').textContent = speak(current.native, current.lang)
  }
})

// ---------- START ----------
async function start() {
  loadStats()

  // if you came from the phrasebook, the link says which language (practice.html?lang=Turkish)
  const fromLink = new URLSearchParams(window.location.search).get('lang')
  const allowed = ['All', 'Hindi', 'Spanish', 'Turkish', 'Italian']
  if (allowed.includes(fromLink)) {
    language = fromLink
    document.querySelector('#language-select').value = fromLink
  }

  try {
    const response = await fetch('data/phrases.json')
    if (!response.ok) throw new Error(`status ${response.status}`)
    phrases = await response.json()
    newRound()
  } catch (err) {
    console.error(err)
    document.querySelector('#phrase').textContent = 'The quiz got lost in translation. Try refreshing!'
    document.querySelector('#hear').disabled = true
  }
}

start()
