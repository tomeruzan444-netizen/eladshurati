/**
 * Step 4 — Generate the static site.
 *
 * Reads content/*.json (migrated 1:1) and writes site/ with the same URL shape
 * the live site uses, so nothing about the address of a page changes.
 */
import { readFile, writeFile, mkdir, cp, rm, readdir, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import path from 'node:path'
import {
  site, indexable, esc, head, header, footer, renderBlock, renderFlow, renderFaq, renderCard,
  crumbs, ctaSection, hrefFor, rewriteHtml, slugify, responsiveImage, preloadImage, icons, social, arrowChip,
  altFor, byline,
} from './lib/render.mjs'
import {
  clientPath, clientPage, clientsIndexPage, clientSeo, clientsIndexSeo,
} from './lib/clients.mjs'
import { applyCorrections } from './lib/corrections.mjs'
import { labels, related as relatedMap, sectors, checkLinks, applyInText, pathOf } from './lib/internal-links.mjs'
import { testimonials, clips } from './lib/testimonials.mjs'
import { press } from './lib/press.mjs'
import { reviews, reviewBadge } from './lib/reviews.mjs'
import { minifyCss, minifyHtml } from './lib/minify.mjs'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'site')
const read = async (f) => JSON.parse(await readFile(path.join(ROOT, 'content', f), 'utf8'))
const RAW = process.env.RAW === '1'   // skip minification when debugging output

// How many H2 links the sticky rail shows. Any cap can silently drop a real
// section's link, which has happened twice, so `railTruncated` collects the
// pages that hit it and the build prints them at the end.
const RAIL_MAX = 16
const railTruncated = []

/* ---------------------------------------------------------------- helpers */

/*
 * Flatten HTML to the text a reader sees.
 *
 * Block elements end a line, so they leave a space behind. Inline elements do
 * not — a link inside a sentence contributes nothing of its own. Replacing
 * every tag with a space, which this used to do, published "לייעוץ" as
 * "ל ייעוץ" and put a space before the comma that followed the link.
 */
const stripTags = (h = '') =>
  h
    .replace(/<[/]?(p|div|br|li|ul|ol|h[1-6]|tr|td|th|section|article|blockquote)(?=[ />])[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** site path -> output file */
function outFile(p) {
  const clean = p.replace(/^\/|\/$/g, '')
  return clean ? path.join(OUT, clean, 'index.html') : path.join(OUT, 'index.html')
}

const byPath = (pages) => Object.fromEntries(pages.map((p) => [p.seo.path, p]))

/** PNG intrinsic size straight from the IHDR chunk, so the hero reserves the right box. */
async function pngSize(file) {
  const buf = await readFile(file)
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
}

/**
 * Intrinsic size of a press logo, so the strip reserves its space instead of
 * reflowing as each one loads. PNGs carry it in the IHDR; an SVG has to be
 * read, and viewBox is the reliable field - width/height are often absent or
 * in units that mean nothing here.
 */
async function logoSize(file) {
  if (file.endsWith('.png')) return pngSize(file)
  const svg = await readFile(file, 'utf8')
  const vb = svg.match(/viewBox="[\d.\-\s]*?([\d.]+)[\s,]+([\d.]+)"/)
  if (vb) return { width: Number(vb[1]), height: Number(vb[2]) }
  const w = svg.match(/\bwidth="([\d.]+)/)
  const h = svg.match(/\bheight="([\d.]+)/)
  return w && h ? { width: Number(w[1]), height: Number(h[1]) } : null
}

/* ------------------------------------------------------------------- home */

function homePage(page, ctx) {
  const b = page.blocks
  const at = (i) => b[i] || {}
  const headings = b.filter((x) => x.type === 'heading')

  // Hero — the live page carries two H1s; the brand-name one becomes a kicker
  // so the page keeps every word but ends up with a single H1.
  const kicker = at(0).text
  const title = at(1).text
  const sub = at(2).text
  const heroCta = b.find((x) => x.type === 'button')

  // The six "client" logos on the live page are the theme's placeholder brands
  // (Adlero, NIMON, LORTU, xorit, Remark, ALPHA), not real clients — dropped at
  // Tomer's request. They stay in content/pages.json, so putting a genuine
  // logo strip back is a template change, not a re-migration.
  const intro = b.slice(5, 8).filter((x) => x.type === 'richtext' || x.type === 'heading')
  const promiseHead = at(8)
  const promiseList = b.find((x) => x.type === 'iconlist')
  const servicesHead = at(10)
  const serviceCards = b.slice(11, 15).filter((x) => x.type === 'card')
  const beliefs = b.slice(15, 18).filter((x) => x.type === 'heading')
  const moreHead = at(18)
  const moreCards = b.slice(19, 23).filter((x) => x.type === 'card')
  const closingHead = headings.find((h) => h.text?.includes('למנף'))
  const form = b.find((x) => x.type === 'form')
  // Questions added through faqBlocks in lib/corrections.mjs, appended after
  // the captured blocks together with their heading. 18.12.2026.
  const faqIdx = b.findIndex((x) => x.type === 'faq')
  const faq = faqIdx > -1 ? b[faqIdx] : null
  const faqHead = faq && b[faqIdx - 1]?.type === 'heading' ? b[faqIdx - 1] : null

  return `
    <main id="main">
      <section class="hero">
        <svg class="hero__ribbons" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="wedge" x1="0" y1="0" x2="0.35" y2="1">
              <stop offset="0" stop-color="#AE5DFF"/>
              <stop offset="1" stop-color="#2B0038"/>
            </linearGradient>
          </defs>
          <path class="ribbon" d="M40 100 L74 0 L100 0 L100 100 Z" fill="url(#wedge)"/>
        </svg>
        <svg class="hero__hairlines" viewBox="0 0 200 200" preserveAspectRatio="xMaxYMin meet" aria-hidden="true" focusable="false">
          <g stroke="#2B0038" stroke-opacity=".18" stroke-width="1">
            <path d="M150 14 V96"/><path d="M158 14 V96"/><path d="M166 14 V96"/>
            <path d="M174 14 V96"/><path d="M182 14 V96"/><path d="M190 14 V96"/>
          </g>
        </svg>
        <div class="container hero__grid">
          <div class="hero__copy hero-intro">
            ${ctx.reviewBadge
              ? `<div class="hero__top" style="--i:0"><p class="hero__eyebrow">${esc(kicker)}${icons.arrowDown}</p>${ctx.reviewBadge}</div>`
              : `<p class="hero__eyebrow" style="--i:0">${esc(kicker)}${icons.arrowDown}</p>`}
            <h1 class="hero__title" data-split-lines style="--i:1">${esc(title)}</h1>
            ${sub ? `<p class="hero__lead" style="--i:2">${esc(sub)}</p>` : ''}
            <div class="hero__actions" style="--i:3">
              <a class="btn btn--primary" href="/צרו-קשר/">${esc(heroCta?.text || 'לשיחת ייעוץ חינם')} ${icons.arrow.replace('<svg', '<svg class="btn__arrow" width="18" height="18"')}</a>
              <a class="btn btn--ghost" href="#services">השירותים שלי</a>
            </div>
          </div>
          <figure class="hero__figure reveal reveal--near is-in">
            ${responsiveImage('/assets/brand/portrait-cutout.png', {
              alt: 'אלעד שורתי, יועץ עסקי ודיגיטלי',
              sizes: '(max-width: 900px) 84vw, 520px',
              className: 'hero__portrait',
              priority: true,
              derivatives: ctx.derivatives,
            })}
            <img class="hero__spark" src="/assets/brand/mark-duotone.svg" alt="" aria-hidden="true" width="62" height="59">
          </figure>
        </div>
        <div class="hero__strip">
            <ul>
              <li>${icons.chart}<span>שיווק דיגיטלי <br> ממוקד תוצאות</span></li>
              <li>${icons.target}<span>ייעוץ <br> עסקי</span></li>
              <li>${icons.growth}<span>אסטרטגיית <br> צמיחה</span></li>
            </ul>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="sec-head reveal">
            <span class="eyebrow">למה אני</span>
            <h2>${esc(at(5).text || 'צמיחה, יעילות ורווחיות')}</h2>
          </div>
          <div class="grid grid--2 reveal" style="margin-block-start:2.25rem">
            <div class="prose">${intro.filter((x) => x.type === 'richtext').map((x) => rewriteHtml(x.html, ctx.manifest)).join('')}</div>
            <div class="card" style="gap:1.25rem">
              <h3 class="card__title">${esc(promiseHead.text || '')}</h3>
              ${promiseList ? `<ul class="linklist" style="grid-template-columns:1fr">${promiseList.items
                .map((i) => `<li><a>${esc(i.text)}</a></li>`).join('')}</ul>` : ''}
            </div>
          </div>
        </div>
      </section>

      ${serviceCards.length ? `<section class="section section--mist" id="services">
        <div class="container">
          <div class="sec-head sec-head--center reveal">
            <span class="eyebrow">השירותים שלי</span>
            <h2>${esc(servicesHead.text || '')}</h2>
          </div>
          <div class="grid grid--4" data-stagger="80" style="margin-block-start:2.75rem">
            ${serviceCards.map((c, i) => renderCard(c, { ...ctx, index: i, reveal: true })).join('\n            ')}
          </div>
        </div>
      </section>` : ''}

      ${ctx.sectorLinks()}

      ${ctx.work()}

      ${beliefs.length ? `<section class="section">
        <div class="container">
          <div class="panel panel--statement reveal reveal--soft">
            ${beliefs[2] ? `<span class="eyebrow eyebrow--on-dark">${esc(beliefs[2].text)}</span>` : ''}
            <h2>${esc(beliefs[0]?.text || '')}</h2>
            ${beliefs[1] ? `<p class="panel__lead">${esc(beliefs[1].text)}</p>` : ''}
          </div>
        </div>
      </section>` : ''}

      ${moreCards.length ? `<section class="section">
        <div class="container">
          <div class="sec-head reveal">
            <span class="eyebrow">עוד בתחום</span>
            <h2>${esc(moreHead.text || '')}</h2>
          </div>
          <div class="grid grid--2" data-stagger="90" style="margin-block-start:2.25rem">
            ${moreCards.map((c, i) => renderCard(c, { ...ctx, index: i + 4, reveal: true })).join('\n            ')}
          </div>
        </div>
      </section>` : ''}

      ${ctx.latestPosts()}

      ${ctx.press || ''}

      ${ctx.reviews || ''}

      ${faq ? `<section class="section" id="faq">
        <div class="container">
          <div class="sec-head reveal">
            <span class="eyebrow">שאלות נפוצות</span>
            <h2>${esc(faqHead?.text || 'שאלות ותשובות')}</h2>
          </div>
          <div class="faq-wrap home-faq reveal" style="margin-block-start:2.25rem">${renderFaq(faq)}</div>
        </div>
      </section>` : ''}

      <section class="section section--mist" id="contact">
        <div class="container contact-grid">
          <div>
            <span class="eyebrow">בואו נעבוד יחד</span>
            <h2 style="margin-block-start:1.1rem">${esc(closingHead?.text || 'זה הזמן למנף את העסק שלכם')}</h2>
            ${ctx.contactList()}
          </div>
          ${ctx.formCard(form)}
        </div>
      </section>
    </main>`
}

/* ---------------------------------------------------------------- landing */

function landingPage(page, ctx) {
  const b = [...page.blocks]
  const h1 = b.find((x) => x.type === 'heading' && x.level === 1)
  if (h1) b.splice(b.indexOf(h1), 1)

  // First paragraph doubles as the page lead.
  const leadIdx = b.findIndex((x) => x.type === 'richtext')
  let lead = ''
  if (leadIdx > -1 && leadIdx < 3) {
    lead = stripTags(b[leadIdx].html)
    if (lead.length > 40) b.splice(leadIdx, 1)
    else lead = ''
  }

  const body = b.filter((x) => x.type !== 'template' && x.type !== 'postlist' && x.type !== 'form')
  const form = page.blocks.find((x) => x.type === 'form')

  return `
    <div class="progress" aria-hidden="true"></div>
    <main id="main">
      <section class="page-hero">
        <div class="container page-hero__inner">
          ${crumbs([{ label: 'עמוד הבית', href: '/' }, { label: h1?.text || page.seo.title }])}
          <h1>${esc(h1?.text || page.seo.title)}</h1>
          ${lead ? `<p class="page-hero__lead">${esc(lead)}</p>` : ''}
          ${page.noByline ? '' : byline()}
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="article">
            <div class="article__main">${renderFlow(body, ctx)}</div>
            ${ctx.rail(body, Boolean(form))}
          </div>
        </div>
      </section>

      ${ctx.relatedLinks(page)}

      ${form ? `<section class="section section--mist" id="contact">
        <div class="container contact-grid">
          <div>
            <span class="eyebrow">בואו נדבר</span>
            <h2 style="margin-block-start:1.1rem">נשמח לשמוע על העסק שלכם</h2>
            ${ctx.contactList()}
          </div>
          ${ctx.formCard(form)}
        </div>
      </section>` : ctaSection(page.cta)}
    </main>`
}

/* ---------------------------------------------------------------- contact */

/*
 * The contact page gets its own layout. Everywhere else the form belongs at
 * the end — you read the page, then you convert. Here the form IS the page:
 * the CTA that sends people here says "לשיחת ייעוץ חינם", so landing them
 * above a wall of text with the form somewhere below the fold breaks the
 * promise the button just made.
 *
 * Same blocks, same words, different order.
 */
function contactPage(page, ctx) {
  const b = [...page.blocks]
  const h1 = b.find((x) => x.type === 'heading' && x.level === 1)
  const eyebrow = b.find((x) => x.type === 'heading' && x.level === 6)
  const sub = b.find((x) => x.type === 'heading' && x.level === 2)
  const rich = b.find((x) => x.type === 'richtext')
  const form = b.find((x) => x.type === 'form')
  const lead = rich ? stripTags(rich.html) : ''

  const used = new Set([h1, eyebrow, sub, rich, form].filter(Boolean))
  const rest = b.filter(
    (x) => !used.has(x) && x.type !== 'template' && x.type !== 'postlist'
  )

  return `
    <div class="progress" aria-hidden="true"></div>
    <main id="main">
      <section class="page-hero page-hero--contact" id="contact">
        <div class="container contact-hero">
          <div class="contact-hero__copy">
            ${crumbs([{ label: 'עמוד הבית', href: '/' }, { label: h1?.text || page.seo.title }])}
            ${eyebrow ? `<span class="eyebrow">${esc(eyebrow.text)}</span>` : ''}
            <h1>${esc(h1?.text || page.seo.title)}</h1>
            ${lead ? `<p class="page-hero__lead">${esc(lead)}</p>` : ''}
            ${sub ? `<h2 class="contact-hero__sub">${esc(sub.text)}</h2>` : ''}
            ${ctx.contactList()}
          </div>
          <div class="contact-hero__form">
            ${form ? ctx.formCard(form) : ''}
          </div>
        </div>
      </section>

      ${rest.length ? `<section class="section">
        <div class="container">
          <div class="article"><div class="article__main">${renderFlow(rest, ctx)}</div></div>
        </div>
      </section>` : ''}

      ${ctx.relatedLinks(page)}
    </main>`
}

/* ------------------------------------------------------------------- post */

function postPage(page, ctx) {
  const b = [...page.blocks]
  const h1 = b.find((x) => x.type === 'heading' && x.level === 1)
  if (h1) b.splice(b.indexOf(h1), 1)
  // The blog template repeats the title as an H2 right below the H1.
  const dupe = b.findIndex((x) => x.type === 'heading' && x.text === h1?.text)
  if (dupe > -1) b.splice(dupe, 1)
  // …and prefixes every post with a bare "בלוג" label, which the breadcrumb covers.
  if (b[0]?.type === 'heading' && /^בלוג$/.test((b[0].text || '').trim())) b.shift()
  const body = b.filter((x) => x.type !== 'template' && x.type !== 'postlist')

  const date = page.lastmod ? new Date(page.lastmod) : null
  const dateStr = date
    ? date.toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric' })
    : ''

  return `
    <div class="progress" aria-hidden="true"></div>
    <main id="main">
      <section class="page-hero">
        <div class="container container--narrow page-hero__inner">
          ${crumbs([
            { label: 'עמוד הבית', href: '/' },
            { label: 'בלוג עסקי', href: '/category/בלוג-עסקי-מקצועי/' },
            { label: h1?.text || page.seo.title },
          ])}
          <h1>${esc(h1?.text || page.seo.title)}</h1>
          ${dateStr ? `<p class="post-card__meta"><time datetime="${esc(page.lastmod)}">${esc(dateStr)}</time></p>` : ''}
          ${byline()}
        </div>
      </section>
      <article class="section">
        <div class="container container--narrow">
          ${renderFlow(body, ctx)}
        </div>
      </article>
      ${ctx.relatedLinks(page)}
      ${ctx.latestPosts('עוד מהבלוג')}
      ${ctaSection(page.cta)}
    </main>`
}

/* ---------------------------------------------------------------- archive */

function archivePage(page, ctx) {
  const h1 = page.blocks.find((x) => x.type === 'heading' && x.level === 1)
  return `
    <div class="progress" aria-hidden="true"></div>
    <main id="main">
      <section class="page-hero">
        <div class="container page-hero__inner">
          ${crumbs([{ label: 'עמוד הבית', href: '/' }, { label: h1?.text || page.seo.title }])}
          <h1>${esc(h1?.text || 'בלוג עסקי - מקצועי')}</h1>
          ${page.seo.description ? `<p class="page-hero__lead">${esc(page.seo.description)}</p>` : ''}
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="grid grid--3" data-stagger="70">${ctx.postCards(99)}</div>
        </div>
      </section>
      ${ctaSection()}
    </main>`
}

/* ------------------------------------------------------------------ build */

/**
 * Two gaps in the captured metadata, filled only where they are empty.
 *
 * BreadcrumbList: the breadcrumb is on screen on every page, and 62 pages did
 * not say so in the schema. Same trail as the visible one.
 * og:image: 25 pages shared to WhatsApp or Facebook with no picture. They get
 * the first picture in the page's own body, or Elad's photo. 31.12.2026.
 */
function completeSeo(pages) {
  const FALLBACK = `${site.origin}/assets/images/2025/01/${encodeURIComponent('אלעד')}.jpg`
  const abs = (src) => (/^https?:/.test(src) ? src : site.origin + encodeURI(decodeURI(src)))
  for (const p of pages) {
    const { seo } = p
    if (seo.og && !seo.og.image) {
      const img = (p.blocks || []).find((b) => b.type === 'image' && b.src && !/gstatic|\.svg/.test(b.src))
      seo.og.image = img && seo.path !== '/' ? abs(img.src) : FALLBACK
      if (seo.twitter && !seo.twitter.image) seo.twitter.image = seo.og.image
    }
    if (seo.path === '/' || JSON.stringify(seo.jsonld || []).includes('"BreadcrumbList"')) continue
    const h1 = p.blocks?.find((b) => b.type === 'heading' && b.level === 1)?.text || seo.title
    const trail = [{ name: 'עמוד הבית', item: `${site.origin}/` }]
    if (p.type === 'post') trail.push({ name: 'בלוג עסקי', item: `${site.origin}${encodeURI('/category/בלוג-עסקי-מקצועי/')}` })
    trail.push({ name: stripTags(h1), item: seo.url })
    seo.jsonld = [
      ...(seo.jsonld || []),
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
      },
    ]
  }
}

const main = async () => {
  // The capture stays untouched on disk; the fixes are a named, counted layer
  // on top of it — see lib/corrections.mjs.
  const captured = await read('pages.json')
  const { pages, report: fixReport } = applyCorrections(captured)

  /**
   * FAQPage structured data for migrated pages that show a FAQ.
   *
   * Authored pages have had this since the beginning (lib/authored.mjs), but a
   * migrated page displayed its questions to readers and said nothing about
   * them to a crawler. scripts/audit-seo.mjs has been reporting the gap as
   * `faqGap` all along. Built from the questions actually on the page, after
   * the corrections layer has run, so what is marked up and what is displayed
   * cannot drift apart. A page whose capture already carries a FAQPage node is
   * left alone. 18.11.2026.
   */
  let faqSchemaAdded = 0
  for (const p of pages) {
    const faq = p.blocks?.find((b) => b.type === 'faq' && (b.items || []).length)
    if (!faq) continue
    const graph = p.seo?.jsonld?.[0]?.['@graph']
    if (!Array.isArray(graph)) continue
    if (graph.some((n) => n['@type'] === 'FAQPage')) continue
    const strip = (h = '') =>
      String(h).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
    graph.push({
      '@type': 'FAQPage',
      '@id': `${p.seo.url}#faq`,
      mainEntity: faq.items.map((i) => ({
        '@type': 'Question',
        name: strip(i.q),
        acceptedAnswer: { '@type': 'Answer', text: strip(i.a) },
      })),
    })
    faqSchemaAdded++
  }
  // Pages written for the site join here, before anything reads the list, so
  // titles, links and the sitemap all see them. They skip the corrections
  // layer: that layer exists to fix the capture, and these were never in it.
  const { loadAuthored } = await import('./lib/authored.mjs')
  const authored = await loadAuthored(pages)
  pages.push(...authored)
  // A photo of Elad on the pages that had none - after authored pages join,
  // because the same list covers both. See lib/portraits.mjs. 12.12.2026.
  const { applyPortraits } = await import('./lib/portraits.mjs')
  const portraitsPlaced = applyPortraits(pages)
  checkLinks(pages)
  const inTextLinks = applyInText(pages)
  completeSeo(pages)
  const nav = await read('nav.json')
  const manifestList = await read('media-manifest.json')
  const altMap = existsSync(path.join(ROOT, 'content', 'media-alt.json')) ? await read('media-alt.json') : {}

  const manifest = Object.fromEntries(manifestList.filter((m) => m.local).map((m) => [m.url, m.local]))
  const testimonialItems = existsSync(path.join(ROOT, 'content', 'testimonials.json'))
    ? await read('testimonials.json')
    : []
  const clipItems = existsSync(path.join(ROOT, 'content', 'videos.json'))
    ? await read('videos.json')
    : []
  const derivatives = existsSync(path.join(ROOT, 'content', 'image-derivatives.json'))
    ? await read('image-derivatives.json')
    : {}
  const projects = existsSync(path.join(ROOT, 'content', 'projects.json'))
    ? await read('projects.json')
    : []
  const pressItems = existsSync(path.join(ROOT, 'content', 'press.json'))
    ? await read('press.json')
    : []
  // Google reviews, copied verbatim from Elad's Business Profile. See
  // scripts/lib/reviews.mjs for the rules that file follows.
  const reviewData = existsSync(path.join(ROOT, 'content', 'reviews.json'))
    ? await read('reviews.json')
    : null
  const lookup = byPath(pages)

  await rm(OUT, { recursive: true, force: true })
  await mkdir(OUT, { recursive: true })

  const posts = pages
    .filter((p) => p.type === 'post' && p.seo.path !== '/info-articles/')
    .sort((a, b) => String(b.lastmod).localeCompare(String(a.lastmod)))

  const portrait = await pngSize(path.join(ROOT, 'assets', 'brand', 'portrait-cutout.png'))

  // The press strip is identical on every render, so it is built once. A logo
  // whose file is missing fails the build rather than shipping a broken image
  // onto the home page.
  const pressSizes = {}
  for (const p of pressItems) {
    if (!p.logo) continue
    const file = path.join(ROOT, decodeURIComponent(p.logo).replace(/^\//, ''))
    if (!existsSync(file)) throw new Error(`content/press.json: ${p.slug} points at a logo that does not exist: ${p.logo}`)
    pressSizes[p.logo] = await logoSize(file)
  }
  const pressHtml = press(pressItems, pressSizes)

  const ctx = {
    manifest,
    altMap,
    derivatives,
    responsiveImage,
    projects,
    portrait,
    press: pressHtml,
    reviews: reviews(reviewData),
    reviewBadge: reviewBadge(reviewData),
    img(src) {
      if (src?.startsWith('/wp-content/')) return manifest[site.origin + src] || src
      return manifest[src] || src
    },
    postCards(limit = 3) {
      return posts
        .slice(0, limit)
        .map((p) => {
          const h1 = p.blocks.find((x) => x.type === 'heading' && x.level === 1)
          // The portrait added by lib/portraits.mjs is not the post's own picture
          // and must not become every card's thumbnail.
          const img = p.blocks.find((x) => x.type === 'image' && x.src && !x.src.includes('gstatic') && x.variant !== 'portrait')
          const lead = stripTags(p.blocks.find((x) => x.type === 'richtext')?.html || '').slice(0, 130)
          const d = p.lastmod ? new Date(p.lastmod).toLocaleDateString('he-IL', { year: 'numeric', month: 'long' }) : ''
          return `<article class="post-card reveal">
            ${img ? `<div class="post-card__media">${responsiveImage(img.src, {
              // altFor, not img.alt - the block often carries no alt of its own
              // and the text lives in the media library record instead.
              alt: altFor(img, { altMap }),
              sizes: '(max-width: 700px) 92vw, 380px',
              derivatives: ctx.derivatives,
            })}</div>` : ''}
            <div class="post-card__body">
              ${d ? `<p class="post-card__meta">${esc(d)}</p>` : ''}
              <h3 class="post-card__title"><a href="${esc(p.seo.path)}">${esc(h1?.text || p.seo.title)}</a></h3>
              <p class="card__text">${esc(lead)}…</p>
            </div>
          </article>`
        })
        .join('\n            ')
    },
    latestPosts(title = 'מהבלוג העסקי') {
      if (!posts.length) return ''
      return `
      <section class="section">
        <div class="container">
          <div class="sec-head reveal"><span class="eyebrow">ידע מקצועי</span><h2>${esc(title)}</h2></div>
          <div class="grid grid--3" data-stagger="90" style="margin-block-start:2.25rem">
            ${ctx.postCards(3)}
          </div>
        </div>
      </section>`
    },
    /**
     * The heading of the page a path points at. Used for the "related reading"
     * links, whose anchor text in the source is unusable escaped markup.
     */
    titleFor(href) {
      if (!href) return ''
      const target = lookup[href] || lookup[href.replace(/\/?$/, '/')]
      if (!target) return ''
      const h1 = target.blocks.find((b) => b.type === 'heading' && b.level === 1)
      return h1?.text || target.seo.title || ''
    },
    /**
     * The list at the end of a page. Curated per page in lib/internal-links.mjs
     * - it used to be the captured template block, the same three blog posts
     * everywhere. A target the body already links to is left out. 31.12.2026.
     */
    relatedLinks(page) {
      const key = decodeURIComponent(page.seo.path).replace(/^\/|\/$/g, '')
      const body = decodeURIComponent(
        JSON.stringify(page.blocks.filter((x) => x.type !== 'template')).replace(/%(?![0-9a-f]{2})/gi, '%25')
      )
      const list = (relatedMap[key] || []).filter((k) => !body.includes(`href=\\"${pathOf(k)}\\"`)).slice(0, 6)
      if (!list.length) return ''
      return `<section class="section section--tight section--mist">
        <div class="container">
          <div class="sec-head reveal"><span class="eyebrow">להמשך קריאה</span><h2 style="font-size:var(--step-3)">עמודים קשורים</h2></div>
          <ul class="linklist" style="margin-block-start:1.5rem">
            ${list.map((k) => `<li><a href="${esc(pathOf(k))}">${esc(labels[k] || ctx.titleFor(pathOf(k)))}</a></li>`).join('')}
          </ul>
        </div>
      </section>`
    },
    /** Home page: every sector and service page, one click from the strongest page. */
    sectorLinks() {
      return `<section class="section" id="sectors">
        <div class="container">
          <div class="sec-head reveal">
            <span class="eyebrow">תחומי ליווי</span>
            <h2>${esc(sectors.heading)}</h2>
            <p class="sectors__lead">${sectors.lead}</p>
          </div>
          <div class="sectors">
            ${sectors.groups
              .map(([name, keys]) => `<div class="sectors__group">
              <h3>${esc(name)}</h3>
              <ul>${keys.map((k) => `<li><a href="${esc(pathOf(k))}">${esc(labels[k])}</a></li>`).join('')}</ul>
            </div>`)
              .join('\n            ')}
          </div>
        </div>
      </section>`
    },
    /** Portfolio: brand-coloured tiles, each holding a browser frame. */
    work() {
      if (!ctx.projects.length) return ''
      const odd = ctx.projects.length % 2 === 1
      const cards = ctx.projects
        .map(
          (p, i) => `<article class="work-card${odd && i === ctx.projects.length - 1 ? ' work-card--wide' : ''}" data-tone="${esc(p.tone)}">
              <div class="work-card__screen">
                <div class="work-card__bar" aria-hidden="true"><i></i><i></i><i></i><span></span></div>
                ${responsiveImage(p.image, {
                  alt: `אתר ${p.name}`,
                  sizes: odd && i === ctx.projects.length - 1
                    ? '(max-width: 760px) 84vw, (max-width: 1080px) 46vw, 60vw'
                    : '(max-width: 760px) 84vw, (max-width: 1080px) 46vw, 30vw',
                  className: 'work-card__shot',
                  derivatives: ctx.derivatives,
                })}
              </div>
              <div class="work-card__body">
                <span class="work-card__tag">${esc(p.tag)}</span>
                <h3 class="work-card__name"><a href="${esc(clientPath(p))}">${esc(p.name)}</a></h3>
                <p class="work-card__text">${esc(p.summary)}</p>
                <span class="work-card__more">לעמוד הלקוח${arrowChip}</span>
              </div>
            </article>`
        )
        .join('')
      return `
      <section class="section" id="work">
        <div class="container">
          <div class="sec-head reveal">
            <span class="eyebrow">תיק עבודות</span>
            <h2>חלק מהלקוחות של אלעד</h2>
            <a class="sec-head__link" href="/לקוחות/">לכל הלקוחות${arrowChip}</a>
          </div>
          <!-- Three of the portfolio cards are law firms, and until 18.11.2026
               the home page linked to /ייעוץ-עסקי-לעורכי-דין/ only from the nav
               and the footer: zero editorial links from inside <main>. This is
               the one contextual link, written as a sentence rather than as a
               "read more" chip, so it counts as a content link. -->
          <p class="work-lede">ליוויתי כמה משרדי עורכי דין בתהליכי צמיחה. כאן אפשר לקרוא איך נראה <a href="/ייעוץ-עסקי-לעורכי-דין/">ייעוץ עסקי לעורכי דין</a> בפועל.</p>
          <div class="work" style="margin-block-start:2.25rem">
            ${cards}
          </div>
          <p class="work-hint">${icons.arrow.replace('<svg', '<svg width="15" height="15"')}<span>החליקו לצפייה בכל הפרויקטים</span></p>
        </div>
      </section>`
    },
    /** Sticky rail: section links built from the page's own H2s, plus a CTA. */
    rail(blocks, hasForm) {
      const h2s = blocks.filter(
        (b) => b.type === 'heading' && b.level === 2 && !/^["“”״']/.test((b.text || '').trim())
      )
      if (h2s.length > RAIL_MAX) {
        const lost = h2s.slice(RAIL_MAX).map((b) => b.text).join(' / ')
        railTruncated.push(`${h2s.length} H2s (cap ${RAIL_MAX}) — no rail link for: ${lost}`)
      }
      const toc = h2s.length >= 3
        ? `<nav class="toc" aria-label="בעמוד הזה">
              <h2>בעמוד הזה</h2>
              <ol>${h2s
                // Third time: 9 lost the cosmetics page's FAQ link, 12 lost
                // the lawyers page's on 18.11.2026 when it went to 13 H2s.
                // Raising the number alone only moves the cliff, so the build
                // now says when a rail is truncated instead of doing it in
                // silence - see the warning below.
                .slice(0, RAIL_MAX)
                .map((h) => `<li><a href="#${esc(slugify(h.text))}">${esc(h.text)}</a></li>`)
                .join('')}</ol>
            </nav>`
        : ''
      // A page that already ends in a contact form does not need the rail to
      // repeat the same call to action — on the contact page it echoed the H1.
      const cta = hasForm
        ? ''
        : `<div class="rail-cta">
              <h2>זה הזמן למנף את העסק שלך</h2>
              <p>אשמח לפגוש אותך וללמוד הכל על העסק שלך</p>
              <a class="btn btn--on-dark btn--sm" href="/צרו-קשר/">לשיחת ייעוץ חינם</a>
            </div>`
      if (!toc && !cta) return ''
      return `<aside class="article__rail reveal reveal--near">
            ${toc}
            ${cta}
          </aside>`
    },
    contactList() {
      // Labels only — no claims (hours, response times) that the live site never made.
      return `<ul class="contact-list">
            <li><span class="ico">${icons.phone}</span><div><a href="${site.phoneHref}">${esc(site.phone)}</a><span>טלפון</span></div></li>
            <li><span class="ico">${icons.mail}</span><div><a href="mailto:${site.email}">${esc(site.email)}</a><span>אימייל</span></div></li>
            <li><span class="ico">${social.whatsapp.replace('<svg', '<svg width="19" height="19"')}</span><div><a href="${site.whatsapp}" target="_blank" rel="noopener">${esc(site.phone)}</a><span>וואטסאפ</span></div></li>
          </ul>`
    },
    formCard(form) {
      const fields = form?.fields?.length
        ? form.fields
        : [
            { name: 'name', type: 'text', label: 'שם מלא', required: true },
            { name: 'phone', type: 'tel', label: 'טלפון', required: true },
            { name: 'email', type: 'email', label: 'אימייל', required: false },
            { name: 'message', type: 'textarea', label: 'ספרו לי על העסק', required: false },
          ]
      /**
       * What the field posts under.
       *
       * The captured Elementor forms name their fields `form_fields[name]`,
       * `form_fields[email]` and `form_fields[field_1]` — and the middle one
       * is the *phone*, type `tel`, labelled נייד. The handler read `name`,
       * `phone` and `email`, so every live submission arrived with all three
       * empty and came back 400 before delivery was ever attempted.
       *
       * Mapping on the type rather than on the captured name is what makes
       * that unambiguous: a `tel` input is the phone whatever WordPress
       * called it. Label, placeholder, order and required all stay as
       * captured — nothing a reader sees changes, only the posted key.
       */
      const canonical = { text: 'name', tel: 'phone', email: 'email', textarea: 'message' }
      const taken = new Set()
      const postName = (f) => {
        const want = canonical[f.type]
        if (!want || taken.has(want)) return f.name
        taken.add(want)
        return want
      }
      const row = fields
        .filter((f) => f.type !== 'textarea')
        .map(
          (f, i) => `<div class="field">
              <label for="f-${i}">${esc(f.label || f.name)}${f.required ? ' *' : ''}</label>
              <input id="f-${i}" name="${esc(postName(f))}" type="${esc(f.type === 'tel' ? 'tel' : f.type)}" ${f.required ? 'required' : ''} placeholder="${esc(f.placeholder || '')}">
            </div>`
        )
        .join('\n            ')
      const area = fields.find((f) => f.type === 'textarea')
      // Posts to the serverless handler in /api. It still works without JS —
      // the browser navigates and the handler answers — and site.js upgrades it
      // to an inline submit. The honeypot is hidden from people, never from bots.
      return `<div class="form-card reveal">
            <form class="form" method="post" action="/api/lead/" novalidate
              data-wa="${esc(site.whatsapp.split('?')[0])}" data-tel="${esc(site.phoneHref)}" data-phone="${esc(site.phone)}">
              <div class="form__row">${row}</div>
              ${area ? `<div class="field">
                <label for="f-msg">${esc(area.label || 'הודעה')}</label>
                <textarea id="f-msg" name="${esc(postName(area))}" placeholder="${esc(area.placeholder || '')}"></textarea>
              </div>` : ''}
              <div class="form__trap" aria-hidden="true">
                <label for="f-company">אל תמלאו שדה זה</label>
                <input id="f-company" name="company" type="text" tabindex="-1" autocomplete="off">
              </div>
              <button class="btn btn--primary" type="submit">${esc(form?.submit || 'שליחה')}</button>
              <p class="form__status" role="status" aria-live="polite"></p>
            </form>
          </div>`
    },
  }

  // footer link groups, taken from the live menus
  const headerItems = nav.header.filter((it, i, arr) => arr.findIndex((x) => x.label === it.label) === i)
  const groups = {
    services: (headerItems.find((i) => i.label === 'שירותים')?.children || []).slice(0, 7),
    sectors: (headerItems.find((i) => i.label.includes('לפי תחום'))?.children || []).slice(0, 8),
    info: [
      { label: 'אודות', href: '/אודות/' },
      { label: 'בלוג עסקי', href: '/category/בלוג-עסקי-מקצועי/' },
      { label: 'שאלות ותשובות', href: '/qa/' },
      { label: 'פרויקטים', href: '/פרוייקטים/' },
      { label: 'צרו קשר', href: '/צרו-קשר/' },
    ],
  }

  // Built before the pages so the hashed asset URLs can go into every <head>.
  const { outCss, jsSource, cssUrl, jsUrl } = await buildAssets()

  // The client pages are the first pages that are not migrated from
  // WordPress. They join the same list so they get the same <head>, the same
  // chrome, and a place in the sitemap.
  /**
   * When a client page last actually changed (finding 8ב, closed 20.11.2026).
   *
   * These eight pages used to carry `new Date()` — the build time. Every
   * deploy therefore republished a sitemap telling Google that all eight had
   * changed, when none of them had. Reverting the stamp in the committed
   * `site/` did nothing: `vercel.json` sets a buildCommand, so Vercel rebuilds
   * from source on every deploy and writes its own sitemap over ours. The only
   * place this could be fixed is here.
   *
   * Each project now states its own date in content/projects.json, and the
   * index takes the newest of them, since its content is the list. A project
   * added without one falls back to the date these pages last genuinely
   * changed, and the build says which, so the silence cannot come back.
   */
  const CLIENTS_FALLBACK = '2026-10-26T21:22:12+00:00'
  const projectLastmod = (p) => p.updated || CLIENTS_FALLBACK
  const missingUpdated = projects.filter((p) => !p.updated).map((p) => p.slug)
  const clientsLastmod = projects.length
    ? projects.map(projectLastmod).sort().at(-1)
    : CLIENTS_FALLBACK

  pages.push({
    type: 'clients-index',
    seo: clientsIndexSeo(projects),
    blocks: [],
    lastmod: clientsLastmod,
  })
  for (const project of projects) {
    pages.push({
      type: 'client',
      project,
      seo: clientSeo(project),
      blocks: [],
      lastmod: projectLastmod(project),
    })
  }

  // Pages that carry no byline. A privacy policy, terms or an accessibility
  // statement are not authored opinion, and the about page is already about
  // him - a byline there would point at itself.
  const NO_BYLINE = new Set(['/מדיניות-פרטיות/', '/תנאי-שימוש/', '/הצהרת-נגישות/', '/אודות/'])

  let written = 0
  for (const page of pages) {
    const p = page.seo.path
    page.noByline = NO_BYLINE.has(decodeURIComponent(p))
    let body
    if (p === '/') body = homePage(page, ctx)
    else if (page.type === 'clients-index') body = clientsIndexPage(projects, ctx)
    else if (page.type === 'client') body = clientPage(page.project, ctx)
    else if (decodeURIComponent(p) === '/צרו-קשר/') body = contactPage(page, ctx)
    else if (page.type === 'category') body = archivePage(page, ctx)
    else if (page.type === 'post') body = postPage(page, ctx)
    else body = landingPage(page, ctx)

    const preload = p === '/'
      ? preloadImage('/assets/brand/portrait-cutout.png', {
          sizes: '(max-width: 900px) 78vw, 430px',
          derivatives,
        })
      : ''
    // Above the footer on every page — the footer is site-wide, and so is this.
    const saying = testimonials(testimonialItems, ctx) + clips(clipItems, ctx)
    let html =
      head({ seo: page.seo, preload, cssUrl }) + header(nav, p) + body + saying + footer(nav, groups, jsUrl)
    if (!RAW) html = minifyHtml(html)
    const file = outFile(p)
    await mkdir(path.dirname(file), { recursive: true })
    await writeFile(file, html, 'utf8')
    written++
  }

  // Static assets — only what the built pages actually reference. The full
  // WordPress library stays in assets/ but shipping all 82 MB of originals
  // when the pages serve derivatives would bloat every deploy.
  const referenced = new Set()
  for (const page of pages) {
    const file = outFile(page.seo.path)
    const html = await readFile(file, 'utf8')
    for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) referenced.add(decodeURIComponent(m[1]))
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const part of m[1].split(',')) {
        const u = part.trim().split(/\s+/)[0]
        if (u?.startsWith('/assets/')) referenced.add(decodeURIComponent(u))
      }
    }
  }
  // og:image and the JSON-LD images intentionally keep the original
  // WordPress URLs — that is what a 1:1 migration means, and Google Images has
  // them indexed. A rewrite in vercel.json maps /wp-content/uploads onto
  // /assets/images, so the originals behind them have to ship as well.
  for (const page of pages) {
    const html = await readFile(outFile(page.seo.path), 'utf8')
    for (const m of html.matchAll(/\/wp-content\/uploads\/([^"'\ )]+)/g)) {
      referenced.add(decodeURIComponent('/assets/images/' + m[1]))
    }
  }

  // fonts are pulled in by CSS, not markup
  for (const f of await readdir(path.join(ROOT, 'assets', 'fonts'))) {
    referenced.add(`/assets/fonts/${f}`)
  }

  let copied = 0
  let bytes = 0
  for (const rel of referenced) {
    const from = path.join(ROOT, rel.replace(/^\//, ''))
    const to = path.join(OUT, rel.replace(/^\//, ''))
    const info = await stat(from).catch(() => null)
    if (!info) continue
    await mkdir(path.dirname(to), { recursive: true })
    await cp(from, to)
    copied++
    bytes += info.size
  }
  await mkdir(path.join(OUT, 'assets', 'css'), { recursive: true })
  await mkdir(path.join(OUT, 'assets', 'js'), { recursive: true })
  await writeFile(path.join(OUT, cssUrl.replace(/^\//, '')), outCss, 'utf8')
  await writeFile(path.join(OUT, jsUrl.replace(/^\//, '')), jsSource, 'utf8')

  await writeSitemapAndMap(pages)

  const fixedText = Object.values(fixReport.text).reduce((a, b) => a + b, 0)
  console.log(
    `       corrections: ${fixedText} text, ${fixReport.seo} metadata, ${fixReport.faq} faq, ${fixReport.faqAdds} faq+, ${fixReport.faqBlocks} faq blocks, ${fixReport.lastmod} lastmod, ${fixReport.joins} list, ${fixReport.blocks} blocks, ${fixReport.alts} alt, ${fixReport.inserts} inserted, ${fixReport.author} author, ${fixReport.sameAs} sameAs`
  )
  console.log(`built ${written} pages -> site/ (${authored.length} authored)`)
  console.log(`       ${portraitsPlaced} pages given a photo of Elad`)
  console.log(`       ${inTextLinks} in-text internal links`)
  console.log(`       ${copied} assets copied (${(bytes / 1048576).toFixed(1)} MB), sitemap.xml, robots.txt, url-map.csv`)
  console.log(`       ${cssUrl}  ${jsUrl}`)
  for (const t of railTruncated) console.log(`       rail truncated: ${t}`)
  if (missingUpdated.length) {
    console.log(`       client project(s) with no "updated" date, using the fallback: ${missingUpdated.join(', ')}`)
  }
  if (faqSchemaAdded) console.log(`       ${faqSchemaAdded} migrated page(s) given FAQPage schema`)
}

/** Assemble the stylesheet and script, and give each a content-hashed URL. */
async function buildAssets() {
  const css = (
    await Promise.all(
      ['tokens.css', 'motifs.css', 'base.css', 'components.css', 'motion.css'].map((f) =>
        readFile(path.join(ROOT, 'src', 'styles', f), 'utf8').catch(() => '')
      )
    )
  ).join('\n')
  const outCss = RAW ? css : minifyCss(css)
  if (!RAW) {
    // Guard against the minifier eating whitespace that CSS math needs — a
    // broken `calc(1rem+2vw)` is dropped silently and takes the type scale
    // with it, which is easy to miss in a diff.
    const count = (text, needle) => text.split(needle).length - 1
    const problems = []
    for (const fn of ['clamp(', 'calc(', 'min(', 'max(']) {
      if (count(css, fn) !== count(outCss, fn)) problems.push(`${fn} count changed`)
    }
    // `1.45rem + 2vw` must keep its spaces; `1.45rem+2vw` is invalid and the
    // whole declaration would be discarded. Ignore url() payloads and
    // unicode-range, where a bare `+` is legitimate (data:image/svg+xml, U+05D0).
    const mathOnly = outCss
      .replace(/url\([^)]*\)/g, 'URL')
      .replace(/unicode-range:[^;}]*/g, 'UR')
    if (/[a-z%\d]\+/.test(mathOnly)) problems.push('a "+" lost its surrounding space')
    if (problems.length) throw new Error('CSS minification damaged the stylesheet: ' + problems.join('; '))
  }

  const jsSource = await readFile(path.join(ROOT, 'src', 'js', 'site.js'), 'utf8')
  // Content hash in the filename is what makes a one-year immutable cache safe:
  // an edit produces a new URL instead of a stale hit.
  const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 10)
  return {
    outCss,
    jsSource,
    cssUrl: `/assets/css/site.${digest(outCss)}.css`,
    jsUrl: `/assets/js/site.${digest(jsSource)}.js`,
  }
}

/**
 * /llms.txt, in the llmstxt.org format: a markdown map of the site for AI
 * engines (ChatGPT, Claude, Perplexity, Gemini, Grok). Built from the same page
 * list as the sitemap, so a new page appears in both on the next build and no
 * page can be listed here and missing there. Titles are each page's H1, the
 * summaries its meta description; the intro states only what the site already
 * says about Elad. 18.12.2026.
 */
function llmsTxt(pages) {
  const NL = '\n'
  const at = (p) => decodeURIComponent(p.seo.path)
  const ABOUT = ['/', '/אודות/', '/צרו-קשר/', '/qa/']
  const LEGAL = ['/מדיניות-פרטיות/', '/תנאי-שימוש/', '/הצהרת-נגישות/', '/פרוייקטים/']
  const clean = (s = '') => String(s).replace(/[\u200b-\u200f\u2060]/g, '').replace(/\s+/g, ' ').trim()
  const fromTitle = (p) => clean(p.seo.title.split(/ \| | - אלעד/)[0])
  const titleOf = (p) => {
    if (p.type === 'client') return clean(p.project?.name || p.seo.title.split(' | ')[0])
    if (at(p) === '/') return 'עמוד הבית'
    // Contact, archives and legal pages carry a slogan as H1; their <title> names them.
    if (p.type === 'category' || [...ABOUT, ...LEGAL].includes(at(p))) return fromTitle(p)
    const h1 = p.blocks?.find((b) => b.type === 'heading' && b.level === 1)?.text || p.h1
    return clean(h1 || p.seo.title.split(/ \| | - אלעד/)[0])
  }
  const line = (p) => {
    const d = clean(p.seo.description)
    return `- [${titleOf(p)}](${p.seo.url})${d ? `: ${d}` : ''}`
  }
  const section = (heading, list) => (list.length ? `## ${heading}${NL}${NL}${list.map(line).join(NL)}${NL}` : '')

  const byPath = (list) => list.map((u) => pages.find((p) => at(p) === u)).filter(Boolean)
  const used = new Set([...ABOUT, ...LEGAL])
  const byTitle = (x, y) => titleOf(x).localeCompare(titleOf(y), 'he')
  const services = pages.filter((p) => p.type === 'page' && !used.has(at(p))).sort(byTitle)
  const posts = pages.filter((p) => p.type === 'post' && !used.has(at(p))).sort(byTitle)
  const clients = pages.filter((p) => p.type === 'clients-index' || p.type === 'client')
  const archives = pages.filter((p) => p.type === 'category')

  return (
    `# ${site.name}: ייעוץ עסקי ודיגיטלי לעסקים ולחברות${NL}${NL}` +
    `> האתר של אלעד שורתי, יועץ עסקי ומומחה לשיווק, דיגיטל ובינה מלאכותית. ` +
    `הוא מלווה עסקים קטנים ובינוניים וחברות באסטרטגיה עסקית ושיווקית, שיווק ממומן, ` +
    `בניית אתרים, הכשרת אנשי מכירות ופיתוח עסקי. התוכן כתוב בעברית, בגוף ראשון, ` +
    `מתוך העבודה שלו עם בעלי עסקים.${NL}${NL}` +
    `Business and digital consulting for Israeli small and medium businesses, by Elad Shurati. All content is in Hebrew.${NL}${NL}` +
    `- טלפון: ${site.phone}${NL}- אימייל: ${site.email}${NL}- מפת האתר: ${site.origin}/sitemap_index.xml${NL}${NL}` +
    section('על אלעד ויצירת קשר', byPath(ABOUT)) + NL +
    section('ייעוץ עסקי ושיווק לפי תחום ושירות', services) + NL +
    section('מאמרים ומדריכים', posts) + NL +
    section('לקוחות', clients) + NL +
    section('Optional', [...archives, ...byPath(LEGAL)])
  ).replace(/\n{3,}/g, NL + NL)
}

async function writeSitemapAndMap(pages) {
  // Rank Math published an index plus one child sitemap per post type, and
  // Search Console has been polling those exact URLs for years. Reproduce the
  // whole set — dropping them would retire URLs Google still asks for.
  const NL = '\n'
  const entry = (p) =>
    // seo.url is the live URL captured byte-for-byte — percent-escape casing
    // included. Re-encoding from the decoded path would emit %D7 where Google
    // has %d7 on file.
    `  <url>${NL}    <loc>${p.seo.url}</loc>` +
    (p.lastmod ? `${NL}    <lastmod>${p.lastmod}</lastmod>` : '') +
    `${NL}  </url>`
  const urlset = (list) =>
    `<?xml version="1.0" encoding="UTF-8"?>${NL}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${NL}` +
    list.map(entry).join(NL) +
    `${NL}</urlset>${NL}`

  // Rank Math names each child after the post type: page / post / category.
  const groups = [
    ['page-sitemap.xml', pages.filter((p) => ['page', 'clients-index', 'client'].includes(p.type))],
    ['post-sitemap.xml', pages.filter((p) => p.type === 'post')],
    ['category-sitemap.xml', pages.filter((p) => p.type === 'category')],
  ].filter(([, list]) => list.length)

  const newest = (list) => list.map((p) => p.lastmod).filter(Boolean).sort().at(-1)

  for (const [name, list] of groups) {
    await writeFile(path.join(OUT, name), urlset(list), 'utf8')
  }

  const children = groups
    .map(([name, list]) => {
      const last = newest(list)
      return (
        `  <sitemap>${NL}    <loc>${site.origin}/${name}</loc>` +
        (last ? `${NL}    <lastmod>${last}</lastmod>` : '') +
        `${NL}  </sitemap>`
      )
    })
    .join(NL)
  await writeFile(
    path.join(OUT, 'sitemap_index.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>${NL}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${NL}${children}${NL}</sitemapindex>${NL}`,
    'utf8'
  )
  // Keep the flat one as well — it is what our own tooling links to.
  await writeFile(path.join(OUT, 'sitemap.xml'), urlset(pages), 'utf8')

  // robots.txt and the page-level robots meta share one decision — see
  // `indexable` in lib/render.mjs.
  const disallow = [
    '/wp-admin/',
    '/wp-content/plugins/',
    '/wp-login.php',
    '/feed',
    '/search/',
    '/?s=',
    '/?p=',
    '/&p=',
    '/&preview=',
    '/tag/',
    '/author/',
  ]
  // The live robots.txt grants the AI crawlers explicit access — that is how
  // the site earns citations in AI answers. Carry the blocks over as they are.
  // 18.12.2026: the other AI engines are named too - Claude, Perplexity,
  // Gemini (Google-Extended), Apple Intelligence. `*` already let them in; an
  // explicit group says so on purpose, and keeps one of them from inheriting a
  // future rule written for someone else. xAI publishes no crawler token, so
  // Grok reads the `*` group.
  const AI_AGENTS = [
    'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
    'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
    'PerplexityBot', 'Perplexity-User',
    'Google-Extended', 'Applebot-Extended',
  ]
  const blocks = [...AI_AGENTS, '*'].map(
    (ua) => `User-agent: ${ua}${NL}Allow: /${NL}` + disallow.map((d) => `Disallow: ${d}`).join(NL) + NL
  )
  await writeFile(
    path.join(OUT, 'robots.txt'),
    indexable
      ? blocks.join(NL) + `${NL}Sitemap: ${site.origin}/sitemap_index.xml${NL}`
      : `User-agent: *${NL}Disallow: /${NL}`,
    'utf8'
  )

  if (indexable) await writeFile(path.join(OUT, 'llms.txt'), llmsTxt(pages), 'utf8')

  // URL inventory — the checklist for go-live: every live URL, unchanged.
  const rows = [['live_url', 'new_path', 'type', 'title', 'has_description', 'blocks']]
  for (const p of pages) {
    rows.push([
      p.seo.url,
      p.seo.path,
      p.type,
      (p.seo.title || '').replace(/"/g, "'"),
      p.seo.description ? 'yes' : 'NO',
      String(p.blocks.length),
    ])
  }
  await writeFile(
    path.join(ROOT, 'content', 'url-map.csv'),
    '﻿' + rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n'),
    'utf8'
  )

}

main()
