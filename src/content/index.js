// Reading order of the manual. Edit the individual files to change any text.
import foundation from './foundation-class.js'
import rules from './rules.js'
import w1 from './week-1.js'
import w2 from './week-2.js'
import w3 from './week-3.js'
import w4 from './week-4.js'
import w5 from './week-5.js'
import w6 from './week-6.js'
import w7 from './week-7.js'
import w8 from './week-8.js'
import w9 from './week-9.js'
import w10 from './week-10.js'
import w11 from './week-11.js'
import w12 from './week-12.js'
import parting from './parting-shot.js'
import contact from './contact.js'

export const chapters = [foundation, rules, w1, w2, w3, w4, w5, w6, w7, w8, w9, w10, w11, w12, parting, contact]
export const weeks = chapters.filter((c) => c.slug.startsWith('week-'))
export const bySlug = (slug) => chapters.find((c) => c.slug === slug)

// Plain text of each chapter, for search.
const strip = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
export const searchIndex = chapters.map((c) => ({ ...c, text: strip(c.html) }))
