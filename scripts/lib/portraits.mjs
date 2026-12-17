/**
 * A photograph of Elad on every page that had none.
 *
 * Requested by Tomer on 12.12.2026: six photos from a professional shoot,
 * "תשלב את התמונות האלה בעמודים הכי רלוונטיים אליהם. תשאף שבכל עמוד באתר תהיה
 * תמונה אחת של אלעד". Before this, 26 pages carried a photo of him and 71 did
 * not.
 *
 * Why a layer of its own and not entries in corrections.mjs: the same change
 * reaches migrated pages and authored ones, and authored pages skip the
 * corrections layer. The discipline is the same - every page is named, the
 * count is checked, and a page that cannot take the photo throws rather than
 * being skipped quietly.
 *
 * Nothing in the copy changes. One image block is inserted, at the end of the
 * page's opening, just before its first H2. Text before the first H2 is the
 * answer the reader came for, so the photo never pushes it down.
 *
 * Matching the photo to the page, by what is in the frame:
 *   table     blazer, at a boardroom table   lawyers, accountants, tax, insurance
 *   hands     blazer, hands under the chin   strategy, plans, startups, doctors
 *   towers    standing among office towers   Tel Aviv, real estate, trades, leads
 *   explains  white shirt, mid-sentence      mentoring, courses, social, video
 *   lounge    blue shirt, armchair, shelves  therapists, clinics, hospitality
 *   marble    white shirt, dark stone wall   design, architecture, photography
 *
 * Left without a photo, deliberately: the privacy policy, the terms of use and
 * the accessibility statement (a portrait on a legal page reads as an ad), and
 * /לקוחות/, whose page is a grid of client screenshots. The client pages
 * themselves get the photo in scripts/lib/clients.mjs, beside "how I work".
 *
 * The alt text describes what is in the frame and nothing else - no location
 * is named, because none was supplied.
 */

const DIR = '/assets/images/elad/'

export const photos = {
  table: {
    src: `${DIR}elad-shurati-table.jpg`,
    alt: 'אלעד שורתי, יועץ עסקי, יושב ליד שולחן ישיבות בבלייזר כהה, ומאחוריו חלון עם נוף של העיר והים',
  },
  hands: {
    src: `${DIR}elad-shurati-hands.jpg`,
    alt: 'אלעד שורתי יושב ליד שולחן ישיבות, ידיו שלובות מתחת לסנטר ומאחוריו נוף עירוני',
  },
  towers: {
    src: `${DIR}elad-shurati-towers.jpg`,
    alt: 'אלעד שורתי בבלייזר שחור עומד ליד חלון, ומאחוריו מגדלי משרדים',
  },
  explains: {
    src: `${DIR}elad-shurati-explains.jpg`,
    alt: 'אלעד שורתי בחולצה לבנה מסביר בתנועות ידיים, על רקע חלון גבוה ונוף העיר',
  },
  lounge: {
    src: `${DIR}elad-shurati-lounge.jpg`,
    alt: 'אלעד שורתי בחולצה כחולה יושב בכורסה ומחייך, וברקע ספריות בקשתות',
  },
  marble: {
    src: `${DIR}elad-shurati-marble.jpg`,
    alt: 'אלעד שורתי בחולצה לבנה נשען על קיר שיש כהה',
  },
}

/** Page path -> photo. Every page here must exist and must take the photo. */
export const portraitPages = {
  // table: professional services, the client sits across a desk
  '/בניית-תכנית-עסקית/': 'table',
  '/בניית-תוכנית-עסקית-לעורכי-דין/': 'table',
  '/פרסום-ושיווק-לעורכי-דין/': 'table',
  '/ייעוץ-עסקי-ליועצי-מס/': 'table',
  '/ייעוץ-עסקי-ליועצי-משכנתאות/': 'table',
  '/ייעוץ-עסקי-לסוכני-ביטוח/': 'table',
  '/ייעוץ-עסקי-לרואי-חשבון/': 'table',
  '/שיווק-רואי-חשבון/': 'table',
  '/תיווך-עסקים/': 'table',
  '/qa/': 'table',

  // hands: thinking it through - strategy, plans, medicine, new ventures
  '/בניית-אסטרטגיה-עסקית/': 'hands',
  '/בניית-אסטרטגיה-שיווקית/': 'hands',
  '/סוגי-אסטרטגיות-שיווקיות/': 'hands',
  '/ייעוץ-עסקי-לסטארטאפים/': 'hands',
  '/סוכני-ai/': 'hands',
  '/ייעוץ-עסקי-למכללות/': 'hands',
  '/בניית-תוכנית-עסקית-לרופאים/': 'hands',
  '/ייעוץ-עסקי-לרופאים/': 'hands',
  '/שיווק-דיגיטלי-לרופאים/': 'hands',

  // towers: the city, building, the trades, getting work in
  '/ייעוץ-עסקי-בתל-אביב/': 'towers',
  '/ייעוץ-עסקי-בראשון-לציון/': 'explains',
  '/ייעוץ-עסקי-בגבעתיים/': 'lounge',
  '/בניית-אתר-לחברת-נדלן/': 'towers',
  '/ייעוץ-עסקי-לקבלנים/': 'towers',
  '/ייעוץ-עסקי-לקבלן-שיפוצים/': 'towers',
  '/ייעוץ-עסקי-לחשמלאים/': 'towers',
  '/ייעוץ-עסקי-לאינסטלטורים/': 'towers',
  '/ייעוץ-עסקי-לפתיחת-עסק/': 'towers',
  '/ייעוץ-עסקי-לחברת-ניקיון/': 'towers',
  '/לידים-לעסק/': 'towers',
  '/פרסום-בלינקדאין-לעסקים/': 'towers',

  // explains: teaching, talking to an audience, being on camera
  '/מנטור-עסקי/': 'explains',
  '/קורס-מכירות/': 'explains',
  '/שיווק-באמצעות-וידאו/': 'explains',
  '/שיווק-באינסטגרם/': 'explains',
  '/שיווק-ממומן-בפייסבוק/': 'explains',
  '/ייעוץ-עסקי-למאמני-כושר/': 'explains',
  '/ייעוץ-עסקי-למסעדות/': 'explains',
  '/ייעוץ-עסקי-לקייטרינג/': 'explains',
  '/בניית-אתרים-לאירועים/': 'explains',

  // lounge: warm, unhurried - care, clinics, hospitality, retail, family
  '/צרו-קשר/': 'lounge',
  '/ייעוץ-עסקי-למטפלים/': 'lounge',
  '/ייעוץ-עסקי-לפסיכולוגים/': 'lounge',
  '/ייעוץ-עסקי-לדיאטנים/': 'lounge',
  '/ייעוץ-עסקי-לפיזיותרפיסטים/': 'lounge',
  // '/ייעוץ-עסקי-לקוסמטיקאיות/' left this list on 17.12.2026: it now carries
  // a photo of Elad taken in a cosmetics clinic, placed by corrections.mjs
  // ('cosmetics-clinic-photo') under the heading "מלווה עסקי לקוסמטיקאית".
  '/שיווק-לקוסמטיקאיות/': 'lounge',
  '/ייעוץ-עסקי-למספרות/': 'lounge',
  '/ייעוץ-עסקי-לעסק-משפחתי/': 'lounge',
  '/ייעוץ-עסקי-לצימרים/': 'lounge',
  '/בניית-אתר-לבית-מלון/': 'lounge',
  '/ייעוץ-עסקי-לאופטיקה/': 'lounge',
  '/ייעוץ-עסקי-לחנויות-רהיטים/': 'lounge',
  '/ייעוץ-עסקי-לחנויות-בגדים/': 'lounge',
  '/ייעוץ-עסקי-לחנויות-תכשיטים/': 'lounge',
  '/קייס-סטאדי-לידים-למשרד-עורכי-דין/': 'table',

  // marble: the visual trades
  '/ייעוץ-עסקי-לאדריכלים/': 'marble',
  '/בניית-אתרים-לאדריכלים/': 'marble',
  '/ייעוץ-עסקי-לגרפיקאים/': 'marble',
  '/ייעוץ-עסקי-לצלמים/': 'marble',
  '/מיתוג-אפקטיבי-לעסקים-קטנים/': 'marble',
  '/בניית-אתרים/': 'marble',
  '/פרוייקטים/': 'marble',
}

/** Client case pages (scripts/lib/clients.mjs), by slug. */
export const clientPortraits = {
  default: 'table',
  'odem-care': 'lounge',
  'ella-tolmas': 'lounge',
  'דר-אשרף-עתאמנה': 'lounge',
  'התאחדות-המלאכה-והתעשייה': 'hands',
}

const pathOf = (p) => {
  const k = decodeURIComponent(p.key ?? p.path ?? '')
  if (k === 'home') return '/'
  return k.startsWith('/') ? k : `/${k}/`
}

// "אינפוגרפיה-...-מאת-אלעד-שורתי" is a chart he made, not a photo of him.
const isEladPhoto = (b) => {
  if (b.type !== 'image') return false
  const s = decodeURIComponent(`${b.src || ''} ${b.alt || ''}`)
  return /אלעד|\/elad\//i.test(s) && !/אינפוגרפיה/.test(s)
}

/**
 * Where the photo goes: just before the first H2 that follows some text.
 * A page whose first H2 comes straight after the H1 (a subtitle, as on the
 * contact page) gets it after the first block of text under that H2 instead.
 */
function slot(blocks) {
  const isText = (b) => b.type === 'richtext' || b.type === 'paragraph' || b.type === 'list'
  const h1 = blocks.findIndex((b) => b.type === 'heading' && b.level === 1)
  let sawText = false
  for (let i = h1 + 1; i < blocks.length; i++) {
    const b = blocks[i]
    if (isText(b)) sawText = true
    if (b.type === 'heading' && b.level === 2 && sawText) return i
  }
  // No text before the first H2: after the first text block anywhere below the H1.
  const t = blocks.findIndex((b, i) => i > h1 && isText(b))
  if (t !== -1) return t + 1
  // Nothing but headings and widgets: before the first widget.
  const w = blocks.findIndex((b, i) => i > h1 && ['faq', 'form', 'unknown', 'video', 'template'].includes(b.type))
  return w
}

export function applyPortraits(pages) {
  const placed = []
  for (const [path, key] of Object.entries(portraitPages)) {
    const photo = photos[key]
    if (!photo) throw new Error(`portraits: unknown photo "${key}" for ${path}`)
    const page = pages.find((p) => pathOf(p) === path)
    if (!page) throw new Error(`portraits: no page at ${path}`)
    if (page.blocks.some(isEladPhoto)) {
      throw new Error(`portraits: ${path} already shows a photo of Elad - take it off the list`)
    }
    const at = slot(page.blocks)
    if (at < 0) throw new Error(`portraits: found no place for the photo on ${path}`)
    page.blocks = [
      ...page.blocks.slice(0, at),
      { type: 'image', src: photo.src, alt: photo.alt, variant: 'portrait' },
      ...page.blocks.slice(at),
    ]
    placed.push(path)
  }
  if (placed.length !== Object.keys(portraitPages).length) {
    throw new Error(`portraits: placed ${placed.length} of ${Object.keys(portraitPages).length}`)
  }
  return placed.length
}
