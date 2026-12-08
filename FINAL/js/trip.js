// WHERE I LEARNED THIS:
// - pickRandom + randomBetween: week 9
//   https://github.com/Kadee80/WebDevF26/blob/main/Week09/Week9_2/Math_Random_Content/README.md
// - state + render() + the steppers with limits: week 10
//   https://github.com/Kadee80/WebDevF26/blob/main/Week10/Week10_1/DOM_Events_Listeners/README.md
// - the trips as objects with a method, saved in local storage: week 12
//   https://github.com/Kadee80/WebDevF26/blob/main/Week12/JS_Objects/README.md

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
  const tripLength = isLongTrip ? 'long stay' : 'quick getaway'
  const directWord = trip.hasDirectFlight ? 'Yes' : 'No'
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
  // the city, language and kind of trip go first (template literals, week 9)
  let detailsHTML = `
    <li>City: ${trip.city}</li>
    <li>Language: ${trip.language}</li>
    <li>Trip: ${trip.tripType}, ${nights} ${nightWord} (${tripLength})</li>
    <li>Travelers: ${travelers} ${travelerWord}</li>
    <li>Direct flight from New York: ${directWord}</li>`
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    detailsHTML += `<li>${key}: ${trip.details[key]}</li>`
  }
  document.querySelector('#details').innerHTML = detailsHTML

  // the phrases are pulled from the Gallery of Phrases for this trip's language
  // (so if someone adds a Turkish phrase in the gallery, it shows up on Istanbul trips too)
  document.querySelector('#phrases-heading').textContent = 'Phrases from Gallery'
  const list = document.querySelector('#phrases')
  list.innerHTML = ''
  let count = 0
  for (let i = 0; i < galleryPhrases.length; i++) {
    const p = galleryPhrases[i]
    if (p.language === trip.language) {
      const li = document.createElement('li')
      if (count % 2 === 0) li.classList.add('even') // the % stripes from week 9
      // textContent so phrases people typed show up as plain text
      li.textContent = `${p.phrase} (${p.meaning})`
      list.appendChild(li)
      count++
    }
  }
  if (count === 0) list.innerHTML = '<li>loading phrases...</li>' // shows until the phrases arrive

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
// fix: if it picks the trip that's already showing, take the next one in the list instead.
// % makes it wrap around, so after the last trip it goes back to the first (week 9)
function pickNewTrip() {
  let i = randomBetween(0, trips.length - 1)
  if (trips[i] === trip) {
    i = (i + 1) % trips.length
  }
  return trips[i]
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

// ---------- start: use the saved trip if there is one ----------
const savedTrip = loadTrip()
if (savedTrip) {
  trip = savedTrip
} else {
  trip = pickRandom(trips)
}
render()

// the phrases arrive after the page loads (week 13), so i draw again once they're here
async function loadPhrases() {
  try {
    galleryPhrases = await getAllPhrases()
    render()
  } catch (err) {
    console.error(err)
    document.querySelector('#phrases').innerHTML = '<li>The phrases got lost in translation.</li>'
  }
}

loadPhrases()
