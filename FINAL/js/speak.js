// SPEAK: reads a phrase out loud in the right accent
// i use the browser's built in voice (Web Speech API), so there's nothing to download
// home page, phrasebook and quiz all use this one function so i only had to write it once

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
  const match = voices.find((v) => v.lang.toLowerCase().startsWith(short))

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
