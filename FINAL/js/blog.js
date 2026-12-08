// BLOG PAGE JS: smooth jump links (ScrollTo), stories fade in (ScrollTrigger), and a scrollspy
//
// WHERE I LEARNED THIS:
// - smooth jump links + the offsetY for a sticky header: week 14, ScrollTo
//   https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP_ScrollTo/README.md
// - stories fading in + the scrollspy: week 14, ScrollTrigger
//   https://github.com/Kadee80/WebDevF26/blob/main/Week14/GSAP_ScrollTrigger/README.md

// the prof said write this even with script tags, because if a plugin doesn't load it breaks loudly
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger)

// ---------- 1. SMOOTH JUMP LINKS (ScrollTo) ----------
// midterm: the links JUMPED and you couldn't tell which way you went
// final: the page glides. each link has data-target="#turkish" etc, like the elevator example in class
// offsetY: 80 stops the scroll a little early so my sticky header doesn't cover the story
const jumpLinks = document.querySelectorAll('.jump-links a')

jumpLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault() // stop the normal instant jump
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: this.dataset.target, offsetY: 80 },
      ease: 'power2.inOut',
    })
  })
})

// ---------- 2. STORIES FADE IN (ScrollTrigger) ----------
// each story fades in when its top reaches 80% down the screen.
// PROBLEM i ran into: when the stories also slid up 40px, the jump links stopped in the wrong spot,
// because the story wasn't in its real place yet when ScrollTo measured it.
// fix: fade only (no sliding), so the story is always where ScrollTo thinks it is
gsap.utils.toArray('.reveal').forEach(function (story) {
  gsap.from(story, {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: story,
      start: 'top 80%',
      // play on the way down and stay. stories disappearing when you scroll back up felt annoying
      toggleActions: 'play none none none',
    },
  })
})

// ---------- 3. SCROLLSPY ----------
// no animation on purpose, it just lights up the language you're reading in the rust band
gsap.utils.toArray('.post[id]').forEach(function (story) {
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

// my photos are big, so the page gets taller after they load. this tells ScrollTrigger to measure again
window.addEventListener('load', () => ScrollTrigger.refresh())

/* RESTRAINT: what i decided NOT to animate, and why
   - only the 4 stories fade in. not the rust banner, the headings, or the quotes,
     because animating every piece would make reading slow.
   - the photos already zoom on hover from my midterm css, so i left them alone. */
