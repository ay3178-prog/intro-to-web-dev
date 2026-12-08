// BLOG PAGE JS: smooth jump links (ScrollTo), stories fade in (ScrollTrigger), and a scrollspy

// with plain script tags the plugins register themselves, but the prof said write it anyway
// because if a plugin file doesn't load, this line breaks loudly and tells me why
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger)

// if someone asked their computer for less motion, i respect that
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// my header is sticky, so i stop the scroll a little early or the header covers the title
function headerHeight() {
  return document.querySelector('.site-header').offsetHeight + 16
}

// ---------- 1. SMOOTH JUMP LINKS (ScrollTo) ----------
// midterm: the links JUMPED and you couldn't tell which way you went
// final: the page glides, so your eye follows it
// i give GSAP the selector (like '#turkish') instead of saving pixel positions,
// because saved positions go wrong if you reload halfway down the page (the elevator bug from class!)
const jumpLinks = document.querySelectorAll('.jump-links a, .has-dropdown ul a[href^="blog.html#"]')

// BUG i ran into: clicking Turkish stopped about 40px too high, under the header.
// why: the story hadn't faded in yet, so it was still pushed down 40px by my reveal animation.
// GSAP measured it in the wrong spot, then the story slid up into place after.
// fix: offsetTop ignores animations (transforms), so i add up offsetTop to get where the story REALLY lives
function realTop(element) {
  let top = 0
  while (element) {
    top += element.offsetTop
    element = element.offsetParent // keep adding until we reach the top of the page
  }
  return top
}

jumpLinks.forEach((link) => {
  link.addEventListener('click', function (event) {
    // '#turkish' from the jump links, or 'blog.html#turkish' from the dropdown -> both become '#turkish'
    const target = '#' + this.getAttribute('href').split('#')[1]
    const story = document.querySelector(target)
    if (!story) return // if it's not a real story, let the link work normally
    event.preventDefault() // stop the normal instant jump

    gsap.to(window, {
      duration: reduceMotion ? 0 : 1, // reduced motion = just go there, no glide
      scrollTo: realTop(story) - headerHeight(),
      ease: 'power2.inOut',
    })

    // keeps the #turkish in the url so you can still copy a link to one story
    history.pushState(null, '', target)
  })
})

// ---------- 2. STORIES FADE IN (ScrollTrigger) ----------
// the scrollbar is the playhead: each story rises in when its top hits 80% down the screen
if (!reduceMotion) {
  gsap.utils.toArray('.reveal').forEach((story) => {
    gsap.from(story, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: story,
        start: 'top 80%',
        // play on the way down, and stay there. i tried 'reverse' at the end
        // but stories disappearing when you scroll back up felt annoying for a blog you read
        toggleActions: 'play none none none',
      },
    })
  })
}

// ---------- 3. SCROLLSPY ----------
// no animation here on purpose, it just lights up the language you're reading in the rust band
gsap.utils.toArray('.post[id]').forEach((story) => {
  const link = document.querySelector(`.jump-links a[data-spy-link="${story.id}"]`)
  if (!link) return

  ScrollTrigger.create({
    trigger: story,
    start: 'top center',
    end: 'bottom center',
    onToggle: (self) => {
      link.classList.toggle('is-active', self.isActive)
    },
  })
})

// my photos are big, so the page gets taller after they load.
// ScrollTrigger measured before that, so i tell it to measure again
window.addEventListener('load', () => ScrollTrigger.refresh())

/* RESTRAINT: what i decided NOT to animate, and why
   - only the 4 stories fade in. not the rust banner, the headings, or the quotes,
     because animating every piece would make reading the story feel slow.
   - the photos already zoom on hover from my midterm css, so i left them alone.
   - no markers left on (i used markers: true while i was testing the start position). */
