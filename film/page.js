// The page round the film: which chapter's words show, and when the page takes over from the picture.
import { run } from './film.js'

const sections = [...document.querySelectorAll('.ch')], after = document.querySelector('#after'), root = document.documentElement
function follow() {
  const middle = innerHeight / 2
  sections.forEach((s, i) => {
    const r = s.getBoundingClientRect(), off = (r.top + r.height / 2 - middle) / r.height
    s.firstElementChild.classList.toggle('on', Math.abs(off) < 0.36 || (i === 0 && off > 0) || (i === sections.length - 1 && off < 0))
  })
  root.classList.toggle('after', after.getBoundingClientRect().top < 80)
}
addEventListener('scroll', follow, { passive: true })
addEventListener('resize', follow)
follow()
// No film, or the phone took the GPU back: the still picture instead.
const film = document.querySelector('#film'), still = () => root.classList.add('still')
film.addEventListener('webglcontextlost', still)
window.film = run(film, sections, after)
window.film.catch((error) => { console.error(error); still() })
