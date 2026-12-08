// PRACTICE QUIZ JS: 10 questions from the Gallery of Phrases, 4 choices each, and a streak

// ---------- things that never change (const) ----------
const ROUND_LENGTH = 10

// ---------- STATE (let) ----------
let phrases = []       // everything in the gallery, including phrases people added
let questions = []     // the 10 picked for this round
let questionNumber = 0 // which one we're on (0 to 9)
let choices = []       // the 4 answers on the buttons right now
let answered = false   // so you can't click a second answer
let pickedId = null    // the one you clicked
let score = 0
let streak = 0         // right answers in a row

// ---------- HELPERS ----------
// shuffles a COPY so the original list doesn't get messed up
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

// ---------- SETTING UP A ROUND ----------
function newRound() {
  questions = shuffle(phrases).slice(0, Math.min(ROUND_LENGTH, phrases.length))
  questionNumber = 0
  score = 0
  streak = 0
  newQuestion()
}

function newQuestion() {
  const correct = questions[questionNumber]
  // 3 wrong answers, and all 4 buttons have to say different things.
  // all my languages have "hello" and "thank you", so i skip meanings that are already on a button
  const wrong = []
  const usedMeanings = [correct.meaning.toLowerCase()]
  const shuffled = shuffle(phrases)
  for (let i = 0; i < shuffled.length && wrong.length < 3; i++) {
    const meaning = shuffled[i].meaning.toLowerCase()
    if (!usedMeanings.includes(meaning)) {
      wrong.push(shuffled[i])
      usedMeanings.push(meaning)
    }
  }
  choices = shuffle([correct, ...wrong])
  answered = false
  pickedId = null
  render()
}

// ---------- render(): draws the quiz from state ----------
function render() {
  const total = questions.length
  const finished = questionNumber >= total

  // question screen OR end screen (classList, week 11)
  document.querySelector('#question-area').classList.toggle('is-hidden', finished)
  document.querySelector('#end-area').classList.toggle('is-hidden', !finished)
  document.querySelector('#streak').textContent = `Streak: ${streak}`

  if (finished) {
    document.querySelector('#count').textContent = `Question ${total} / ${total}`
    document.querySelector('#end-score').textContent = `${score} / ${total}`
    return
  }

  const current = questions[questionNumber]
  document.querySelector('#count').textContent = `Question ${questionNumber + 1} / ${total}`
  document.querySelector('#phrase').textContent = current.phrase

  // the 4 answer buttons. after you answer, the right one turns gold and a wrong pick turns rust
  let html = ''
  for (let i = 0; i < choices.length; i++) {
    const c = choices[i]
    let color = ''
    if (answered && c.id === current.id) color = 'is-right'
    else if (answered && c.id === pickedId) color = 'is-wrong'
    html += `<button class="option ${color}" type="button" data-id="${c.id}" ${answered ? 'disabled' : ''}>${escapeHTML(c.meaning)}</button>`
  }
  document.querySelector('#options').innerHTML = html

  document.querySelector('#next').classList.toggle('is-hidden', !answered)
  document.querySelector('#next').textContent = questionNumber === total - 1 ? 'See my score' : 'Next'
  if (!answered) document.querySelector('#hear-note').textContent = ''
}

// ---------- ANSWERING ----------
function answer(id) {
  if (answered) return // guard: one answer per question
  answered = true
  pickedId = id
  if (id === questions[questionNumber].id) {
    score++
    streak++
  } else {
    streak = 0
  }
  render()
}

// ---------- LISTENERS ----------
document.querySelector('#options').addEventListener('click', function (event) {
  const button = event.target.closest('.option')
  if (!button) return
  // my ids are numbers but added ones are strings, so i find the real id from the choices
  const picked = choices.find((c) => String(c.id) === button.dataset.id)
  if (picked) answer(picked.id)
})

document.querySelector('#next').addEventListener('click', function () {
  questionNumber++
  if (questionNumber >= questions.length) {
    render()
  } else {
    newQuestion()
  }
})

document.querySelector('#again').addEventListener('click', newRound)

document.querySelector('#hear').addEventListener('click', function () {
  const current = questions[questionNumber]
  if (current) {
    document.querySelector('#hear-note').textContent = speak(current.native || current.phrase, current.lang || '')
  }
})

// ---------- START ----------
async function start() {
  try {
    phrases = await getAllPhrases()
    newRound()
  } catch (err) {
    console.error(err)
    document.querySelector('#phrase').textContent = 'The quiz got lost in translation. Try refreshing!'
    document.querySelector('#hear').disabled = true
  }
}

start()
