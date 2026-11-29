// Inspect the real static export, including evidence in inactive tabs.
// Run after `npm run build`; this does not execute the exported application.
import { JSDOM } from 'jsdom'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

const base = 'https://portfolio.example'
const documents = new Map()
const external = new Set()
const failures = []
const getDocument = file => {
  if (!documents.has(file)) documents.set(file, new JSDOM(readFileSync(file, 'utf8')).window.document)
  return documents.get(file)
}
const isInactive = element => !!element.closest('[hidden], details:not([open])')
const report = []
for (const slug of readdirSync('out/case-study').filter(slug => existsSync(`out/case-study/${slug}/index.html`)).sort()) {
  const file = resolve(`out/case-study/${slug}/index.html`)
  const document = getDocument(file)
  const pageFailures = []
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(element => !isInactive(element))
  if (headings.filter(element => element.tagName === 'H1').length !== 1) pageFailures.push('Expected one visible project title')
  for (let index = 1; index < headings.length; index++) {
    if (Number(headings[index].tagName[1]) > Number(headings[index - 1].tagName[1]) + 1) pageFailures.push(`Heading level skips before: ${headings[index].textContent}`)
  }
  const ids = [...document.querySelectorAll('[id]')].map(element => element.id)
  if (new Set(ids).size !== ids.length) pageFailures.push('Duplicate element IDs')
  for (const image of document.querySelectorAll('img')) if (!image.hasAttribute('alt')) pageFailures.push(`Missing image alternative: ${image.getAttribute('src')}`)

  const references = [...document.querySelectorAll('a[href], img[src], source[src], video[poster], image[href]')].flatMap(element => {
    const value = element.getAttribute('href') ?? element.getAttribute('src') ?? element.getAttribute('poster')
    return value ? [{ value, element }] : []
  })
  for (const image of document.querySelectorAll('img[srcset]')) {
    for (const candidate of image.getAttribute('srcset').split(', ')) references.push({ value: candidate.split(' ')[0], element: image })
  }
  for (const { value, element } of references) {
    if (/^(mailto:|tel:|data:)/.test(value)) continue
    const url = new URL(value, `${base}/case-study/${slug}/`)
    if (url.origin !== base) { external.add(url.href); continue }
    const pathname = decodeURIComponent(url.pathname)
    const candidates = [resolve('out', `.${pathname}`), resolve('out', `.${pathname}`, 'index.html'), resolve('public', `.${pathname}`)]
    const target = candidates.find(candidate => existsSync(candidate) && statSync(candidate).isFile())
    // Directory routes are checked by their index rather than treated as files.
    const htmlTarget = candidates.find(candidate => candidate.endsWith('.html') && existsSync(candidate))
    if (!target && !htmlTarget) { pageFailures.push(`Missing local evidence or destination: ${value}`); continue }
    if (element.tagName === 'A' && url.hash.length > 1 && !url.hash.startsWith('#/')) {
      const targetFile = url.pathname === `/case-study/${slug}/` ? file : htmlTarget
      if (targetFile && !getDocument(targetFile).getElementById(decodeURIComponent(url.hash.slice(1)))) pageFailures.push(`Missing anchor: ${value}`)
    }
  }
  report.push({ slug, headings: headings.length, images: document.querySelectorAll('img').length, referenceChecks: references.length, failures: pageFailures })
  failures.push(...pageFailures.map(message => `${slug}: ${message}`))
}
console.log(JSON.stringify({ cases: report, externalLinks: [...external].sort(), failures }, null, 2))
if (failures.length) process.exitCode = 1
