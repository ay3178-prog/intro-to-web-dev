// WHERE I LEARNED THIS (not from class, i taught myself this one):
// - MDN, Using the Web Speech API (the "speech synthesis" part):
//   https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API
// - MDN, SpeechSynthesisUtterance.lang: if you don't set it, the browser uses the page's <html lang>,
//   which is "en" on my site. that's why "Kolay gelsin" came out in English at first.
//   https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/lang
// - MDN, SpeechSynthesisUtterance.voice: you can hand it one of the voices from getVoices()
//   https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/voice
// - MDN, speechSynthesis.getVoices(): the list of voices on the computer. they load a little late,
//   which is why i listen for "voiceschanged" at the bottom
//   https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices
//
// HOW IT WORKS, step by step:
// 1. make an "utterance" = the words you want said
// 2. tell it the language (tr-TR = Turkish from Türkiye)
// 3. look through the computer's voices for one whose language starts with "tr"
// 4. if there is one, use it. if not, the browser falls back to English (still figuring that part out)
// 5. speechSynthesis.speak() says it out loud

// SPEAK: reads a phrase out loud in the right accent
// i use the browser's built in voice (Web Speech API), so there's nothing to download
// the Kolay gelsin card and the before/after page both use this one function

// lang looks like 'tr-TR' or 'hi-IN' (it's in phrases.json for every phrase)
function speak(text, lang) {
  // some browsers just don't have this, so i check first instead of crashing
  if (!('speechSynthesis' in window)) {
    return 'Sorry, your browser can\'t speak yet. Try Chrome or Safari!'
  }

  // stop anything that's still talking so clicks don't pile up
  window.speechSynthesis.cancel()

  const voice = new SpeechSynthesisUtterance(text)
  voice.lang = lang
  voice.rate = 0.85 // a little slower, because that's how i'd want to hear it as a learner

  // try to find a real voice for that language (a Turkish voice for Turkish, etc)
  // the first 2 letters are the language: 'tr-TR' -> 'tr'
  const short = lang.slice(0, 2)
  const voices = window.speechSynthesis.getVoices()
  const match = short ? voices.find((v) => v.lang.toLowerCase().startsWith(short)) : null

  // BUG #2: i was only setting voice.lang, and on my mac it STILL used the american voice.
  // you have to actually hand it the turkish voice you found, not just say the language
  if (match) {
    voice.voice = match
  }

  window.speechSynthesis.speak(voice)

  // ISSUE i ran into: on some laptops there's no Hindi or Turkish voice installed,
  // so it reads the words in an English accent. i can't fix someone's computer,
  // so i just tell them instead of pretending it worked
  if (voices.length > 0 && !match) {
    return 'Your computer doesn\'t have this voice installed, so the accent might sound off.'
  }
  return ''
}

// voices load a second after the page does, so this asks for them early
// (otherwise the very first click sometimes finds zero voices)
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices()
  window.speechSynthesis.addEventListener('voiceschanged', () => window.speechSynthesis.getVoices())
}

// BEFORE (my first try, kept for the before/after demo page):
// i didn't tell the browser what language the phrase was, so it used the default English voice
// and read "Kolay gelsin" like it was English words. it sounded so wrong lol
function speakBefore(text) {
  if (!('speechSynthesis' in window)) return 'Sorry, your browser can\'t speak yet.'
  window.speechSynthesis.cancel()
  const voice = new SpeechSynthesisUtterance(text)
  voice.lang = 'en-US' // what it fell back to before i set the language
  window.speechSynthesis.speak(voice)
  return ''
}
