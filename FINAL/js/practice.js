// PRACTICE QUIZ JS: 10 questions from the Gallery of Phrases, 4 choices each, and a streak
//
// WHERE I LEARNED THIS:
// - state + render(), and stopping a second answer: week 10
//   https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_1/DOM_Events_Listeners/README.md
// - showing/hiding the question and end screens with classList: week 10
//   https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_2/ClassList_Show_Hide/README.md
// - the phrases are an array of objects from the JSON file: weeks 12 + 13
// - the progress bar growing with scaleX: week 14, GSAP (the progress bar example)
//   https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP/README.md
// - mixing them up with .sort(): week 12 ("figure it out: sort an array")
//   https://github.com/Kadee80/WebDevF26/blob/main/Week12/JS_Objects/README.md

// ---------- things that never change (const) ----------
const ROUND_LENGTH = 10

// ---------- STATE (let) ----------
let phrases = []       // everything in the gallery, including phrases people added
let questions = []     // the 10 picked for this round
let questionNumber = 0 // which one we're on (0 to 9)
let choices = []       // the 4 answers on the buttons right now
let answered = false   // so you can't click a second answer
let picked = null      // the one you clicked
let score = 0
let streak = 0         // right answers in a row

// ---------- HELPERS ----------
// mixes up a COPY of a list. sort() normally puts things in order,
// but giving it a random number each time puts them in a random order instead
function mixUp(list) {
  const copy = []
  for (let i = 0; i < list.length; i++) {
    copy.push(list[i])
  }
  copy.sort(function () {
    return Math.random() - 0.5
  })
  return copy
}

// is this meaning already on one of the buttons?
function alreadyUsed(meaning, list) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].meaning.toLowerCase() === meaning.toLowerCase()) return true
  }
  return false
}

// ---------- SETTING UP A ROUND ----------
function newRound() {
  const mixed = mixUp(phrases)
  questions = []
  for (let i = 0; i < ROUND_LENGTH && i < mixed.length; i++) {
    questions.push(mixed[i])
  }
  questionNumber = 0
  score = 0
  streak = 0
  newQuestion()
}

function newQuestion() {
  const correct = questions[questionNumber]
  // 3 wrong answers, and all 4 buttons have to say different things
  // (all my languages have "hello" and "thank you", so i skip meanings that are already on a button)
  choices = [correct]
  const mixed = mixUp(phrases)
  for (let i = 0; i < mixed.length && choices.length < 4; i++) {
    if (!alreadyUsed(mixed[i].meaning, choices)) {
      choices.push(mixed[i])
    }
  }
  choices = mixUp(choices) // so the right answer isn't always first
  answered = false
  picked = null
  render()
}

// ---------- render(): draws the quiz from state ----------
function render() {
  const total = questions.length
  const finished = questionNumber >= total

  // question screen OR end screen (classList, week 10)
  document.querySelector('#question-area').classList.toggle('is-hidden', finished)
  document.querySelector('#end-area').classList.toggle('is-hidden', !finished)
  document.querySelector('#streak').textContent = `Streak: ${streak}`

  // progress bar: how much of the round is done, from 0 to 1 (1 = full)
  // once you answer, that question counts as done
  const done = answered ? questionNumber + 1 : questionNumber
  const amount = total === 0 ? 0 : Math.min(done, total) / total
  gsap.to('#progress-fill', { scaleX: amount, duration: 0.4, ease: 'power2.out' })

  if (finished) {
    document.querySelector('#count').textContent = `Question ${total} / ${total}`
    document.querySelector('#end-score').textContent = `${score} / ${total}`
    return
  }

  const current = questions[questionNumber]
  document.querySelector('#count').textContent = `Question ${questionNumber + 1} / ${total}`
  document.querySelector('#phrase').textContent = current.phrase

  // the 4 answer buttons. after you answer, the right one turns gold and a wrong pick turns rust
  const options = document.querySelector('#options')
  options.innerHTML = ''
  for (let i = 0; i < choices.length; i++) {
    const choice = choices[i]
    const button = document.createElement('button')
    button.classList.add('option')
    button.textContent = choice.meaning
    if (answered) {
      button.disabled = true
      if (choice === current) button.classList.add('is-right')
      else if (choice === picked) button.classList.add('is-wrong')
    }
    button.addEventListener('click', function () {
      answer(choice)
    })
    options.appendChild(button)
  }

  document.querySelector('#next').classList.toggle('is-hidden', !answered)
  document.querySelector('#next').textContent = questionNumber === total - 1 ? 'See my score' : 'Next'
}

// ---------- ANSWERING ----------
function answer(choice) {
  if (answered) return // guard: one answer per question
  answered = true
  picked = choice
  if (choice === questions[questionNumber]) {
    score++
    streak++
  } else {
    streak = 0
  }
  render()
}

// ---------- LISTENERS ----------
document.querySelector('#next').addEventListener('click', function () {
  questionNumber++
  if (questionNumber >= questions.length) {
    render()
  } else {
    newQuestion()
  }
})

document.querySelector('#again').addEventListener('click', newRound)

// ---------- START ----------
async function start() {
  try {
    phrases = await getAllPhrases()
    newRound()
  } catch (err) {
    console.error(err)
    document.querySelector('#phrase').textContent = 'The quiz got lost in translation. Try refreshing!'
  }
}

start()
