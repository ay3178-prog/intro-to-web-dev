// TRIP PLANNING CALCULATOR JS
// this started as my week 9 homework, got buttons in week 10 and objects in week 12.
// for the final i moved it into the site, and the phrases now come from the Gallery of Phrases

// ---------- helper functions ----------
function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)]
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// ---------- my data: an array of trip objects ----------
const trips = [
  {
    city: 'Istanbul',
    language: 'Turkish',
    tripType: 'music trip',
    pricePerNight: 95.5,
    flightPrice: 780,
    hasDirectFlight: true,
    details: { Country: 'Türkiye', Currency: 'Turkish lira', 'Best time to go': 'Spring or fall' },
  },
  {
    city: 'Madrid',
    language: 'Spanish',
    tripType: 'food tour',
    pricePerNight: 142,
    flightPrice: 620,
    hasDirectFlight: true,
    details: { Country: 'Spain', Currency: 'Euro', 'Best time to go': 'Spring' },
  },
  {
    city: 'Jaipur',
    language: 'Hindi',
    tripType: 'culture trip',
    pricePerNight: 68.25,
    flightPrice: 1150,
    hasDirectFlight: false,
    details: { Country: 'India', Currency: 'Indian rupee', 'Best time to go': 'October to March' },
  },
  {
    city: 'Rome',
    language: 'Italian',
    tripType: 'study trip',
    pricePerNight: 165.75,
    flightPrice: 690,
    hasDirectFlight: true,
    details: { Country: 'Italy', Currency: 'Euro', 'Best time to go': 'April to June' },
  },
  {
    city: 'Mexico City',
    language: 'Spanish',
    tripType: 'food tour',
    pricePerNight: 88,
    flightPrice: 410,
    hasDirectFlight: true,
    details: { Country: 'Mexico', Currency: 'Mexican peso', 'Best time to go': 'March to May' },
  },
]

// method: every trip gets totalCost(), which uses this
for (let i = 0; i < trips.length; i++) {
  trips[i].totalCost = function (nights, travelers) {
    return this.pricePerNight * nights + this.flightPrice * travelers
  }
}

// ---------- things that never change (const) ----------
const budget = 1500
const MIN_NIGHTS = 1
const MAX_NIGHTS = 14
const MIN_TRAVELERS = 1
const MAX_TRAVELERS = 6
const STORAGE_KEY = 'savedTrip'

// ---------- STATE: everything that can change (let) ----------
let trip
let nights = randomBetween(2, 9)
let travelers = randomBetween(1, 4)
let name = ''
let galleryPhrases = [] // the gallery phrases, empty until they arrive

// ---------- local storage ----------
function saveTrip() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trip))
}

// looks for a saved trip; returns the matching trip from my array, or null
function loadTrip() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    const saved = JSON.parse(raw)
    for (let i = 0; i < trips.length; i++) {
      if (trips[i].city === saved.city) {
        return trips[i]
      }
    }
  }
  return null
}

// ---------- render(): draws the whole page from state ----------
function render() {
  // real arithmetic (totalCost is the method, using this)
  const hotelTotal = nights * trip.pricePerNight
  const flightTotal = trip.flightPrice * travelers
  const totalCost = trip.totalCost(nights, travelers)
  const perPerson = totalCost / travelers

  // booleans from comparisons
  const isOverBudget = perPerson > budget
  const isLongTrip = nights >= 7

  // ternaries for values
  const travelerWord = travelers === 1 ? 'traveler' : 'travelers'
  const nightWord = nights === 1 ? 'night' : 'nights'
  const tripLength = isLongTrip ? 'a long stay' : 'a quick getaway'
  const directWord = trip.hasDirectFlight ? 'Yes' : 'No'
  // if you typed your name, the sentence starts with it
  const who = name.trim() === '' ? '' : `${name.trim()}: `

  // template literal
  const sentence = `${who}${travelers} ${travelerWord} going to ${trip.city} for ${nights} ${nightWord} on a ${trip.tripType} to practice ${trip.language}. That is ${tripLength}!`

  // if / else if / else
  let message
  if (isOverBudget) {
    message = `Over budget by $${(perPerson - budget).toFixed(2)} each. Maybe fewer nights?`
  } else if (perPerson > budget * 0.75) {
    message = 'Tight, but doable. Pack snacks!'
  } else {
    message = 'Great deal! Book it before the price changes.'
  }

  // put it all on the page
  document.querySelector('#sentence').textContent = sentence
  document.querySelector('#nights-count').textContent = nights
  document.querySelector('#travelers-count').textContent = travelers
  document.querySelector('#cost-heading').textContent = 'the cost'
  // the cost is a little receipt now instead of one long line
  document.querySelector('#breakdown').innerHTML = `
    <li><span>Hotel: ${nights} ${nightWord} x $${trip.pricePerNight.toFixed(2)}</span><span>$${hotelTotal.toFixed(2)}</span></li>
    <li><span>Flights: ${travelers} x $${trip.flightPrice.toFixed(2)}</span><span>$${flightTotal.toFixed(2)}</span></li>
    <li class="total"><span>Total</span><span>$${totalCost.toFixed(2)}</span></li>`
  document.querySelector('#per-person').textContent =
    `Per person: $${perPerson.toFixed(2)} (budget is $${budget.toFixed(2)})`
  document.querySelector('#message').textContent = message

  // details: loop over Object.keys, so adding a key adds a row
  document.querySelector('#details-heading').textContent = 'the details'
  const keys = Object.keys(trip.details)
  let detailsHTML = `<li>Direct flight from New York: ${directWord}</li>`
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    detailsHTML += `<li>${key}: ${trip.details[key]}</li>`
  }
  document.querySelector('#details').innerHTML = detailsHTML

  // the phrases are pulled from the Gallery of Phrases for this trip's language
  // (so if someone adds a Turkish phrase in the gallery, it shows up on Istanbul trips too)
  document.querySelector('#phrases-heading').textContent = 'Phrases from Gallery'
  const tripPhrases = galleryPhrases.filter((p) => p.language === trip.language)
  let listHTML = ''
  for (let i = 0; i < tripPhrases.length; i++) {
    const rowClass = i % 2 === 0 ? 'even' : '' // the % stripes from week 9
    listHTML += `<li class="${rowClass}">${escapeHTML(tripPhrases[i].phrase)} <span>(${escapeHTML(tripPhrases[i].meaning)})</span></li>`
  }
  document.querySelector('#phrases').innerHTML =
    listHTML || '<li>loading phrases...</li>' // shows until the gallery phrases arrive

  // guards: disable buttons at the limits
  document.querySelector('#nights-minus').disabled = nights <= MIN_NIGHTS
  document.querySelector('#nights-plus').disabled = nights >= MAX_NIGHTS
  document.querySelector('#travelers-minus').disabled = travelers <= MIN_TRAVELERS
  document.querySelector('#travelers-plus').disabled = travelers >= MAX_TRAVELERS
}

// ---------- controls: change state, then render() ----------
document.querySelector('#nights-minus').addEventListener('click', function () {
  if (nights > MIN_NIGHTS) nights--
  render()
})

document.querySelector('#nights-plus').addEventListener('click', function () {
  if (nights < MAX_NIGHTS) nights++
  render()
})

document.querySelector('#travelers-minus').addEventListener('click', function () {
  if (travelers > MIN_TRAVELERS) travelers--
  render()
})

document.querySelector('#travelers-plus').addEventListener('click', function () {
  if (travelers < MAX_TRAVELERS) travelers++
  render()
})

// PROBLEM i ran into: with only 5 trips, "New random trip" kept giving me the SAME city again
// (1 in 5 chance every click), so it looked like the button was broken.
// fix: keep picking until it's a different trip than the one on the screen
function pickNewTrip() {
  let next = pickRandom(trips)
  while (next === trip) {
    next = pickRandom(trips)
  }
  return next
}

// roll a new trip, then save it
document.querySelector('#new-trip').addEventListener('click', function () {
  trip = pickNewTrip()
  saveTrip()
  render()
})

// clear the saved trip and start fresh
document.querySelector('#clear-trip').addEventListener('click', function () {
  localStorage.removeItem(STORAGE_KEY)
  trip = pickNewTrip()
  render()
})

// input listener: updates as you type
document.querySelector('#name-input').addEventListener('input', function (event) {
  name = event.target.value
  render()
})

// ---------- start: use the saved trip if there is one ----------
const savedTrip = loadTrip()
if (savedTrip) {
  trip = savedTrip
} else {
  trip = pickRandom(trips)
}
render()

// the phrases arrive after the page loads (week 13), so i draw again once they're here
getAllPhrases()
  .then((list) => {
    galleryPhrases = list
    render()
  })
  .catch((err) => {
    console.error(err)
    document.querySelector('#phrases').innerHTML = '<li>The phrases got lost in translation.</li>'
  })
