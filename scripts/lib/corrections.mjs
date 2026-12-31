/**
 * Corrections applied on top of the WordPress capture.
 *
 * content/pages.json is the faithful record of what the live site publishes and
 * stays that way — re-crawling must never silently drop a fix, and nobody
 * should have to diff a 4 MB JSON file to see what we changed. Every correction
 * lives here instead, named, with the reason and the number of places it is
 * expected to touch.
 *
 * That count is the safety catch. If a re-crawl changes the source so a rule
 * stops matching, or starts matching more than it should, the build throws
 * rather than quietly applying something nobody reviewed.
 */

import { site } from './render.mjs'
import faqBlocksA from './faq-blocks/a.mjs'
import faqBlocksB from './faq-blocks/b.mjs'
import faqBlocksC from './faq-blocks/c.mjs'
import faqBlocksD from './faq-blocks/d.mjs'
import faqBlocksE from './faq-blocks/e.mjs'
import { photos } from './portraits.mjs'

const HEB = '֐-׿'

/* ------------------------------------------------------- spelling fixes */

export const textRules = [
  /* 31.12.2026, מהניתוח של אותו יום. תומר אישר לתקן לפי שיקול דעת, בלי שינוי גורף. */
  {
    id: 'restaurants-unsourced-promise',
    find: /80% מהמסעדות החדשות בישראל נסגרות תוך השנתיים הראשונות\. זה סטטיסטיקה ממש מטורפת, לא\? אבל אני כאן כדי להבטיח שאתם תהיו ב-20% שמצליחים\./g,
    replace: 'הרבה מסעדות חדשות נסגרות עוד לפני שהספיקו להתייצב. אני כאן כדי לעזור לכם לבנות מסעדה שמחזיקה לאורך זמן.',
    expect: 1,
    why: 'אחוז בלי מקור והבטחת תוצאה. שום נתון חלופי לא נכנס במקומו',
  },
  {
    id: 'architects-four-challenges',
    find: /אני מזהה שלושה אתגרים מרכזיים שאדריכלים/g,
    replace: 'אני מזהה ארבעה אתגרים מרכזיים שאדריכלים',
    expect: 1,
    why: 'הרשימה שאחרי המשפט מונה ארבעה',
  },
  {
    id: 'trainers-group-sessions',
    find: /אימוצים קבוצתיים/g,
    replace: 'אימונים קבוצתיים',
    expect: 1,
    why: 'שגיאת הקלדה',
  },
  {
    id: 'trainers-ongoing',
    find: /ליווי משתמשך/g,
    replace: 'ליווי מתמשך',
    expect: 1,
    why: 'שגיאת הקלדה',
  },
  /* ה-H1 של /ייעוץ-עסקי-למכללות/, בנוסח שתומר נתן (28.12.2026). שלושה עותקים:
   * טקסט הבלוק, seo.h1 ומתאר הכותרות. ה-title של הדפדפן לא השתנה: הוא זה
   * שמופיע בתוצאות החיפוש, ותומר ביקש רק את הכותרת הראשית. */
  {
    id: 'colleges-h1',
    find: /^ייעוץ עסקי למכללות$/g,
    replace: 'ייעוץ עסקי ושיווקי למכללות ולמוסדות אקדמיים',
    expect: 3,
    why: 'כותרת ראשית חדשה לבקשת תומר: כוללת גם שיווק וגם מוסדות אקדמיים',
  },
  /* 27.12.2026, לבקשת תומר: מכתוב ככרטיס שביעי בקרוסלה של /פרוייקטים/, אחרי
   * אוטומטו. הקרוסלה נלכדה כ-HTML גולמי, ולכן הכרטיס נוסף אחרי האחרון ולא
   * משנה אף אחד מהקיימים. התיאור אומר מה האתר, לא מי בנה אותו. */
  {
    id: 'projects-carousel-maktoob',
    find: /(<a href="https:\/\/otomato\.ai\/"(?:(?!<\/a>)[\s\S])*<\/a> <\/div> <\/div> <\/div> <\/div>)/g,
    replace:
      '$1 <div> <div> <div> <div> <a href="https://maktoob48.com/he/he-home/" target="_blank" rel="noopener"> <div> <div></div> <div></div> </div> <div> <h2> מכתוב </h2> <div> אתר לאפליקציית היכרויות לחברה הערבית בישראל </div> <div> <span> מעבר לאתר </span> </div> </div> </a> </div> </div> </div> </div>',
    expect: 1,
    why: 'פרויקט חדש בקרוסלה: מכתוב',
  },
  {
    id: 'projects-carousel-maktoob-text',
    find: /(לחברת אוטומציה לעסקים עם בינה מלאכותית מעבר לאתר)$/g,
    replace: '$1 מכתוב אתר לאפליקציית היכרויות לחברה הערבית בישראל מעבר לאתר',
    expect: 1,
    why: 'אותו כרטיס, בעותק הטקסט של הבלוק',
  },
  {
    id: 'elad-missing-dalet',
    find: /אלע(?=\s+שורתי)/g,
    replace: 'אלעד',
    expect: 20,
    why: 'שם המותג חסר ד - מופיע בכותרת ובתיאור, כלומר בתוצאות החיפוש',
  },
  {
    id: 'bniat-typo',
    find: /בבניעת/g,
    replace: 'בבניית',
    expect: 14,
    why: 'שגיאת כתיב בשאלת FAQ שמשוכפלת על 14 עמודים (15 עד 16.12, כש-/אודות-2/ ירד)',
  },
  {
    id: 'lehizaher',
    find: /להזהר/g,
    replace: 'להיזהר',
    expect: 14,
    why: 'כתיב מלא',
  },
  {
    id: 'metsuyenet',
    find: /מצויינת/g,
    replace: 'מצוינת',
    expect: 4,
    why: 'כתיב מלא - יוד אחת',
  },
  {
    id: 'restaurants-h1-leftover',
    // The H1 read "ייעוץ עסקי ליועצי למסעדות" — "ליועצי" is left over from the
    // mortgage-advisors page it was copied from.
    find: /ייעוץ עסקי ליועצי למסעדות/g,
    replace: 'ייעוץ עסקי למסעדות',
    expect: 3,
    why: 'ה-H1 של עמוד המסעדות נשא מילה מעמוד יועצי המשכנתאות',
  },
  {
    id: 'ai-agents-duplicate-stat',
    /*
     * The page states the same fact twice with different numbers: earlier,
     * "99% of developers... " sourced to an IBM / Morning Consult survey, and
     * later "by estimates, more than 95% of developers...". I cannot tell which
     * figure is right, so I am not picking one — I am removing the unsourced
     * restatement and keeping the sourced figure and the point that followed it.
     */
    find: /על פי הערכות, יותר מ-95% מהמפתחים מפתחים או מתנסים בסוכני AI\. אבל רוב הפרויקטים/g,
    replace: 'רוב הפרויקטים',
    expect: 1,
    why: 'אותו נתון הופיע פעמיים עם שני מספרים. הסרתי את החזרה הלא ממוקרת ושמרתי את הנתון עם המקור.',
  },
  {
    id: 'ai-agents-what-is-heading',
    /*
     * 16.12.2026, Search Console: "מה זה סוכן ai" was not on the page in that
     * form. The H2 already asks it, with one filler word in the middle.
     * Dropping "בכלל" makes it the exact question and changes nothing else.
     * Two matches: the heading block and its copy in the page's heading
     * outline.
     */
    find: /אז מה זה בכלל סוכן AI\?/g,
    replace: 'אז מה זה סוכן AI?',
    expect: 2,
    why: 'הביטוי "מה זה סוכן AI" מ-Search Console, בכותרת שכבר שואלת אותו',
  },
  /* ------------- 18.12.2026: the visible errors in the site report (part A)
   * Each one was checked against the build before it was fixed. Left out on
   * purpose, for a decision: the home page <title>, the /volume_up/ and
   * truncated slugs, the "לייבואנים" slug, and the English headings on
   * /סוגי-אסטרטגיות-שיווקיות/. Each of those is a change to what Google
   * indexes, not a typo. */
  {
    id: 'insurance-cosmetics-leftover',
    // The closing paragraph was copied from the cosmetics page. Only the noun
    // is swapped - the sentence is otherwise Elad's.
    find: /שאתם לא רק קוסמטיקאיות/g,
    replace: 'שאתם לא רק סוכני ביטוח',
    expect: 1,
    why: 'שארית מעמוד הקוסמטיקאיות בסיכום של עמוד סוכני הביטוח',
  },
  {
    id: 'insurance-feminine-address',
    find: /הזמן שלכן שווה כסף!(?= אני רואה המון סוכני ביטוח)/g,
    replace: 'הזמן שלכם שווה כסף!',
    expect: 1,
    why: 'פנייה בלשון נקבה שעברה מעמוד הקוסמטיקאיות, בעמוד שכולו בלשון זכר',
  },
  {
    id: 'warning-signs-alt',
    // Same diagram on the cosmetics and insurance pages; it is generic, so it
    // stays on both. The alt now says what the picture shows.
    find: /סימני אזהרה בעסק - visual/g,
    replace: 'סימני אזהרה בעסק: בעיות תפעוליות, בעיות פיננסיות, קבלת החלטות ואי ודאות אסטרטגית',
    expect: 2,
    why: 'טקסט חלופי עם שם קובץ באנגלית במקום תיאור התמונה',
  },
  {
    id: 'home-yeilut',
    find: /צמיחה ייעילות/g,
    replace: 'צמיחה, יעילות',
    expect: 2,
    why: 'שגיאת כתיב בכותרת H2 בעמוד הבית ("ייעילות")',
  },
  {
    id: 'home-astrategya',
    find: /אסטרטגייה/g,
    replace: 'אסטרטגיה',
    expect: 1,
    why: 'שגיאת כתיב בכרטיס השירות בעמוד הבית',
  },
  {
    id: 'home-converting-sites',
    find: /שהופכים לקוחות לממירים/g,
    replace: 'שהופכים גולשים ללקוחות',
    expect: 1,
    why: 'המשפט היה הפוך: גולשים הופכים ללקוחות, לא לקוחות לממירים',
  },
  {
    id: 'projects-matbayev',
    find: /מועלם מטייב/g,
    replace: 'מועלם מטבייב',
    expect: 3,
    why: 'שם הלקוח נכתב בלי ב בעמוד הפרויקטים; בשאר האתר הוא נכון',
  },
  {
    id: 'projects-misrad',
    find: /לשמרד עורכי דין/g,
    replace: 'למשרד עורכי דין',
    expect: 2,
    why: 'שגיאת הקלדה בעמוד הפרויקטים',
  },
  {
    id: 'lawyers-not-a-service',
    /*
     * "ייעוץ עסקי עריכת דין עם המשרד שלי אינו שירות תנאי אלה חובה!" - the
     * words are all there, out of order. Rebuilt from them with the least
     * change: "אלה" was "אלא", and the subject is the law office, which the
     * paragraph before is about.
     */
    find: /ייעוץ עסקי עריכת דין עם המשרד שלי אינו שירות תנאי אלה חובה!/g,
    replace: 'ייעוץ עסקי למשרד עורכי דין אינו עוד שירות, אלא תנאי חובה!',
    expect: 1,
    why: 'משפט שבור בעמוד לעורכי דין',
  },
  {
    id: 'doctors-vets-heading',
    // The report said the heading had no content under it. It does; only the
    // grammar was wrong.
    find: /לווטרינרים שונה וייעוץ לרופאים/g,
    replace: 'לווטרינרים שונה מייעוץ לרופאים',
    expect: 2,
    why: '"שונה וייעוץ" במקום "שונה מייעוץ" בכותרת בעמוד לרופאים',
  },
  {
    id: 'brand-suffix-space',
    find: /אלעד- יועץ/g,
    replace: 'אלעד - יועץ',
    expect: 66,
    why: 'רווח חסר בסיומת המותג של כותרות הבלוג, הארכיונים והפרויקטים',
  },
  /* ------------------------------ inbound links to authored pages (9א) */
  {
    id: 'inbound-family-business-from-brokerage',
    /*
     * The one migrated page that talks about a family keeping its business.
     * Its summary names "משפחה שרוצה להמשיך מורשת" as one of the people behind
     * a deal - exactly the reader /ייעוץ-עסקי-לעסק-משפחתי/ is written for. No
     * other page touches the subject, so this is the only link, not a quota.
     */
    find: /משפחה שרוצה להמשיך מורשת/g,
    replace: '<a href="/ייעוץ-עסקי-לעסק-משפחתי/">משפחה שרוצה להמשיך מורשת</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על ייעוץ עסקי לעסק משפחתי (כלל 9א), מתוך המשפט היחיד באתר שמדבר על משפחה שממשיכה את העסק',
  },

  {
    id: 'inbound-architect-sites-from-consulting',
    /*
     * The architects consulting page already answers "how do I get more
     * clients" with "invest in a professional website with an impressive
     * portfolio". That is the sentence /בניית-אתרים-לאדריכלים/ continues, so
     * the link goes around the existing words (rule 9א, 6.10.2026).
     */
    find: /אתר אינטרנט מקצועי עם תיק עבודות מרשים/g,
    replace: '<a href="/בניית-אתרים-לאדריכלים/">אתר אינטרנט מקצועי עם תיק עבודות מרשים</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על בניית אתרים לאדריכלים (כלל 9א), מתוך התשובה שכבר ממליצה על אתר עם תיק עבודות',
  },
  {
    id: 'inbound-doctors-digital-from-consulting',
    /*
     * The doctors consulting page already names SEO strategy as one of the
     * ways a clinic reaches patients. That is the sentence /שיווק-דיגיטלי-
     * לרופאים/ continues, so the link goes around the existing words
     * (rule 9א, 30.9.2026).
     */
    find: /אסטרטגיית ה SEO/g,
    replace: '<a href="/שיווק-דיגיטלי-לרופאים/">אסטרטגיית ה SEO</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על שיווק דיגיטלי לרופאים (כלל 9א), מתוך המשפט שכבר מדבר על ערוצי השיווק ו-SEO של מרפאה',
  },
  {
    id: 'inbound-lawyer-advertising-from-consulting',
    /*
     * The lawyers consulting page already tells firms to build "תכנים אתיים" -
     * the one phrase on the site that points at the Bar's advertising rules,
     * which is what /פרסום-ושיווק-לעורכי-דין/ is about. The words stay as they
     * are; only the link goes around them (rule 9א, 25.9.2026).
     */
    find: /לבנות תכנים אתיים/g,
    replace: 'לבנות <a href="/פרסום-ושיווק-לעורכי-דין/">תכנים אתיים</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על פרסום ושיווק לעורכי דין (כלל 9א), מתוך המשפט שכבר מדבר על תוכן אתי במשרד עורכי דין',
  },
  {
    id: 'inbound-accountants-from-insurance',
    /*
     * The insurance page lists accountants among the complementary
     * professionals an agent should partner with - the one place on the site
     * where accountants appear in their own right. The words are untouched;
     * only a link to /שיווק-רואי-חשבון/ goes around them (rule 9א, 22.9.2026).
     */
    find: /\(רואי חשבון, עורכי דין/g,
    replace: '(<a href="/שיווק-רואי-חשבון/">רואי חשבון</a>, עורכי דין',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על שיווק רואי חשבון (כלל 9א), מהמקום היחיד באתר שמדבר על רואי חשבון כאנשי מקצוע משלימים',
  },
  {
    id: 'inbound-beauty-marketing-from-strategy-types',
    /*
     * The storytelling section of /סוגי-אסטרטגיות-שיווקיות/ already says a good
     * story helps beauticians too. The words stay exactly as they are; only a
     * link to /שיווק-לקוסמטיקאיות/ goes around them (rule 9א, 19.9.2026).
     */
    find: /לגמרי עוזר גם לקוסמטיקאיות עם סיפור טוב/g,
    replace: 'לגמרי עוזר גם <a href="/שיווק-לקוסמטיקאיות/">לקוסמטיקאיות עם סיפור טוב</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד החדש על שיווק לקוסמטיקאיות (כלל 9א), מתוך הפסקה על שיווק בסיפור שכבר מדברת על קוסמטיקאיות',
  },

  /* ---------------------------------------- audit of 12.9.2026: spelling */
  {
    id: 'about-binoniim',
    find: /ובינונים/g,
    replace: 'ובינוניים',
    expect: 1,
    why: 'עמוד אודות: "עסקים קטנים ובינונים" חסרה יוד',
  },
  {
    id: 'about-murkavut',
    find: /בעיות מורכבויות/g,
    replace: 'בעיות מורכבות',
    expect: 1,
    why: 'עמוד אודות: "בעיות מורכבויות" - צורת ריבוי שגויה',
  },
  {
    id: 'sites-hitmachut',
    find: /התחמחות/g,
    replace: 'ההתמחות',
    expect: 4,
    why: 'שגיאת כתיב בתיאור המטא של בניית אתרים - מוצג בתוצאות החיפוש',
  },
  {
    id: 'sites-baet',
    find: /דואגים באת בניית/g,
    replace: 'דואגים בעת בניית',
    expect: 2,
    why: 'בניית אתרים: "באת" במקום "בעת" בכותרת H2',
  },
  {
    id: 'sites-midvarim',
    find: /ומתעלמים ודברים/g,
    replace: 'ומתעלמים מדברים',
    expect: 1,
    why: 'בניית אתרים: "מתעלמים ודברים" במקום "מדברים"',
  },
  {
    id: 'sites-mehen-cms',
    find: /מהם מערכות ניהול תוכן/g,
    replace: 'מהן מערכות ניהול תוכן',
    expect: 1,
    why: 'התאמת מין: "מערכות" נקבה',
  },
  {
    id: 'sites-mehen-alujot',
    find: /מהם העלויות הכרוכות בבניית אתר\?0/g,
    replace: 'מהן העלויות הכרוכות בבניית אתר?',
    expect: 1,
    why: 'התאמת מין, וגם ספרה 0 תלושה בסוף השאלה',
  },
  {
    id: 'budget-kenken',
    find: /כןכן מה שאתה קוראים/g,
    replace: 'כן כן, מה שאתם קוראים',
    expect: 1,
    why: 'שתי מילים נדבקו, ויחיד מול רבים באותו משפט',
  },
  {
    id: 'volume-bnonim',
    find: /קטנים ובנונים/g,
    replace: 'קטנים ובינוניים',
    expect: 2,
    why: 'שגיאת כתיב',
  },
  {
    id: 'volume-vada',
    find: /ודא שהיועץ שיש לך ניסיון עבודה/g,
    replace: 'ודא שליועץ יש ניסיון עבודה',
    expect: 1,
    why: 'משפט שבור תחבירית',
  },
  {
    id: 'volume-pgosh',
    find: /<strong>פגש עם מספר יועצים:<\/strong>/g,
    replace: '<strong>היפגש עם מספר יועצים:</strong>',
    expect: 1,
    why: 'צורת ציווי שגויה',
  },
  {
    id: 'marketing-taut-hi',
    find: /הנפוצות בבניית אסטרטגיה שיווקית הוא לנסות/g,
    replace: 'הנפוצות בבניית אסטרטגיה שיווקית היא לנסות',
    expect: 1,
    why: 'התאמת מין: "טעות" נקבה',
  },

  /* ------------------------------------- audit of 12.9.2026: punctuation */
  {
    id: 'doctors-space-period',
    find: /רמה מקצועית גבוהה \./g,
    replace: 'רמה מקצועית גבוהה.',
    expect: 1,
    why: 'רווח לפני נקודה',
  },
  {
    id: 'insurance-comma',
    find: /סוכני ביטוח,זה/g,
    replace: 'סוכני ביטוח, זה',
    expect: 1,
    why: 'חסר רווח אחרי פסיק',
  },
  {
    id: 'cosmetics-double-q',
    find: /רווחים\. למה\?\?/g,
    replace: 'רווחים. למה?',
    expect: 1,
    why: 'סימן שאלה כפול',
  },
  {
    id: 'hyphen-space-year',
    find: /([בל])- (?=(?:19|20)\d\d)/g,
    replace: '$1-',
    expect: 4,
    why: 'רווח אחרי המקף: "ב- 2026" -> "ב-2026"',
  },

  /* ----------------------------------------- audit of 12.9.2026: content */
  {
    id: 'bare-yeutz',
    /*
     * "יעוץ" without the second yod. Only in prose — seo.path and the page key
     * carry it too, and rewriting either would move the page, so the applier
     * keeps both out of reach.
     */
    find: /(?<![֐-׿])יעוץ(?=\s)/g,
    replace: 'ייעוץ',
    expect: 15,
    why: 'כתיב חסר של "ייעוץ" בכותרת, ב-H1 ובגוף',
  },
  {
    id: 'qa-label-phone',
    find: /^Phone$/g,
    replace: 'טלפון',
    expect: 1,
    why: 'תווית טופס באנגלית בעמוד שאלות ותשובות, בזמן שה-placeholder בעברית',
  },
  {
    id: 'qa-label-email',
    find: /^Email$/g,
    replace: 'מייל',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'home-our-services',
    find: /בין השירותים שלנו תוכלו למצוא/g,
    replace: 'בין השירותים שלי תוכלו למצוא',
    expect: 2,
    why: 'האתר כתוב בגוף ראשון יחיד; "שלנו" קורא כאילו נכתב על ידי חברה',
  },

  /* ------------------------------------------- audit of 12.9.2026: years */
  {
    id: 'bizplan-year-heading',
    find: /המרכיבים החיוניים של תכנית עסקית ב 2025/g,
    replace: 'המרכיבים החיוניים של תכנית עסקית ב 2026',
    expect: 2,
    why: 'הכותרת מבטיחה 2026 והגוף מדבר על 2025',
  },
  {
    id: 'bizplan-year-sustain',
    find: /ב-2025, קיימות/g,
    replace: 'ב-2026, קיימות',
    expect: 1,
    why: 'אותה סתירה',
  },
  {
    id: 'bizplan-year-tools',
    find: /היתרונות הגדולים של 2025/g,
    replace: 'היתרונות הגדולים של 2026',
    expect: 1,
    why: 'אותה סתירה',
  },
  {
    id: 'restaurants-year-market',
    find: /התחרותי של ישראל ב 2025/g,
    replace: 'התחרותי של ישראל ב 2026',
    expect: 1,
    why: 'הכותרת מבטיחה 2026',
  },
  {
    id: 'restaurants-year-nu',
    find: /נו באמת, 2025 ואתם/g,
    replace: 'נו באמת, 2026 ואתם',
    expect: 1,
    why: 'אותה סתירה',
  },

  /* 15.12.2026, Tomer: "תעדכן מ 2025 ל 2026" - the visible mentions of 2025
   * that read as the present. Left alone on purpose: press headlines on the
   * home page (titles of real published articles), "Build 2025" on
   * /סוכני-ai/ (the name of an event that happened), and the real WordPress
   * date on /info-articles/ - moving a date with nothing behind it is one of
   * Google's warning signs. */
  {
    id: 'leads-year-description',
    // 4: the meta description, og, twitter, and the Article node's description.
    find: /איך להביא לידים לעסק ב 2025\?/g,
    replace: 'איך להביא לידים לעסק ב 2026?',
    expect: 4,
    why: 'התיאור אומר 2025 מתחת לכותרת שאומרת 2026',
  },
  {
    id: 'branding-year-heading',
    // 3: the page H1 block, and its copies in seo.headings and seo.h1. The H1 itself
    // changes, which on a ranked page is a real decision: Tomer asked for it.
    find: /מיתוג לעסקים קטנים ב 2025/g,
    replace: 'מיתוג לעסקים קטנים ב 2026',
    expect: 3,
    why: 'ה-H1 מציג את 2025 כהווה',
  },
  {
    id: 'bizplan-year-intro',
    find: /זמן רב אחרי, ב-2025,/g,
    replace: 'זמן רב אחרי, ב-2026,',
    expect: 1,
    why: 'פסקת הפתיחה מציגה את 2025 כהווה',
  },

  /* --------------------------- audit of 12.9.2026: first person, singular */
  /*
   * /בניית-אתרים/ was written in the company voice - "אנו בונים", "מה מבדיל
   * אותנו" - on a site where every other page is one person speaking. It reads
   * as though someone else wrote it.
   */
  {
    id: 'sites-voice-otanu',
    find: /מה מבדיל אותנו\?/g,
    replace: 'מה מבדיל אותי?',
    expect: 2,
    why: 'גוף ראשון רבים בעמוד שכל האתר סביבו ביחיד',
  },
  {
    id: 'sites-voice-ifyun',
    find: /אנו מבצעים אפיון מקיף/g,
    replace: 'אני מבצע אפיון מקיף',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-lanu',
    find: /זה מאפשר לנו לבנות אתר/g,
    replace: 'זה מאפשר לי לבנות אתר',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-bonim',
    find: /כל אתר שאנו בונים הוא/g,
    replace: 'כל אתר שאני בונה הוא',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-doagim',
    find: /אנו דואגים לעיצוב/g,
    replace: 'אני דואג לעיצוב',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-mishtamshim',
    find: /אנו משתמשים בטכנולוגיות/g,
    replace: 'אני משתמש בטכנולוגיות',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-yodim',
    find: /אנו יודעים מה עובד ומה לא\. אנו נלווה אתכם/g,
    replace: 'אני יודע מה עובד ומה לא. אלווה אתכם',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-heading',
    find: /לאילו עוד דברים אנחנו דואגים/g,
    replace: 'לאילו עוד דברים אני דואג',
    expect: 2,
    why: 'אותו דבר, בכותרת H2',
  },
  {
    id: 'sites-voice-mityahasim',
    find: /אז כחלק מבניית האתר אנחנו גם מתייחסים/g,
    replace: 'אז כחלק מבניית האתר אני גם מתייחס',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-hashuv',
    find: /חשוב לנו מאוד לשים דגש/g,
    replace: 'חשוב לי מאוד לשים דגש',
    expect: 1,
    why: 'אותו דבר',
  },
  {
    id: 'sites-voice-desc',
    find: /אנחנו נבנה לכם אתר/g,
    replace: 'אבנה לכם אתר',
    expect: 4,
    why: 'אותו דבר, בתיאור המטא',
  },

  {
    id: 'year-hyphen',
    // "ב 2026" / "ל 2026" — the prefix needs a hyphen before a numeral.
    find: new RegExp(`(^|[\\s>(])([בל])\\s+(?=(?:19|20)\\d\\d)`, 'g'),
    replace: '$1$2-',
    expect: 46,
    why: 'תחילית לפני מספר דורשת מקף: "ב 2026" -> "ב-2026"',
  },

  /* ה-H1 של /ייעוץ-עסקי-לעורכי-דין/, מוחלף באישור תומר (18.11.2026).
   *
   * הישן: "ייעוץ עסקי לעורכי דין - איך להפוך את המשרד שלכם למכונה רווחית?"
   * שתי בעיות. הוא שאלה רטורית, שסעיף 4 אוסר מ-14.11. והוא נושא מקף עם
   * רווחים כהפסקה, שנאסר באותו סעיף. "מכונה רווחית" גם מבטיח תוצאה במקום
   * לתאר תוכן.
   *
   * שלושה מופעים ולא אחד: טקסט הבלוק, ו-headline ו-name בגרף ה-JSON-LD.
   * זו הסיבה ש-expect הוא 3. אם הלכידה תשתנה והמספר יזוז, הבנייה תיעצר. */
  {
    id: 'lawyers-h1',
    find: /ייעוץ עסקי לעורכי דין - איך להפוך את המשרד שלכם למכונה רווחית\?/g,
    replace: 'ייעוץ עסקי לעורכי דין: איך להגדיל הכנסות מהמשרד בלי לעבוד יותר שעות',
    expect: 3,
    why: 'H1 שהוא שאלה רטורית עם מקף רווחים, שני סימני AI שנאסרו ב-14.11',
  },

  /* /שיווק-ממומן/, 13.12.2026, together with the expansion of that page. Two
   * slips in the captured copy, each checked to occur once on the whole site. */
  {
    id: 'ppc-youtube',
    find: /יוטיב ורוקו/g,
    replace: 'יוטיוב ורוקו',
    expect: 1,
    why: 'שגיאת כתיב: "יוטיב" במקום "יוטיוב"',
  },
  {
    id: 'ppc-bichlali',
    find: /ובכללי בליווי מלא|בגוגל או בכללי רשתות חברתיות/g,
    replace: (m) =>
      m === 'בגוגל או בכללי רשתות חברתיות' ? 'בגוגל או ברשתות חברתיות' : m.replace('בכללי', 'בכלל'),
    expect: 2,
    why: '"בכללי" במקום "ובכלל" ובמקום "ב": שתי שגיאות הקלדה באותו עמוד',
  },

  /* 16.12.2026 - עמודים יתומים (כלל 9א), בבקשת תומר. שלושה קישורים נכנסים
   * שנעטפים על משפטים שכבר בעמוד, ולא בפסקה הראשונה של שום עמוד (הפסקה
   * הראשונה הופכת לפתיח של ההירו, ושם קישורים לא נשמרים). */
  {
    id: 'inbound-entrepreneurs-from-startups',
    find: /יזמים שממהרים לגייס כספים/g,
    replace: '<a href="/ייעוץ-עסקי-ליזמים/">יזמים שממהרים לגייס כספים</a>',
    expect: 1,
    why: 'קישור נכנס לעמוד יתום (כלל 9א): /ייעוץ-עסקי-ליזמים/ מעמוד הסטארטאפים, על הטעות של יזמים שממהרים לגייס',
  },
  {
    id: 'inbound-entrepreneurs-from-opening',
    find: /שכל כך הרבה יזמים נופלים לתוכן/g,
    replace: 'שכל כך הרבה <a href="/ייעוץ-עסקי-ליזמים/">יזמים</a> נופלים לתוכן',
    expect: 1,
    why: 'קישור נכנס לעמוד יתום (כלל 9א): /ייעוץ-עסקי-ליזמים/ מעמוד פתיחת עסק, בפסקה על המלכודות של יזמים',
  },
  {
    id: 'inbound-marketing-consulting-from-small-business',
    find: /יועץ עסקי יכול לסייע לך להשיג את המטרות שלך\.<\/p>/g,
    replace:
      'יועץ עסקי יכול לסייע לך להשיג את המטרות שלך. מתי הצעד הנכון הוא דווקא <a href="/ייעוץ-שיווקי-מי-צריך-את-זה-ומתי/">ייעוץ שיווקי לעסקים קטנים</a>, ומה הוא כולל, פירטתי בעמוד נפרד.</p>',
    expect: 1,
    why: 'קישור נכנס לעמוד יתום (כלל 9א): התשובה לכותרת "האם ייעוץ שיווקי לעסקים קטנים מתאים לכל סוגי העסקים?" דיברה על ייעוץ עסקי בלבד',
  },

  /* 31.12.2026, לבקשת תומר: השנה בכותרות ובטקסט עוברת ל-2027. חייב להישאר הכלל
   * האחרון, כי כללים קודמים כותבים 2026. לא נוגע בתאריכים אמיתיים: כתובות,
   * חותמות זמן ו"עדכון אחרון: ינואר 2026" בתנאי השימוש. בשנה הבאה מעדכנים כאן. */
  {
    id: 'year-2027',
    find: /(?<![\d\/])(?<!ינואר )2026(?!\d|[-\/]\d)/g,
    replace: '2027',
    expect: 84,
    why: 'השנה הנוכחית בכותרות, במטא ובטקסט',
  },
]

/* ------------------------------------------------------- metadata fixes */

export const seoFixes = {
  /* -------------------------------- audit of 12.9.2026: thin or long meta */
  '/אודות/': {
    description:
      'אלעד שורתי, יועץ עסקי ומומחה שיווק, דיגיטל ובינה מלאכותית. מי אני, איך אני עובד, ולמה יועץ הוא לפני הכל חבר של העסק שבניתם.',
    why: 'התיאור היה "אודות אלעד שורתי. קצת עלי" - 25 תווים',
  },
  '/צרו-קשר/': {
    description:
      'רוצים לדבר על העסק? אפשר להשאיר פרטים, להתקשר או לכתוב בוואטסאפ. שיחת ההיכרות הראשונה היא בלי התחייבות.',
    why: 'התיאור היה "צרו קשר" - 7 תווים',
  },
  '/הצהרת-נגישות/': {
    description:
      'הצהרת הנגישות של אתר אלעד שורתי: מה הותאם באתר, לפי אילו תקנים, ואיך לפנות אם משהו אינו נגיש עבורכם.',
    why: 'התיאור היה "הצהרת נגישות" - 12 תווים',
  },
  '/מדיניות-פרטיות/': {
    description:
      'מדיניות הפרטיות של אתר אלעד שורתי: איזה מידע נאסף, למה הוא משמש, ואיך אפשר לפנות בבקשה לעיון או להסרה.',
    why: 'התיאור היה "מדיניות פרטיות" - 14 תווים',
  },
  '/תנאי-שימוש/': {
    description:
      'תנאי השימוש באתר אלעד שורתי: זכויות יוצרים, אחריות, שימוש בתכנים והכללים שחלים על הגלישה באתר.',
    why: 'התיאור היה "תנאי שימוש" - 10 תווים',
  },
  '/volume_up/': {
    title: 'ייעוץ עסקי מותאם אישית בעידן הדיגיטלי | אלעד שורתי',
    description:
      'מה זה ייעוץ עסקי מותאם אישית, למי הוא מתאים, ואיך בוחרים יועץ שיתאים לעסק שלכם ולשלב שבו אתם נמצאים.',
    why: 'כותרת של 93 תווים ותיאור של 29',
  },
  '/הכוח-המוסתר-שמאחורי-יעוץ-עסקי/': {
    title: 'הכוח המוסתר שמאחורי ייעוץ עסקי | אלעד שורתי',
    description:
      'ייעוץ עסקי משנה את דרך החשיבה בעסק, לא רק את המספרים. על חשיבה אסטרטגית, פתרונות מותאמים, והיתרונות שקשה לראות מבפנים.',
    why: 'התיאור היה 39 תווים, והכותרת נשאה את הכתיב החסר "יעוץ"',
  },
  '/למה-חשוב-אתר-אינטרנט-לעסק/': {
    description:
      'אתר אינטרנט עובד בשביל העסק 24 שעות ביממה. מה הוא באמת נותן, מתי כדאי להקים אחד, ומה מפסיד עסק שאין לו אתר.',
    why: 'התיאור היה 41 תווים',
  },
  '/פיתוח-שריר-המכירות-הגישה-המהפכנית-להצ/': {
    title: 'פיתוח שריר המכירות | הגישה שהופכת אנשי מקצוע למוכרים',
    why: 'כותרת של 117 תווים - נחתכת בתוצאות החיפוש',
  },
  '/הדרך-להפוך-לאיש-מכירות-יותר-טוב-10-טיפים/': {
    title: '10 טיפים להפוך לאיש מכירות טוב יותר | אלעד שורתי',
    why: 'כותרת של 87 תווים',
  },
  '/עולם-השיווק-בעידן-הבינה-המלאכותית-כל-מ/': {
    title: 'שיווק בעידן הבינה המלאכותית | כל מה שצריך לדעת',
    why: 'כותרת של 76 תווים',
  },
  '/פרסום-בלינקדאין-לעסקים/': {
    title: 'פרסום בלינקדאין לעסקים | לבנות סמכות ולהביא לקוחות',
    why: 'כותרת של 76 תווים',
  },
  '/בניית-אסטרטגיה-עסקית/': {
    title: 'בניית אסטרטגיה עסקית לכל סוגי העסקים | אלעד שורתי',
    why: 'כותרת של 66 תווים',
  },
  '/ייעוץ-לעסקים-קטנים/': {
    title: 'ייעוץ עסקי לעסקים קטנים | אסטרטגיה שמביאה תוצאות',
    why: 'כותרת של 66 תווים',
  },
  '/': {
    description:
      'אלעד שורתי - ייעוץ עסקי, שיווק דיגיטלי ובינה מלאכותית. ליווי לעסקים קטנים, בינוניים וחברות, מאסטרטגיה ועד ביצוע.',
    why: 'התיאור היה 169 תווים ונחתך בתוצאות החיפוש',
  },
  '/תיווך-עסקים/': {
    description:
      'תיווך עסקים - קנייה ומכירה של עסקים פעילים. איך מעריכים שווי, מה בודקים לפני שקונים, ואיך מוכרים עסק בלי לשרוף אותו.',
    why: 'התיאור היה 195 תווים',
  },

  '/ייעוץ-עסקי-לפתיחת-עסק/': {
    title: 'ייעוץ עסקי לפתיחת עסק חדש | ליווי מהרעיון להשקה | אלעד שורתי',
    description:
      'פותחים עסק חדש? אחרי שנים של ליווי עשרות יזמים, אני מלווה אתכם מהרעיון ועד ההשקה - בדיקת היתכנות, תוכנית עסקית וליווי בחודשים הראשונים.',
    why: 'הכותרת והתיאור היו של עמוד המכללות. ה-H1 והתוכן תמיד היו על פתיחת עסק.',
  },
  '/ייעוץ-שיווקי-מי-צריך-את-זה-ומתי/': {
    title: 'ייעוץ שיווקי | מי צריך את זה ומתי? | אלעד שורתי',
    why: 'הכותרת הייתה של עמוד האימון העסקי. התיאור, ה-H1 והתוכן על ייעוץ שיווקי.',
  },

  /* 17.11.2026. אושר על ידי תומר. זה לא תיקון של כותרת שבורה אלא ניסוי CTR
   * מכוון, ולכן ראוי שיירשם למה.
   *
   * הנתונים: ב-30 הימים שעד 16.11 העמוד קיבל 238 חשיפות על השאילתה הראשית
   * במיקום ממוצע 9.5, ו-267 חשיפות בסך הכול, עם **אפס קליקים** על כל 29
   * שאילתות עורכי הדין. במיקום כזה מצפים ל-5 עד 10 קליקים. התקלה היא לא
   * אינדוקס (העמוד מקבל חשיפות כל יום, וזו ההוכחה שהוא באינדקס) אלא שהכותרת
   * לא מרוויחה את הלחיצה.
   *
   * מה שהוחלף: 'ייעוץ עסקי לעורכי דין | להגדיל הכנסות מהמשרד ללא שעות נוספות?'
   * שאלה רטורית שמבטיחה תוצאה, כלומר בדיוק מה שכל מתחרה במיקומים 1-8 מבטיח,
   * ובדיוק סימן ה-AI שמדריך התוכן אסר ב-14.11.
   *
   * מה שנכנס: אמירה ולא הבטחה, והיא הטענה שהפסקה הפותחת של העמוד כבר טוענת
   * ("רוב עורכי הדין מתמקדים יותר מדי בפן המקצועי ומזניחים את הפן העסקי"),
   * כך שאין פער בין הכותרת לתוכן. 53 תווים, לא נחתך בעברית.
   *
   * התיאור לא נגעתי בו בכוונה. הוא חלש ("במאמר הבא תוכלו לקרוא על...") ותומר
   * לא אישר אותו, ולשנות את שניהם יחד היה גם מונע מאיתנו לדעת מה עבד. */
  '/ייעוץ-עסקי-לעורכי-דין/': {
    title: 'ייעוץ עסקי לעורכי דין | משרד טוב הוא לא בהכרח עסק טוב',
    /* התיאור הוחלף ב-18.11.2026. הקודם היה "ייעוץ עסקי לעורכי דין זה משהו
     * שעורכי דין רבים יחסית זונחים וזאת טעות חמורה. במאמר הבא תוכלו לקרוא על
     * משמעות הייעוץ עסקי" - שני שלישים ממנו הם הכרזה על מה שיבוא ("במאמר הבא
     * תוכלו לקרוא על"), שזו בדיוק ההכרזה-לפני-תוכן שסעיף 4א אוסר. החדש מונה
     * מה יש בעמוד, כי זה מה שסניפט אמור לעשות. */
    description:
      'ייעוץ עסקי לעורכי דין שמתחיל במספרים של המשרד: תמחור, תחומים רווחיים, סינון פניות ומעקב קבוע. כך מגדילים הכנסות בלי להוסיף עוד שעות עבודה.',
    why: 'אפס קליקים על 267 חשיפות במיקום 9.5. הכותרת הקודמת הייתה שאלה רטורית, והתיאור הכריז על מה שיבוא במקום לומר מה יש',
  },
  '/qa/': {
    title: 'שאלות ותשובות על ייעוץ עסקי | אלעד שורתי',
    description:
      'התשובות לשאלות שאני מקבל הכי הרבה על ייעוץ עסקי - מה זה כולל, למי זה מתאים, כמה זמן זה לוקח ואיך מתחילים.',
    why: 'הכותרת שפורסמה הייתה "שאלות תשובות עיצוב חדש" - הערת עבודה פנימית.',
  },
  '/פרוייקטים/': {
    description:
      'פרויקטים ולקוחות שליוויתי - אתרי תדמית וסחר, מיתוג ותוכן לעסקים בתחומי המשפט, הקוסמטיקה, הרפואה והייצור.',
    why: 'התיאור שפורסם היה כתובת של קובץ mp4, וזה מה שגוגל הציג.',
  },
  '/category/blog/': {
    description: 'מאמרים וטיפים על ייעוץ עסקי, שיווק דיגיטלי ובניית עסק - מאת אלעד שורתי.',
    why: 'התיאור היה "Your blog category", ברירת מחדל של וורדפרס באנגלית.',
  },
  '/category/בלוג-עסקי-מקצועי/': {
    description: 'הבלוג העסקי - מאמרים על ניהול, שיווק, מכירות ואסטרטגיה לעסקים קטנים ובינוניים.',
    why: 'התיאור היה המחרוזת "null".',
  },
  '/info-articles/': {
    description: 'מידע מקצועי וטיפים לשיווק ולהצלחה עסקית - מאמרים, מדריכים ותשובות מהשטח.',
    why: 'התיאור היה המחרוזת "null".',
  },
  '/טעויות-נפוצות-בניהול-תקציב/': {
    title: '4 טעויות נפוצות בניהול תקציב בעסק | מדריך למניעת כשלים',
    description:
      'ארבע טעויות שעשיתי בעצמי בניהול תקציב העסק - מלנהל הכל בראש ועד לא לעקוב אחרי המדדים הנכונים, ומה אני עושה אחרת היום.',
    why:
      'הכותרת הבטיחה 5 טעויות והתיאור הבטיח "5 כללי זהב". בעמוד יש ארבע טעויות ' +
      'ואין רשימת כללים בכלל. תיקנתי את שניהם למה שקיים, ולא המצאתי טעות חמישית.',
  },
  '/סוכני-ai/': {
    title: 'סוכני AI: הכל על סוכני בינה מלאכותית | אלעד שורתי',
    why: 'רווח לפני נקודתיים בכותרת.',
  },
  '/שיווק-ממומן/': {
    description:
      'שיווק ממומן בגוגל וברשתות החברתיות: איך בוחרים ערוץ, כמה מותר לשלם על ליד, ואיפה הכסף בורח אחרי הקליק. המדריך המעשי של אלעד שורתי.',
    why:
      'התיאור הבטיח "השיטות המובילות בשנת 2025" מתחת לכותרת של 2026, ולא תיאר את מה שבעמוד. ' +
      'הכותרת נשארת: היא זו שמדורגת. 13.12.2026, יחד עם הרחבת העמוד.',
  },
}

/* ------------------------------------------- list items split mid-sentence */

export const listJoins = [
  {
    page: '/ייעוץ-עסקי-למסעדות/',
    // One sentence published as two bullets: the first ends mid-clause with an
    // open parenthesis, the second starts mid-clause and closes it.
    startsWith: 'שיתופי פעולה עם משפיענים מקומיים',
    why: 'פריט רשימה שנחתך באמצע משפט - הסוגר נפתח בפריט אחד ונסגר בבא אחריו',
  },
]

/* ------------------------------------------- whole blocks to drop */

export const blockDrops = [
  {
    page: '/ייעוץ-עסקי-לאדריכלים/',
    // אותה פסקה פורסמה פעמיים ברצף, בהבדל של שתי מילים. הראשונה נשארת.
    match: /^לדעתי, האתגר המרכזי של אדריכלים רבים.*האדריכלות בעידן הדיגיטל מחייבת/,
    why: 'פסקה כפולה',
  },
  {
    page: '/volume_up/',
    // The article is about business consulting and then, without transition,
    // starts giving the reader SEO advice about their own website — keyword
    // placement, meta tags, Search Console — and signs off "בהצלחה!".
    // It reads as leftover output from a writing tool, not as part of the page.
    match: /מילות המפתח והביטויים הרלוונטיים|לאופטימיזציה של האתר שלך|השתמש במילות מפתח רלוונטיות|Search Console|^בהצלחה!$/,
    why: 'קטע עצות SEO שלא קשור לנושא המאמר, כולל סיום "בהצלחה!"',
  },
  {
    page: '/פיתוח-עסקי/',
    // A heading promising the difference between consulting and business
    // development, answered with lorem ipsum. The page answers that exact
    // question properly further down, under "ההבדל בין ייעוץ עסקי ליועצי
    // פיתוח עסקי" - so the placeholder section can go without losing anything.
    match: /^\s*ההבדל בין ייעוץ עסקי לפיתוח עסקי\s*$|^לורם איפסום/,
    why: 'כותרת עם טקסט לורם איפסום. התשובה האמיתית לאותה שאלה כבר מופיעה בהמשך העמוד.',
  },
  {
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    // ציטוט שנלכד כ-H2. הוא לא כותרת של שום דבר: אחריו מתחיל מיד סקשן אחר,
    // והוא היה ה-H2 הראשון בעמוד, כלומר הדבר הראשון שסורק רואה אחרי ה-H1.
    // נמחק כאן ונכנס מחדש כ-blockquote דרך blockInserts, באותו מקום.
    // הרגקס אומת כנגד הלכידה: הוא תופס בלוק אחד בדיוק בעמוד הזה.
    match: /החברה הכי בטוחה לעבוד בה היא זו שבונה את עצמה מחדש כל יום/,
    why: 'ציטוט שנלכד ככותרת H2. מוחזר כ-blockquote, כי הוא ציטוט ולא כותרת',
  },
]

/* ------------------------------------------------ blocks to insert */

/*
 * New content added between existing blocks of a migrated page. Nothing that
 * was captured is edited or removed: each insert names the block it follows,
 * and that block must be found exactly once or the build stops - so a
 * re-crawl that rewrites the anchor cannot drop new copy in the wrong place.
 */
export const blockInserts = [
  /* Inbound link (rule 9א) to the new page on delicatessens, 25.12.2026. The
   * importer sells to the shop by weight, and the shop sells less weight than
   * it bought; that is why pack size matters to it. No number, no client. */
  {
    id: 'importers-to-deli',
    page: '/ייעוץ-עסקי-לייבואנים/',
    after: /^מהניסיון שלי, חברות שמשקיעות בפיתוח מערכות ניהול/,
    why: 'קישור נכנס לעמוד החדש על מעדנייה: גודל היחידה שהיבואן מוכר קובע כמה משקל החנות תאבד',
    blocks: [
      {
        type: 'richtext',
        html: '<p>ביבוא מזון כדאי להסתכל גם על גודל היחידה. חנות קטנה שקונה גליל גבינה גדול מוכרת אותו לאט, וחלק מהמשקל מתייבש לפני שהגיע לקופה. יחידה קטנה יותר יכולה להתאים לה גם במחיר גבוה יותר לקילו. איך החשבון הזה נראה מהצד של החנות, בעמוד על <a href="/ייעוץ-עסקי-למעדנייה/">ייעוץ עסקי למעדנייה</a>.</p>',
      },
    ],
  },

  /* Two inbound links (rule 9א) to the new page on patisseries, 22.12.2026.
   * Both sit where the reader already meets a pastry supplier. The restaurants
   * page addresses אתם, the catering page addresses אתה. No number and no
   * claim about a client. */
  {
    id: 'restaurants-to-patisserie',
    page: '/ייעוץ-עסקי-למסעדות/',
    after: /^המסעדה המצליחה ביותר שליוויתי השנה/,
    why: 'קישור נכנס לעמוד החדש על קונדיטוריה, מתוך ההחלטה אם להכין קינוחים במטבח או לקנות',
    blocks: [
      {
        type: 'richtext',
        html: '<p>בקינוחים יש החלטה נוספת: להכין במטבח שלכם או לקנות מקונדיטוריה. קנייה מבחוץ מפנה ידיים בשעות הלחץ, והעלות של כל מנה ידועה מראש. לפני שסוגרים עם ספק שווה להבין איך נראה השבוע שלו, ועל זה כתבתי בעמוד על <a href="/ייעוץ-עסקי-לקונדיטוריה/">ייעוץ עסקי לקונדיטוריה</a>.</p>',
      },
    ],
  },
  {
    id: 'catering-to-patisserie',
    page: '/ייעוץ-עסקי-לקייטרינג/',
    after: /^זו נקודה שמייצרת שינוי כמעט מיידי/,
    why: 'קישור נכנס לעמוד החדש על קונדיטוריה: ספק הקינוחים מתמודד עם אותה שאלה, אילו הזמנות לקבל',
    blocks: [
      {
        type: 'richtext',
        html: '<p>אותה שאלה עולה גם אצל ספק הקינוחים שלך. עוגה מעוצבת אחת יכולה לתפוס אצלו את הידיים שהיו אמורות להכין לך מגשים לאותו סוף שבוע. איך קובעים שם תקרה להזמנות, תמצא בעמוד על <a href="/ייעוץ-עסקי-לקונדיטוריה/">ניהול עסקי של קונדיטוריה</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-ליועצי-משכנתאות/ - inbound link (rule 9א) to the new page on
   * real-estate brokers, 18.12.2026. A mortgage advisor and a broker meet the
   * same buyer, so the paragraph is about that referral relationship, written
   * from the advisor's side. No number, no claim about how many clients come
   * through brokers. */
  {
    id: 'mortgage-advisors-to-brokers',
    page: '/ייעוץ-עסקי-ליועצי-משכנתאות/',
    after: /^אחר כך בונים ביחד תוכנית עבודה מדויקת/,
    why: 'קישור נכנס לעמוד החדש על מתווכי נדל"ן, מתוך הקשר העסקי האמיתי: יועץ משכנתאות ומתווך פוגשים את אותו קונה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>חלק מהתוכנית הזו נוגע כמעט תמיד במתווכים. יועץ משכנתאות ומתווך פוגשים את אותו קונה, לפעמים באותו שבוע. מתווך שעובד עם יועץ קבוע יודע מי מהקונים שלו מוכן באמת, והיועץ מקבל פניות שכבר יודעות מה הן רוצות. על הצד של המתווך, ולמה קונה מוכן חוסך לו סיורים מיותרים, כתבתי בעמוד על <a href="/ייעוץ-עסקי-למתווכי-נדלן/">ייעוץ עסקי למתווכי נדל"ן</a>.</p>',
      },
    ],
  },

  /* /סוכני-ai/ - search phrases from Search Console, 16.12.2026: "בניית סוכן
   * ai" and "סוכני ai לעסקים" were not on the page. The page explains what an
   * agent is and what goes wrong, and never says where a business should
   * start, so that is the section added, right after the challenges it builds
   * on. Following the guide's rule for AI content, it states the cost and the
   * limit, not only the promise.
   *
   * Deliberately NOT claimed: that Elad builds agents for clients, any client
   * story, any number, any named tool. Nothing records any of it.
   * "סוכנים ai" (3 impressions) was not added: it is not grammatical Hebrew,
   * and the guide forbids planting errors. */
  {
    id: 'ai-agents-where-to-start',
    page: '/סוכני-ai/',
    after: /^זו לא רק שאלה טכנית/,
    why: 'הביטויים "בניית סוכן AI" ו"סוכני AI לעסקים", בסקשן שהעמוד לא כיסה: מאיפה עסק מתחיל',
    blocks: [
      { type: 'heading', level: 2, text: 'בניית סוכן AI לעסק: מאיפה מתחילים' },
      {
        type: 'richtext',
        html: '<p>אם אתם שוקלים בניית סוכן AI לעסק, תתחילו ממשימה אחת ולא מהכלי. משימה שחוזרת כל יום, ושאפשר לבדוק בקלות אם בוצעה נכון. למשל מענה ראשון לפנייה שנכנסה מהאתר, או תזכורת ללקוח שלא חזר אליכם על הצעת מחיר.</p><p>סוכן שאמור לעשות הכל כבר מהיום הראשון הוא הדרך הכי מהירה לאכזבה.</p><p>סוכני AI לעסקים קטנים חשופים לאותן בעיות שתיארתי למעלה. סוכן שמקבל גישה לתיבת המייל או ליומן יכול לטעות בשמכם, מול לקוח אמיתי. לכן בהתחלה הייתי משאיר כל פעולה שיוצאת ללקוח לאישור של בן אדם, ומשחרר רק אחרי שראיתם שהסוכן עושה את העבודה נכון לאורך זמן.</p><p>ותכניסו לחשבון גם את הזמן שלכם. ההגדרה והבדיקות לוקחות יותר ממה שנראה בהדגמה, והחיסכון מתחיל רק אחריהן.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לקוסמטיקאיות/ - six search phrases requested by Tomer
   * (15.9.2026), added as new sections with angles the page does not already
   * cover: marketing from the calendar, the brand side of the market, and
   * one-off consulting versus ongoing guidance. */
  {
    id: 'cosmetics-marketing-from-the-calendar',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^מה לעשות, היום אי אפשר בלי זה/,
    why: 'הביטוי "שיווק לקוסמטיקאיות", בזווית שהעמוד לא מכסה: שיווק שנבנה מהשעות הריקות ביומן ולא מכמות הפוסטים',
    blocks: [
      { type: 'heading', level: 3, text: 'שיווק לקוסמטיקאיות מתחיל ביומן, לא באינסטגרם' },
      {
        type: 'richtext',
        html: '<p>מה שאני פוגש שוב ושוב זו קוסמטיקאית שמעלה פוסט כל יום, ועדיין יש לה חורים ביומן בימי שלישי בבוקר. הבעיה היא לא כמות התוכן. הבעיה היא שהשיווק נבנה הפוך: קודם מפרסמים, ורק אחר כך בודקים מה בכלל צריך למלא.</p><p>לפני הפוסט הבא, תענו לעצמכן על שלוש שאלות:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '<strong>איזה טיפול</strong> אתן רוצות למכור יותר - לא איזה טיפול הכי יפה לצלם.',
          '<strong>אילו שעות</strong> ריקות אצלכן באופן קבוע, ומי הלקוחה שפנויה דווקא אז.',
          '<strong>מאיפה הגיעה</strong> כל לקוחה חדשה. פשוט שואלים בזמן קביעת התור, ורושמים.',
        ],
      },
      {
        type: 'richtext',
        // The last sentence is the inbound link to /שיווק-לקוסמטיקאיות/ (rule
        // 9א), added 19.9.2026. This section and that page share a search
        // phrase; pointing from here tells Google which one leads.
        html: '<p>התשובות האלה הופכות את השיווק ממשהו שעושים כי צריך, לכלי שממלא את היומן. אחרי כמה שבועות של רישום כבר רואים לאן שווה להשקיע ומה אפשר להפסיק. את כל הדרך של לקוחה חדשה, מהחיפוש בגוגל ועד ההמלצה, פירטתי ב<a href="/שיווק-לקוסמטיקאיות/">מדריך השיווק המלא לקליניקה</a>.</p>',
      },
    ],
  },
  /* /ייעוץ-עסקי-לקוסמטיקאיות/ - the phrase "ייעוץ עסקי לקליניקות אסתטיקה",
   * requested 5.11.2026. It sits after the time-management section because
   * that section raises the hours ceiling and stops there; the step up to a
   * clinic is the other answer to it, and the natural home for the phrase.
   *
   * Kept clear of what the page already owns (branding, pricing, time,
   * marketing, retention) and of the cosmetics-companies insert, which is about
   * brands and products rather than rooms. Also kept clear of the authored
   * sector pages: the economics here are utilisation and someone else's hands,
   * not the hours ceiling of /ייעוץ-עסקי-לפסיכולוגים/.
   *
   * Voice follows the host page: אתן, direct, concrete. No invented numbers. */
  {
    id: 'cosmetics-aesthetic-clinics',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^יאללה, בואו נדבר/,
    why: 'הביטוי "ייעוץ עסקי לקליניקות אסתטיקה", בזווית של נקודת המעבר מקליניקה של אדם אחד לקליניקה עם חדרים ועובדות',
    blocks: [
      { type: 'heading', level: 2, text: 'מתי הקליניקה מפסיקה להיות רק אתן' },
      {
        type: 'richtext',
        html: '<p>יש רגע בכל קליניקה שעובדת טוב שבו היומן פשוט נגמר. כל השעות תפוסות, אין לאן להכניס עוד לקוחה, ומכאן יש שתי דרכים בלבד: להעלות מחיר, או להפסיק להיות הידיים היחידות. הדרך השנייה נשמעת טבעית, והיא משנה את העסק מהיסוד.</p><p>ייעוץ עסקי לקליניקות אסתטיקה עוסק בדיוק בנקודת המעבר הזו. ברגע שיש חדר שני ועובדת, הכלכלה של העסק מפסיקה להיות השעות שלכן כפול המחיר שלכן והופכת לתפוסה. חדר ריק עולה בדיוק כמו חדר מלא, והציוד שקניתן ממשיך להיות מוחזר גם בשבוע חלש.</p><p>והקוסמטיקאית הראשונה שתעסיקו היא לא עוד זוג ידיים. היא המוניטין שלכן, בידיים של מישהי אחרת.</p>',
      },
      {
        type: 'richtext',
        html: '<p>שלושה דברים ששווה לבדוק לפני הצעד:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'האם המחיר מכסה שעה של עובדת ולא רק שעה שלכן. זה חישוב אחר לגמרי, ורוב המחירונים לא עברו אותו.',
          'מה זמן ההחזר של הציוד בטיפולים, לא בחודשים. מספר חודשים לא אומר כלום בלי לדעת כמה טיפולים באמת נכנסים בחודש.',
          'מי עונה לטלפון כששתיכן בתוך טיפול. כאן קליניקות מאבדות את רוב הפניות, והן אפילו לא יודעות שזה קרה.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>ואם התשובות לא ברורות - זה סימן טוב לעצור ולא לדחוף. צמיחה היא לא תמיד הכיוון הנכון, ולפעמים מחיר גבוה יותר בחדר אחד עדיף על שני חדרים בינוניים.</p>',
      },
    ],
  },

  /* A photo from the same shoot as lib/portraits.mjs, sent by Tomer on
   * 17.12.2026: Elad at a table in a cosmetics clinic, talking with a woman
   * across a laptop, treatment bed and skincare shelves behind them. It goes
   * under "מלווה עסקי לקוסמטיקאית", the heading that names the scene, after
   * the pricing paragraph and before the next H2.
   *
   * Landscape, column width, no caption. The alt describes the frame only:
   * who the woman is and whose clinic it is were not supplied, so neither is
   * named and no client is implied. */
  {
    id: 'cosmetics-clinic-photo',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^בלי להסתבך - המחירים שלכן חייבים לשקף את האיכות/,
    why: 'תמונה של אלעד בפגישה בתוך קליניקה קוסמטית, מתחת לכותרת "מלווה עסקי לקוסמטיקאית"',
    blocks: [
      {
        type: 'image',
        src: '/assets/images/elad/elad-shurati-clinic.jpg',
        alt: 'אלעד שורתי יושב ליד שולחן בקליניקה קוסמטית ומדבר עם אישה מול מחשב נייד, וברקע מיטת טיפולים ומדף מוצרי טיפוח',
        width: 1448,
        height: 1086,
      },
    ],
  },
  {
    id: 'cosmetics-companies-side',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^זוהי דוגמה מצוינת לאסטרטגיית צמיחה אורגנית/,
    why: 'הביטוי "ייעוץ לחברות קוסמטיקה", מעוגן בלקוח אמיתי מ-projects.json (Odem-care, אתר חנות למותג קוסמטיקה) - וגם קישור התוכן הראשון לעמוד הלקוח (כלל 9א)',
    blocks: [
      { type: 'heading', level: 2, text: 'הצד השני של המדף: ייעוץ לחברות קוסמטיקה' },
      {
        type: 'richtext',
        html: '<p>קוסמטיקאיות הן רק צד אחד של התעשייה. עבדתי גם עם הצד שמייצר את המוצרים עצמם - <a href="/לקוחות/odem-care/">Odem-care</a>, מותג קוסמטיקה ישראלי שמבוסס על מיקרו-אצות, שעבורו בניתי את אתר החנות.</p><p>העבודה עם מותג שונה מהעבודה עם קליניקה. קליניקה מוכרת שעות של טיפול, ומותג מוכר מוצר שצריך לעבור מהמדף לבית של הלקוחה. לכן השאלות אחרות: האם מוכרים ישירות ללקוחה או דרך קוסמטיקאיות, ואיך מסבירים רכיב שאף אחד לא שמע עליו בלי להישמע כמו עלון פרסומי.</p><p>וזה נוגע גם לכן. בחירת סדרת מוצרים לקליניקה היא החלטה עסקית, לא רק מקצועית. כדאי לבדוק כמה נשאר לכן ממכירה של מוצר ללקוחה הביתה, האם יש בלעדיות באזור, ומה החברה נותנת מעבר למוצר - הדרכות, חומרים שיווקיים או הפניות.</p>',
      },
    ],
  },
  {
    id: 'cosmetics-consulting-or-guidance',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^ומשהו אחרון לסיכום - תשקיעו בלקוחות הקיימים שלכן/,
    why: 'הביטויים "ליווי עסקי לקוסמטיקאית", "ליווי עסקי לקוסמטיקאיות", "יועץ עסקי לקוסמטיקאית" ו"יועץ עסקי לקוסמטיקאיות", בזווית של החלטה: ייעוץ נקודתי מול ליווי, ואיך בוחרים יועץ',
    blocks: [
      { type: 'heading', level: 2, text: 'ייעוץ נקודתי או ליווי עסקי לקוסמטיקאית?' },
      {
        type: 'richtext',
        html: '<p>כדאי להבין את ההבדל לפני שמרימים טלפון. ייעוץ נקודתי מתאים כשיש שאלה אחת ברורה, כמו מחירון חדש או ההחלטה אם לשכור חדר נוסף. ליווי מתמשך מתאים כשהבעיה היא לא החלטה אחת אלא הרגלים: יומן שמתמלא בלי תכנון, מחירים שלא עודכנו, שיווק שקורה רק כשיש זמן.</p><p>הרגלים לא משתנים בפגישה אחת. לכן ליווי עסקי לקוסמטיקאיות בנוי על מעקב: בכל מפגש בודקים מה בוצע, מה עבד ומה מתקנים. זה מה שמחזיק את השינוי גם אחרי ההתלהבות של השבוע הראשון.</p>',
      },
      { type: 'heading', level: 3, text: 'איך בוחרים יועץ עסקי לקוסמטיקאית?' },
      {
        type: 'richtext',
        html: '<p>לא כל יועץ עסקי לקוסמטיקאיות מכיר באמת את העולם הזה. שלוש שאלות שיעזרו לכן לבדוק כבר בשיחה הראשונה:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'האם הוא שואל כמה אתן מרוויחות על כל טיפול, ולא רק מה המחזור החודשי?',
          'האם הוא מבין איך נראה יומן של קליניקה - טיפולים באורכים שונים, ביטולים של הרגע האחרון ועונות חזקות וחלשות?',
          'האם יוצאים מהפגישה עם משימות ותאריכים, או רק עם השראה?',
        ],
      },
    ],
  },

  /* /ייעוץ-עסקי-למטפלים/ - an illustration, not a diagram and not a photograph.
   *
   * A photograph of a therapy room would have to be licensed stock, and stock
   * is the exact "generic" this was asked to avoid. A flat vector scene built
   * from the site's own tokens stays on brand, stays sharp at any size, and
   * costs nothing to license.
   *
   * It sits under the line "הבעיה כמעט אף פעם לא נמצאת בטיפול עצמו. היא נמצאת
   * בניהול", and shows the management itself: a week of slots, some filled, some
   * never sold, some booked and lost. The settings panel in front carries the
   * cause - two switches set, two not. Orange marks only the hours that fell. */
  {
    id: 'therapists-page-room-illustration',
    page: '/ייעוץ-עסקי-למטפלים/',
    after: /^הבעיה כמעט אף פעם לא נמצאת בטיפול עצמו/,
    why: 'העמוד פותח בטענה שהבעיה אינה בטיפול אלא בניהול; התמונה מראה את הניהול עצמו - יומן, הגדרות, ושעות שנפלו',
    blocks: [
      {
        type: 'figure',
        caption:
          'היומן של הקליניקה, וההגדרות שמאחוריו. השעות שנפלו לא נולדו בחדר הטיפולים - הן נולדו במה שלא הוגדר מראש.',
        html: `<svg class="diagram__svg" viewBox="0 0 680 440" role="img" aria-labelledby="th-room-title th-room-desc">
  <title id="th-room-title">היומן של הקליניקה, וההגדרות שמאחוריו</title>
  <desc id="th-room-desc">תצוגה סכמטית של מערכת ניהול קליניקה. במרכז חלון עם יומן שבועי: רוב המשבצות מלאות, כמה ריקות, וכמה מסומנות בקו מקווקו כשעות שנקבעו ובוטלו. לפניו צף חלונית הגדרות עם ארבעה מתגים - שניים דלוקים ושניים כבויים. תג כתום אחד מסמן את אחת השעות שאבדו. הציור מראה שהחורים ביומן נולדים בהגדרות, לא בטיפול.</desc>

  <defs>
    <linearGradient id="th-room-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" class="diagram__grad-warm"/>
      <stop offset="0.5" class="diagram__grad-pale"/>
      <stop offset="1" class="diagram__grad-cool"/>
    </linearGradient>
    <pattern id="th-room-dots" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle class="diagram__dot-grid" cx="10" cy="10" r="1.5"/>
    </pattern>
    <filter id="th-room-shadow" x="-25%" y="-25%" width="150%" height="150%">
      <feDropShadow class="diagram__shadow-stop" dx="0" dy="12" stdDeviation="16"/>
    </filter>
  </defs>

  <rect x="0" y="0" width="680" height="440" rx="24" fill="url(#th-room-bg)"/>
  <rect x="0" y="0" width="680" height="440" rx="24" fill="url(#th-room-dots)"/>

  <rect class="diagram__card" x="160" y="44" width="496" height="348" rx="18" filter="url(#th-room-shadow)"/>
  <circle class="diagram__dot-soft" cx="186" cy="68" r="4.5"/>
  <circle class="diagram__dot-soft" cx="202" cy="68" r="4.5"/>
  <circle class="diagram__dot-soft" cx="218" cy="68" r="4.5"/>
  <rect class="diagram__slot--empty" x="238" y="58" width="400" height="20" rx="10"/>
  <rect class="diagram__slot--empty" x="160" y="94" width="496" height="2"/>

  <rect class="diagram__slot" x="184" y="120" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="184" y="162" width="80" height="34" rx="9"/>
  <rect class="diagram__slot diagram__slot--lost" x="184" y="204" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="184" y="246" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="184" y="288" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="184" y="330" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="276" y="120" width="80" height="34" rx="9"/>
  <rect class="diagram__slot diagram__slot--lost" x="276" y="162" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="276" y="204" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="276" y="246" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="276" y="288" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="276" y="330" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="368" y="120" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="368" y="162" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="368" y="204" width="80" height="34" rx="9"/>
  <rect class="diagram__slot diagram__slot--lost" x="368" y="246" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="368" y="288" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="368" y="330" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="460" y="120" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="460" y="162" width="80" height="34" rx="9"/>
  <rect class="diagram__slot diagram__slot--lost" x="460" y="204" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="460" y="246" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="460" y="288" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="460" y="330" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="552" y="120" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="552" y="162" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="552" y="204" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="552" y="246" width="80" height="34" rx="9"/>
  <rect class="diagram__slot" x="552" y="288" width="80" height="34" rx="9"/>
  <rect class="diagram__slot--empty" x="552" y="330" width="80" height="34" rx="9"/>

  <circle class="diagram__badge" cx="466" cy="208" r="11"/>
  <rect class="diagram__knob" x="464.8" y="202" width="2.4" height="7" rx="1.2"/>
  <circle class="diagram__knob" cx="466" cy="213" r="1.6"/>

  <circle class="diagram__badge" cx="374" cy="250" r="11"/>
  <rect class="diagram__knob" x="372.8" y="244" width="2.4" height="7" rx="1.2"/>
  <circle class="diagram__knob" cx="374" cy="255" r="1.6"/>

  <rect class="diagram__card" x="40" y="150" width="244" height="200" rx="18" filter="url(#th-room-shadow)"/>
  <circle class="diagram__chip" cx="256" cy="182" r="15"/>
  <circle class="diagram__knob" cx="256" cy="182" r="5"/>
  <rect class="diagram__slot--empty" x="120" y="177" width="116" height="10" rx="5"/>

  <rect class="diagram__slot--empty" x="234" y="203" width="26" height="26" rx="8"/>
  <rect class="diagram__slot--empty" x="118" y="211" width="104" height="10" rx="5"/>
  <rect class="diagram__chip" x="58" y="205" width="38" height="22" rx="11"/>
  <circle class="diagram__knob" cx="86" cy="216" r="8"/>

  <rect class="diagram__slot--empty" x="234" y="237" width="26" height="26" rx="8"/>
  <rect class="diagram__slot--empty" x="118" y="245" width="88" height="10" rx="5"/>
  <rect class="diagram__chip" x="58" y="239" width="38" height="22" rx="11"/>
  <circle class="diagram__knob" cx="86" cy="250" r="8"/>

  <rect class="diagram__slot--empty" x="234" y="271" width="26" height="26" rx="8"/>
  <rect class="diagram__slot--empty" x="118" y="279" width="104" height="10" rx="5"/>
  <rect class="diagram__slot--empty" x="58" y="273" width="38" height="22" rx="11"/>
  <circle class="diagram__knob" cx="68" cy="284" r="8"/>

  <rect class="diagram__slot--empty" x="234" y="305" width="26" height="26" rx="8"/>
  <rect class="diagram__slot--empty" x="118" y="313" width="76" height="10" rx="5"/>
  <rect class="diagram__slot--empty" x="58" y="307" width="38" height="22" rx="11"/>
  <circle class="diagram__knob" cx="68" cy="318" r="8"/>

  <circle class="diagram__chip" cx="88" cy="380" r="28" filter="url(#th-room-shadow)"/>
  <circle class="diagram__knob" cx="88" cy="372" r="5"/>
  <path class="diagram__knob" d="M79 390 a9 9 0 0 1 18 0 z"/>
</svg>`,
      },
    ],
  },

  /* /ייעוץ-עסקי-למטפלים/ - the page states its own mechanism in prose:
   * "כשיש גבולות, תמחור נכון ומבנה ברור: המטפל רגוע יותר, הטיפול מדויק יותר".
   * That is a causal claim, which is what a drawing can carry and a paragraph
   * cannot - so the figure goes directly after it and says the same thing from
   * the other side: what the outer layer fails to hold, the inner one absorbs.
   *
   * The shape is nested containment, which no other page on the site uses, and
   * the orange arrow is the one element the argument turns on (see
   * .claude/skills/page-visual/reference.md on the colour grammar).
   *
   * The page is migrated, so not a word of its copy is touched - the figure is
   * spliced in between two captured blocks. */
  {
    id: 'therapists-page-containment-figure',
    page: '/ייעוץ-עסקי-למטפלים/',
    after: /^כשיש גבולות, תמחור נכון ומבנה ברור/,
    why: 'העמוד מנסח מנגנון סיבתי בפרוזה ואין בו שום ויזואל; התרשים מראה אותו מהצד השני',
    blocks: [
      {
        type: 'figure',
        caption:
          'שלוש שכבות בקליניקה. כשהגדרה חסרה בשכבה החיצונית, הלחץ לא נעצר שם - הוא ממשיך פנימה, אל המטפל ואל הטיפול עצמו.',
        html: `<svg class="diagram__svg" viewBox="0 0 680 560" role="img" aria-labelledby="th-layers-title th-layers-desc">
  <title id="th-layers-title">מה שהמסגרת לא מחזיקה, הטיפול סופג</title>
  <desc id="th-layers-desc">שלוש שכבות מקוננות של קליניקה. על דופן השכבה החיצונית, המסגרת העסקית, יושבים ארבעה שערים: תמחור, ביטולים, גבולות זמן וסינון התאמה. שלושה מהם סגורים, ואחד - גבולות הזמן - משורטט בקו מקווקו ונשאר פתוח. דרכו יורד חץ כתום שחוצה את שכבת המטפל ומגיע עד לשכבת הטיפול שבמרכז. הציור אומר שלחץ שהמסגרת לא עצרה אינו נעלם, אלא נספג בשכבות הפנימיות.</desc>

  <text class="diagram__eyebrow" x="650" y="54" text-anchor="start">הקליניקה כמערכת</text>
  <text class="diagram__head" x="650" y="94" text-anchor="start">מה שהמסגרת לא מחזיקה, הטיפול סופג</text>
  <rect class="diagram__rule" x="584" y="104" width="66" height="5" rx="2.5"/>

  <rect class="diagram__box" x="30" y="160" width="620" height="360" rx="36"/>

  <rect class="diagram__cell" x="510" y="122" width="132" height="76" rx="22"/>
  <rect class="diagram__icon" x="562" y="136" width="28" height="17" rx="4"/>
  <circle class="diagram__icon" cx="576" cy="144.5" r="4"/>
  <text class="diagram__note" x="576" y="188" text-anchor="middle">תמחור</text>

  <rect class="diagram__cell" x="364" y="122" width="132" height="76" rx="22"/>
  <rect class="diagram__icon" x="417" y="133" width="26" height="22" rx="4"/>
  <line class="diagram__icon" x1="417" y1="140" x2="443" y2="140"/>
  <line class="diagram__icon" x1="424" y1="145" x2="436" y2="152"/>
  <line class="diagram__icon" x1="436" y1="145" x2="424" y2="152"/>
  <text class="diagram__note" x="430" y="188" text-anchor="middle">ביטולים</text>

  <rect class="diagram__cell diagram__cell--open" x="218" y="122" width="132" height="76" rx="22"/>
  <circle class="diagram__icon diagram__icon--alert" cx="284" cy="144" r="13"/>
  <polyline class="diagram__icon diagram__icon--alert" points="284,136 284,144 291,148"/>
  <text class="diagram__note" x="284" y="188" text-anchor="middle">גבולות זמן</text>

  <rect class="diagram__cell" x="72" y="122" width="132" height="76" rx="22"/>
  <polygon class="diagram__icon" points="125,134 151,134 141,146 141,157 135,153 135,146"/>
  <text class="diagram__note" x="138" y="188" text-anchor="middle">סינון התאמה</text>

  <polygon class="diagram__icon" points="618,220 629,225 629,234 618,241 607,234 607,225"/>
  <text class="diagram__step" x="592" y="238" text-anchor="start">המסגרת העסקית</text>

  <rect class="diagram__box diagram__box--surface" x="130" y="272" width="420" height="198" rx="30"/>
  <circle class="diagram__icon" cx="518" cy="298" r="6"/>
  <path class="diagram__icon" d="M507 314 a11 11 0 0 1 22 0"/>
  <text class="diagram__step" x="492" y="312" text-anchor="start">המטפל</text>

  <rect class="diagram__box diagram__box--intent" x="226" y="348" width="228" height="104" rx="24"/>
  <text class="diagram__step" x="340" y="408" text-anchor="middle">הטיפול</text>

  <line class="diagram__line diagram__line--rising" x1="284" y1="206" x2="284" y2="326"/>
  <polygon class="diagram__tip diagram__tip--alert" points="284,350 271,324 297,324"/>
  <text class="diagram__note" x="262" y="252" text-anchor="start">הלחץ עובר</text>
</svg>`,
      },
    ],
  },

  /* /ייעוץ-עסקי-למטפלים/ - the broad clinic page. /ייעוץ-עסקי-לפסיכולוגים/
   * was published 28.10.2026 under it, and needs an editorial inbound link
   * (rule 9א) rather than being born orphaned. The paragraph is short on
   * purpose: the therapists page is 430 words and the point is to route a
   * reader, not to pad it. */
  {
    id: 'therapists-page-link-to-psychologists',
    page: '/ייעוץ-עסקי-למטפלים/',
    after: /^אם אתם מרגישים שאתם מטפלים טוב/,
    why: 'קישורי תוכן נכנסים לעמודי התחום, ומיון של הקורא לעמוד הנכון לו',
    blocks: [
      {
        type: 'richtext',
        html: '<p>ואם אתם פסיכולוגים, יש דברים שנכונים רק לכם. התואר ותארי המומחיות מוגנים בחוק, הפרסום כפוף לסעיף נפרד, ותמהיל השעות נראה אחרת כשיש קופות וועדות בתמונה. כתבתי על זה בנפרד בעמוד על <a href="/ייעוץ-עסקי-לפסיכולוגים/">ייעוץ עסקי לפסיכולוגים</a>.</p>',
      },
      {
        type: 'richtext',
        html: '<p>ואם אתם דיאטנים, הבעיה העסקית שלכם נמצאת במקום אחר לגמרי: לא בהבאת מטופלים אלא בנשירה אחרי הפגישה השנייה. גם התואר שלכם מוגן בחוק, וזה בידול שרוב הקליניקות לא משתמשות בו. הפירוט בעמוד על <a href="/ייעוץ-עסקי-לדיאטנים/">ייעוץ עסקי לדיאטנים</a>.</p>',
      },
      {
        type: 'richtext',
        html: '<p>ולפיזיותרפיסטים יש בעיה שלישית, שאינה דומה לשתיהן: העבודה נעשית היום והכסף מגיע מגורם שלישי חודשים אחר כך. קליניקה עמוסה יכולה להיות בלי מזומן, וזה נושא בפני עצמו בעמוד על <a href="/ייעוץ-עסקי-לפיזיותרפיסטים/">ייעוץ עסקי לפיזיותרפיסטים</a>.</p>',
      },
    ],
  },

  /* /אודות/ - the page every byline now points at, so it has to do what Google
   * asks an author page to do: say what the person writes about. It was also
   * one of the twelve pages under 300 words. The links double as editorial
   * links to two pages that had none (26.10.2026). */
  {
    id: 'about-page-what-i-write-about',
    page: '/אודות/',
    after: /^הראיה השיווקית לצד קידום המכירות/,
    why: 'עמוד אודות הוא עמוד המחבר של האתר. הוספת "על מה אני כותב" נותנת לקורא ולגוגל את הרקע שחסר, ומחברת שני עמודים מנותקים',
    blocks: [
      { type: 'heading', level: 2, text: 'על מה אני כותב כאן' },
      {
        type: 'richtext',
        html: '<p>רוב מה שכתוב באתר הזה לא נולד מול מסך, אלא בפגישות עם בעלי עסקים. אלה התחומים שאני עוסק בהם, וגם אלה שעליהם אני כותב:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '<strong>ייעוץ וליווי עסקי</strong> - <a href="/ייעוץ-לעסקים-קטנים/">לעסקים קטנים</a> ולחברות, מאסטרטגיה ועד ביצוע.',
          '<strong>שיווק ופרסום</strong> - <a href="/בניית-אסטרטגיה-שיווקית/">בניית אסטרטגיה שיווקית</a> ו<a href="/שיווק-ממומן/">שיווק ממומן</a>.',
          '<strong>דיגיטל</strong> - <a href="/בניית-אתרים/">בניית אתרים</a>, ומה שצריך לקרות אחרי שהאתר עולה לאוויר.',
          '<strong>בינה מלאכותית</strong> - <a href="/סוכני-ai/">סוכני AI</a> ומה הם באמת משנים בעסק.',
          '<strong>אימון ומנטורינג</strong> - <a href="/אימון-עסקי/">אימון עסקי</a> מול ייעוץ, ומתי כל אחד מהם מתאים.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>כל עמוד באתר נושא את שמי, ואפשר להגיע ממנו לכאן. זה מכוון: מי שקורא עצה עסקית ראוי שידע מי נתן אותה ועל סמך מה.</p>',
      },
    ],
  },

  /* /בניית-אתרים/ - the service page linked to none of the field-specific
   * website pages, which left them with almost no inbound links (rule 9א,
   * 18.10.2026). One paragraph at the end of the body, before the FAQ. */
  {
    id: 'website-service-links-to-field-pages',
    page: '/בניית-אתרים/',
    after: /^שאלות ותשובות$/,
    before: true,
    why: 'עמוד השירות הראשי לא קישר לאף עמוד תחום. פסקה אחת שמקשרת לאדריכלים ולאירועים, ונותנת לשניהם קישור נכנס מהעמוד הרלוונטי ביותר',
    blocks: [
      {
        type: 'richtext',
        html: '<p>ויש תחומים שבהם לאתר יש חוקים משלו. במשרד אדריכלות האתר הוא תיק העבודות עצמו, בעסק אירועים הוא כלי שמוכר תאריכים, בחברת נדל"ן הוא רץ בקצב של מלאי שמשתנה, ובבית מלון הוא נלחם על ההזמנה מול הערוצים החיצוניים. על כל אחד מהם כתבתי בנפרד: <a href="/בניית-אתרים-לאדריכלים/">אדריכלים</a>, <a href="/בניית-אתרים-לאירועים/">אירועים</a>, <a href="/בניית-אתר-לחברת-נדלן/">חברת נדל"ן</a> ו<a href="/בניית-אתר-לבית-מלון/">בית מלון</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לאדריכלים/ - "ייעוץ עסקי לאדריכלי נוף", requested by Tomer
   * (15.9.2026). Nothing on the site mentions landscape architecture, so the
   * section covers what is specific to it as a business rather than restating
   * the page's general advice for architects. */
  {
    id: 'architects-landscape',
    page: '/ייעוץ-עסקי-לאדריכלים/',
    after: /^מהניסיון שלי, שיווק נכון הוא המפתח להצלחה/,
    why: 'הביטוי "ייעוץ עסקי לאדריכלי נוף", בזווית שהעמוד לא מכסה: מי מביא את העבודה, תשלום שתלוי בפרויקט של מישהו אחר, פיקוח שלא מתומחר, ותיק עבודות שנראה הכי טוב רק אחרי שהצמחייה גדלה',
    blocks: [
      { type: 'heading', level: 2, text: 'ייעוץ עסקי לאדריכלי נוף: כשהעבודה מגיעה בסוף הפרויקט' },
      {
        type: 'richtext',
        html: '<p>אדריכלות נוף נשמעת כמו עוד תחום בתוך עולם האדריכלות, אבל מבחינה עסקית היא עובדת אחרת. אדריכל נוף מגיע לא פעם דרך אדריכל הבניין או היזם, ולא ישירות מהלקוח. לוחות הזמנים שלו תלויים בפרויקט שהוא לא מנהל, והביצוע בשטח מגיע בשלב האחרון - בדיוק כשהתקציב של כולם כבר מתוח.</p><p>וזה משנה את השאלות העסקיות שכדאי לשאול:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '<strong>מי מביא את העבודה?</strong> אם רוב הפרויקטים מגיעים משניים או שלושה אדריכלים ויזמים, העסק תלוי בהם יותר ממה שנראה. כדאי לבנות קשר ישיר גם עם <a href="/ייעוץ-עסקי-לקבלנים/">קבלנים</a> ויזמים, ולא רק דרך מי שהזמין את התכנון.',
          '<strong>על מה משולם כל שלב?</strong> כשהתשלום צמוד לסיום הבנייה, התזרים של המשרד נקבע לפי הקצב של מישהו אחר. עדיף לקשור את שכר הטרחה לאבני הדרך של התכנון עצמו - סקיצה, תכנית מפורטת ותכניות לביצוע.',
          '<strong>האם הפיקוח מתומחר?</strong> ביקורים בשטח בזמן הביצוע הם חלק מהאחריות המקצועית. כשהם לא מוגדרים בהצעת המחיר, הם הופכים לשעות עבודה בחינם.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>יש גם אתגר שיווקי שייחודי לתחום: גינה נראית במיטבה רק אחרי שהצמחייה גדלה, לפעמים שנה או שנתיים אחרי המסירה. מי שמצלם את הפרויקט ביום המסירה מציג את העבודה שלו בגרסה החלשה ביותר שלה. כדאי לתכנן מראש צילום חוזר לפרויקטים נבחרים, ולבקש מהלקוח אישור לחזור לשטח כבר כשחותמים על ההסכם.</p>',
      },
    ],
  },

  /* /פיתוח-עסקי/ - one of the better-linked pages on the site, and the last
   * section on it already separates consulting from development in the
   * abstract. /ייעוץ-עסקי-ליועצי-מס/ was published 9.11.2026 and needed an
   * editorial inbound link (rule 9א); the nearest page by subject,
   * /ייעוץ-עסקי-לרואי-חשבון/, is authored and capped at three outbound links,
   * so the second link comes from here instead. The paragraph earns its place
   * on its own: the generic distinction above it is exactly the kind of thing
   * that means nothing until it is put against one real practice. */
  {
    id: 'bizdev-page-link-to-tax-advisors',
    page: '/פיתוח-עסקי/',
    after: /^בעוד ייעוץ עסקי מתמקד/,
    why: 'קישור תוכן נכנס לעמוד חדש, והמחשה של הבחנה שנאמרה עד כה רק באופן כללי',
    blocks: [
      {
        type: 'richtext',
        html: '<p>במשרד מקצועי ההבחנה הזאת מפסיקה להיות תיאורטית מהר מאוד. אצל יועצי מס, למשל, המחיר החודשי זהה לכל הלקוחות בעוד העלות של כל תיק נקבעת על ידי הלקוח עצמו - מתי הוא מעביר חומר, באיזה מצב, וכמה פעמים צריך לבקש. הפירוט בעמוד על <a href="/ייעוץ-עסקי-ליועצי-מס/">ייעוץ עסקי ליועצי מס</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לחנויות-בגדים/ - the sentence this attaches to names loss of
   * control over "מלאי, תזרים ורווחיות" and then moves on, which is exactly
   * the kind of list that means nothing until one trade shows what it looks
   * like. /ייעוץ-עסקי-לאופטיקה/ was published 13.11.2026 and needed editorial
   * inbound links (rule 9א); this is the nearest page by subject, and the
   * contrast is real rather than decorative - a clothing shop's customer
   * returns next season, an optician's does not. */
  {
    id: 'clothing-page-link-to-optics',
    page: '/ייעוץ-עסקי-לחנויות-בגדים/',
    after: /^צוות עייף, בעלים שמכבים שריפות/,
    why: 'קישור תוכן נכנס לעמוד חדש, והמחשה של מה ש"חוסר שליטה על מלאי" אומר בענף אחד',
    blocks: [
      {
        type: 'richtext',
        html: '<p>הצורה שהבעיה הזאת לובשת משתנה מענף לענף. בחנות אופטיקה, למשל, המסגרות נכנסות בקצב של אופנה והלקוחות חוזרים רק אחרי כמה שנים, ולכן ההפרש בין שני הקצבים מצטבר על הקיר כהון שכבר שולם עליו. הרחבתי על כך בעמוד על <a href="/ייעוץ-עסקי-לאופטיקה/">ייעוץ עסקי לאופטיקה</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לייבואנים/ - the second inbound link for the same new page.
   * The anchor paragraph is written entirely from the importer's side, and
   * the arrangement it describes is decided with a retailer on the other end
   * of it. Saying what that arrangement is worth to the retailer is new
   * information on this page, not a signpost. */
  {
    id: 'importers-page-link-to-optics',
    page: '/ייעוץ-עסקי-לייבואנים/',
    after: /^לפי דעתי, ניהול חכם של שרשרת האספקה/,
    why: 'קישור תוכן נכנס לעמוד חדש, וזווית הקמעונאי על אותו הסדר אספקה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>הצד השני של ההסדר הזה יושב אצל הקמעונאי, וכדאי להכיר אותו. חנות אופטיקה, למשל, קונה מסגרות בקצב של אופנה ומוכרת אותן בקצב שבו לקוחות מחליפים משקפיים - ולכן אפשרות להחזיר או להחליף דגם שלא זז שווה לה לפעמים יותר מאחוז הנחה. פירטתי את החשבון הזה בעמוד על <a href="/ייעוץ-עסקי-לאופטיקה/">ייעוץ עסקי לאופטיקה</a>.</p>',
      },
    ],
  },

  /* /תיווך-עסקים/ - /ייעוץ-עסקי-לרואי-חשבון/ had exactly two editorial inbound
   * links (13.11.2026), and both came from the other two pages about accounting
   * firms. It met rule 9א at the floor and drew nothing from the rest of the
   * site. These two inserts fix that, and neither is a signpost.
   *
   * This one lands after the four valuation methods and before "הסודות של
   * תיווך מוצלח". The list above it already says that owner dependency lowers
   * the multiple; what it does not say is that the figure being multiplied is
   * itself soft in a professional practice. That is new information on this
   * page, and it is the one place on the site where valuation technique is
   * explained - which is also why the accountants page does not explain it. */
  {
    id: 'brokerage-page-link-to-accountants',
    page: '/תיווך-עסקים/',
    after: /^הסודות של תיווך מוצלח/,
    before: true,
    why: 'קישור תוכן נכנס, והשלמה לשיטות ההערכה: גם הבסיס שמוכפל יכול להיות שחוק',
    blocks: [
      {
        type: 'richtext',
        html: '<p>במשרד מקצועי יש כאן עוד שכבה. הבסיס שהשיטות האלה מוכפלות בו הוא מה שהמשרד מחייב בפועל. שכר טרחה שנקבע פעם אחת ולא עודכן שנים מקטין את הבסיס עצמו, עוד לפני שמדברים על תלות בבעלים. פירקתי את זה לגורמים בעמוד <a href="/ייעוץ-עסקי-לרואי-חשבון/">ייעוץ עסקי לרואי חשבון</a>.</p>',
      },
    ],
  },

  /* /רווח-תפעולי/ - the second inbound link for the same page, and the return
   * leg of a link that already ran the other way. The three ways to improve
   * operating profit are written around a dressmaker: stock, suppliers, rent.
   * None of the three behaves the same way in a practice that bills a retainer,
   * and saying so is the missing case rather than a cross-reference. */
  {
    id: 'operating-profit-page-link-to-accountants',
    page: '/רווח-תפעולי/',
    after: /^דרך שלישית: הורדת הוצאות תפעוליות/,
    why: 'קישור תוכן נכנס, ומה שלוש הדרכים אומרות בעסק שחי מהכנסה חוזרת',
    blocks: [
      {
        type: 'richtext',
        html: '<p>בעסק שחי מהכנסה חוזרת, הדרך הראשונה נראית אחרת לגמרי. אין כאן החלטה אחת על מחיר. יש רשימת לקוחות שכל שורה בה תומחרה בשנה אחרת, ואף אחת מהן לא נבדקה מאז. גם הדרך השלישית מוגבלת שם, כי רוב ההוצאה היא זמן של אנשים ולא חשבונות שאפשר לבטל. <a href="/ייעוץ-עסקי-לרואי-חשבון/">במשרד רואי חשבון</a> זה המצב הרגיל ולא מקרה קצה.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לקוסמטיקאיות/ - the first editorial inbound link for
   * /ייעוץ-עסקי-למספרות/ (13.11.2026). The anchor paragraph is this page's
   * time-management section, and it says the hours are worth money without
   * ever saying what shape they have. A salon is the clean contrast: part of
   * a colour is time the chair is held and the stylist is not, which is why
   * the lever there is the order of the day rather than the price of the hour.
   *
   * Written in אתן, because the page is. Mixing address inside one page is
   * the one thing docs/content-guide.md forbids outright. */
  {
    id: 'cosmeticians-page-link-to-salons',
    page: '/ייעוץ-עסקי-לקוסמטיקאיות/',
    after: /^יאללה, בואו נדבר/,
    why: 'קישור תוכן נכנס לעמוד חדש, וההבדל בין מקצוע שבו הזמן רציף לאחד שבו הוא נקטע',
    blocks: [
      {
        type: 'richtext',
        html: '<p>שווה להכיר את הצד שבו הזמן מתנהג אחרת. במספרה חלק מכל תור צבע הוא קטע שבו הכיסא תפוס והספרית כבר פנויה, כי החומר פועל והלקוחה יושבת. שם שאלת הזמן היא איך מסדרים את היום ולא כמה שעות עומדים בו. בקליניקה הטיפול הוא בלוק אחד שהמטפלת נוכחת בו מהתחלה ועד הסוף, ולכן המנופים שונים לגמרי. ההבדל מפורט בעמוד על <a href="/ייעוץ-עסקי-למספרות/">ייעוץ עסקי למספרות</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-לעסקים-קטנים/ - the second inbound link for the same new page. The
   * anchor promises that an outside view finds opportunities the owner cannot
   * see, and then never shows one. A salon's colour appointment is the
   * cheapest possible example of exactly that: capacity already paid for,
   * sitting unused, and freed by changing the booking order rather than the
   * price list. No direct address, because this page mixes אתם and אתה. */
  {
    id: 'small-business-page-link-to-salons',
    page: '/ייעוץ-לעסקים-קטנים/',
    after: /^פיתוח עסקי לעסק קטן יכול לספק/,
    why: 'קישור תוכן נכנס לעמוד חדש, ודוגמה קונקרטית ל"הזדמנות שרואים מבחוץ"',
    blocks: [
      {
        type: 'richtext',
        html: '<p>לא פעם ההזדמנות הזאת כבר קיימת בתוך מה שהעסק משלם עליו גם ככה. קחו מספרה: בכל תור צבע יש קטע שבו הכיסא תפוס והספרית פנויה, ובמספרות רבות הקטע הזה פשוט עובר. אפשר להכניס לתוכו עבודה נוספת בלי להעלות מחיר ובלי להאריך את היום, והשינוי כולו הוא בסדר שבו נקבעים התורים. הסברתי את זה בעמוד על <a href="/ייעוץ-עסקי-למספרות/">ייעוץ עסקי למספרות</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-למעצבים/ - the inbound link for /ייעוץ-עסקי-לגרפיקאים/, and
   * the half of the disambiguation that a crawler needs in this direction.
   *
   * This page is the reason the new one was nearly not written at all. It is
   * 271 words about "מעצבים" with no occurrence of "גרפי" anywhere, and the
   * only designer queries reaching the site in the 30 days to 16.11.2026 were
   * "ייעוץ עסקי למעצבות" and "ייעוץ עסקי למעצבי פנים" - interior design, a
   * different profession. The two pages do not compete, and saying so in the
   * copy is cheaper than hoping Google works it out.
   *
   * Placed before "למי השירות מתאים", so the distinction lands after the
   * approach has been described and before the page starts qualifying the
   * reader. No direct address: this page slips into singular ("קראת", "שלך")
   * and rule "never mix address" applies to the inserted text too. */
  {
    id: 'designers-page-link-to-graphic-designers',
    page: '/ייעוץ-עסקי-למעצבים/',
    after: /^למי השירות מתאים/,
    before: true,
    why: 'קישור תוכן נכנס לעמוד חדש, והבחנה בין עיצוב גרפי לשאר תחומי העיצוב',
    blocks: [
      {
        type: 'richtext',
        html: '<p>המילה "מעצבים" מכסה כאן כמה מקצועות, והמנגנון העסקי לא זהה בכולם. בעיצוב גרפי יש גורם אחד שמכריע את תמהיל העבודות, והוא תיק העבודות עצמו: מה שמוצג בו הוא מה שיבקשו, ולכן הוא החלטה עסקית ולא תצוגה. הרחבתי על כך תחת <a href="/ייעוץ-עסקי-לגרפיקאים/">ייעוץ עסקי לגרפיקאים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לקבלן-שיפוצים/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-לחשמלאים/.
   * העמוד הזה היה מנותק לגמרי עד עכשיו, אז הקישור עובד לשני הכיוונים.
   * ההבחנה אמיתית ולא תירוץ לקישור: קבלן שיפוצים עובד באתר אחד לאורך שבועות,
   * וחשמלאי נוסע בין כתובות, ולכן המנוף העסקי שונה. בלי פנייה ישירה, כי העמוד
   * הזה פונה ב"אתה" ולא ב"אתם". */
  {
    id: 'renovation-contractor-link-to-electricians',
    page: '/ייעוץ-עסקי-לקבלן-שיפוצים/',
    after: /^אותנטיות, שקיפות וליווי מעשי/,
    before: true,
    why: 'קישור תוכן נכנס לעמוד חדש, וההבדל בין יום שמתנהל באתר אחד ליום שמתנהל בין כתובות',
    blocks: [
      {
        type: 'richtext',
        html: '<p>בענף שבו העבודה יושבת באתר אחד לאורך שבועות, היום מתנהל אחרת לגמרי מאשר אצל בעל מקצוע שנוסע בין כתובות. אצל חשמלאי מספר העבודות ביום נקבע לפי המרחק ביניהן, והנסיעה עצמה היא זמן עבודה שאף אחד לא מחייב עליו. על ההבדל הזה כתבתי בנפרד, <a href="/ייעוץ-עסקי-לחשמלאים/">ייעוץ עסקי לחשמלאים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לקבלנים/ - הקישור הנכנס השני לאותו עמוד חדש. העמוד הזה עוסק
   * בתמחור פרויקט, וזו בדיוק נקודת ההשקה: אצל חשמלאי העלות נקבעת לפני ההגעה
   * לאתר, ולכן התמחור שלו עובד על ציר אחר. */
  {
    id: 'contractors-link-to-electricians',
    page: '/ייעוץ-עסקי-לקבלנים/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'קישור תוכן נכנס לעמוד חדש, ותמחור שנקבע לפי מרחק ולא לפי היקף',
    blocks: [
      {
        type: 'richtext',
        html: '<p>תמחור פרויקט הוא שאלה אחת, ויש בענף גם בעלי מקצוע שחלק מהעלות שלהם נקבע עוד לפני שהגיעו לאתר. אצל חשמלאי שנוסע בין כתובות, אותה עבודה בדיוק עולה סכומים שונים לפי היכן שהייתה העבודה הקודמת באותו יום. זה ציר תמחור בפני עצמו, ופירקתי אותו תחת <a href="/ייעוץ-עסקי-לחשמלאים/">ייעוץ עסקי לחשמלאים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לרופאים/ - קישור תוכן נכנס ל-/בניית-תוכנית-עסקית-לרופאים/.
   * העוגן הוא המשפט שבו העמוד עצמו כותב שבניית תוכנית עסקית לרופאים היא הכרח,
   * ולא מסביר איך. העמוד הזה מדורג 4.4 על ביטוי הראש שלו ו-25 על ביטויי
   * התוכנית; הקישור אומר לגוגל איזה עמוד עונה על מה. בלי פנייה ישירה, כי
   * העמוד מערבב "אתם" עם "את/ה" בשאלות. */
  {
    id: 'doctors-link-to-doctors-business-plan',
    page: '/ייעוץ-עסקי-לרופאים/',
    after: /^לפי תפיסתי בנוגע לייעוץ לעסקים בתחום הבריאות/,
    why: 'קישור תוכן נכנס לעמוד חדש, והפרדת כוונות בין ייעוץ שוטף לבין התוכנית למעבר',
    blocks: [
      {
        type: 'richtext',
        html: '<p>אצל רופא, התוכנית העסקית לא נכתבת כמו אצל מי שפותח עסק בלי שום הכנסה. יש כבר משכורת ויש שבוע עבודה במערכת הציבורית, ולכן עיקר התוכנית הוא באיזה סדר מעבירים שעות לקליניקה ומה התנאי לכל צעד. את השלבים והתנאים פירטתי בעמוד נפרד על <a href="/בניית-תוכנית-עסקית-לרופאים/">בניית תוכנית עסקית לרופאים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לרופאים/ - deepened at Tomer's request, 17.12.2026, to
   * docs/content-guide.md. The page ranks for its head term, and owns, per
   * the headers of its neighbours, the business side: pricing, the clinic as
   * a business, what consulting for a doctor actually involves. It said each
   * of those only as a bare list. Two sections, each where its list stands.
   *
   * Left to the neighbours, and not repeated: the order of moving hours from
   * the public system (/בניית-תוכנית-עסקית-לרופאים/, already linked from this
   * page), advertising rules and online marketing (/שיווק-דיגיטלי-לרופאים/),
   * collection time per payer (/ייעוץ-עסקי-לפיזיותרפיסטים/, linked once
   * here), the hours ceiling (/ייעוץ-עסקי-לפסיכולוגים/).
   *
   * Deliberately NOT claimed: any price, fee range or market benchmark; any
   * rule on what a doctor may charge for or how insurer arrangements work
   * (insurers are named only as a source of patients, as on the plan page);
   * any client result. The one client named is ד״ר אשרף עתאמנה, and only what
   * his own client page already says: a dental clinic in Ramat HaHayal, some
   * callers are anxious, Elad works on how they are answered.
   *
   * Address: אתם, as the body of the page. Its FAQ uses את/ה and is left as
   * captured. No H2 of the "what this does not do" kind: the concession sits
   * inside the first section. */
  {
    id: 'doctors-first-meeting',
    page: '/ייעוץ-עסקי-לרופאים/',
    before: true,
    after: /^שלבים בפתיחת עסק\s*$/,
    why: 'העמוד לא אמר מה קורה בפועל בייעוץ עסקי לרופא. סקשן על מה נבדק בפגישה הראשונה, עם עיגון בלקוח אמיתי וויתור',
    blocks: [
      { type: 'heading', level: 2, text: 'מה אני בודק כשרופא פונה לייעוץ עסקי' },
      {
        type: 'richtext',
        html: '<p>ייעוץ עסקי לרופאים מתחיל אצלי מהיומן ומהמחירון, ולא מהשיווק. רוב הרופאים שפונים אליי באים עם שאלה על מטופלים חדשים. התשובה נמצאת לעיתים קרובות במה שכבר קורה היום בקליניקה.</p><p>בפגישה הראשונה אני עובר על ארבעה דברים:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'כמה שעות בשבוע הקליניקה הפרטית פתוחה, וכמה מהן מלאות. שעה פתוחה ביומן שנשארת ריקה עולה לכם שכר דירה ולא מכניסה כלום.',
          'מה עולה ביקור ראשון, מה עולה ביקור חוזר, ואיזו עבודה אתם עושים בלי לגבות עליה בכלל.',
          'מאיפה הגיעו המטופלים של החודשים האחרונים: הפניה מרופא אחר, מטופל שהמליץ, חיפוש בגוגל או רשימת הרופאים של חברת הביטוח. אם אף אחד לא רושם את זה, מכאן מתחילים.',
          'מה קורה בין השיחה של המטופל לבין התור שלו. מי עונה, כמה זמן לוקח לחזור אליו, ומה הוא שומע.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>הסעיף האחרון נשמע טכני, ובמרפאה אמיתית הוא לא. במרפאת שיניים ברמת החייל שאני מלווה, חלק מהמטופלים מתקשרים כשהם חוששים מהטיפול. בשבילם השיחה הראשונה קובעת אם יגיעו, ולכן האופן שבו עונים להם הוא חלק מהעבודה שלי שם. כתבתי על <a href="/לקוחות/דר-אשרף-עתאמנה/">המרפאה של ד״ר אשרף עתאמנה</a> בעמוד נפרד.</p><p>ויש רופאים שלא צריכים אותי. מי שהיומן הפרטי שלו מתמלא מהפניות של עמיתים, ושהעלה מחיר בלי לאבד מטופלים, יכול לעבור על הרשימה הזו לבד בערב אחד.</p>',
      },
    ],
  },
  {
    id: 'doctors-pricing-the-visit',
    page: '/ייעוץ-עסקי-לרופאים/',
    before: true,
    after: /^למה בכלל צריך חשיבה עסקית ברפואה\?\s*$/,
    why: 'הרשימה "תמחור נכון של השירותים" בלי הסבר. סקשן על מה נכנס למחיר של ביקור רופא, והעבודה שאחריו שלא נגבית',
    blocks: [
      { type: 'heading', level: 2, text: 'התמחור: ביקור ראשון, ביקור חוזר והזמן שביניהם' },
      {
        type: 'richtext',
        html: '<p>ברשימה למעלה כתבתי תמחור נכון. אצל רופא, השאלה האמיתית היא מה נכנס למחיר של ביקור. המטופל משלם על יותר מהזמן שהוא בחדר. אחרי הביקור יש תוצאות בדיקה לקרוא, הודעה לענות עליה, ומכתב לרופא המשפחה.</p><p>מה שאני רואה אצל רופאים עם קליניקה פרטית הוא שאת העבודה הזו עושים בין מטופלים ובסוף היום, מהטלפון, בלי לגבות עליה. כשמחשבים כמה מכניסה שעה בקליניקה, היא לא נכנסת לחשבון. לכן התעריף נראה סביר על הנייר, והשבוע מרגיש ארוך ממה שהוא מכניס.</p>',
      },
      {
        type: 'richtext',
        html: '<p>יש שתי דרכים לסדר את זה. אפשר להכניס את הזמן הזה למחיר של הביקור הראשון, ולהגיד למטופל מראש מה כלול בו. ואפשר לקבוע ביקור המשך בתשלום, שבו עוברים יחד על התוצאות. מה שלא מחזיק לאורך זמן הוא המצב שבו אף אחד לא החליט, ושום דבר לא נגבה.</p><p>אני לא אגיד לכם כמה לגבות. מחיר של ביקור תלוי בתחום ובאזור, ואין לי מספר שמתאים לכולם. מה שאני כן עושה הוא לבנות איתכם מחירון שבו לכל עבודה שאתם עושים יש שורה משלה, גם כשהמחיר בשורה הוא אפס. ואם חלק מהמטופלים משלמים דרך ביטוח, נוסף גם זמן הגבייה שנגרר אחרי כל ביקור. את החשבון הזה, לפי סוג המשלם, עשיתי כשכתבתי על <a href="/ייעוץ-עסקי-לפיזיותרפיסטים/">ייעוץ עסקי לפיזיותרפיסטים</a>.</p>',
      },
    ],
  },

  /* /בניית-תכנית-עסקית/ - הקישור הנכנס השני. העמוד הכללי מניח עסק שמתחיל
   * מאפס, וזו בדיוק ההנחה שלא חלה על רופא. הכתיב בעוגן הוא "תוכנית", כמו
   * בכתובת היעד ובחיפוש, אף שהעמוד הזה כותב "תכנית". */
  {
    id: 'business-plan-link-to-doctors-business-plan',
    page: '/בניית-תכנית-עסקית/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'קישור תוכן נכנס לעמוד חדש, והמקרה שבו התבנית הכללית לא מתאימה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>יש מקרה אחד שבו התבנית הזאת צריכה שינוי יסודי, והוא מי שלא מתחיל מאפס. רופא שעובר מהמערכת הציבורית לקליניקה פרטית ממשיך לקבל משכורת לאורך הדרך, ולכן התוכנית שלו היא בעיקר רצף של צעדים ותנאי מעבר. כתבתי על המקרה הזה בנפרד, <a href="/בניית-תוכנית-עסקית-לרופאים/">בניית תוכנית עסקית לרופאים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-לעסקים-קטנים/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-בתל-אביב/. העוגן
   * הוא הפסקה על ליווי בתקופות של שינוי; ההמשך מוסיף את מה שליווי כזה
   * נראה כשהוא נעשה בתוך העסק, וזה מה שהעמוד החדש בנוי עליו. בלי פנייה
   * ישירה, כי העמוד מערבב "אתם" ו"אתה". העובדות: אלעד גר בתל אביב ונפגש עם
   * לקוחות בעיר (תומר, 30.11.2026). */
  {
    id: 'small-business-link-to-tel-aviv',
    page: '/ייעוץ-לעסקים-קטנים/',
    after: /^לדעתי, אחד היתרונות הגדולים ביותר של ייעוץ עסקי/,
    why: 'קישור תוכן נכנס לעמוד חדש, והמקרה שבו פגישה בתוך העסק מראה מה שמספרים לא מראים',
    blocks: [
      {
        type: 'richtext',
        html: '<p>חלק מהדברים רואים רק מתוך העסק עצמו. מקום שמשלם שכירות על כל שעה פתוחה ומכניס כסף רק בחלק מהן נראה בסדר גמור בדוח החודשי, ומתגלה כשיושבים בו בשעה החלשה של השבוע. בתל אביב, שבה אני גר ונפגש עם לקוחות, זו השאלה הראשונה שלי, וכתבתי עליה בעמוד <a href="/ייעוץ-עסקי-בתל-אביב/">ייעוץ עסקי בתל אביב</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לפתיחת-עסק/ - הקישור הנכנס השני. ממוקם לפני "שלב 4", כלומר
   * בסוף שלב ההקמה המעשית, שבו בוחרים מקום. העמוד בפנייה "אתם". */
  {
    id: 'opening-business-link-to-tel-aviv',
    page: '/ייעוץ-עסקי-לפתיחת-עסק/',
    after: /^שלב 4: השקה וליווי שוטף/,
    before: true,
    why: 'קישור תוכן נכנס לעמוד חדש, ובדיקת נכס לפני חתימה כחלק מההקמה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>אם אתם פותחים עסק עם מקום פיזי בעיר יקרה, יש חשבון אחד ששווה לעשות לפני שחותמים: כמה תעלה כל שעה שהמקום יהיה פתוח, וכמה שעות בשבוע הוא יצטרך לעבוד בתפוסה מלאה כדי לכסות את העלות הזאת. פירטתי אותו בעמוד <a href="/ייעוץ-עסקי-בתל-אביב/">ייעוץ עסקי בתל אביב</a>.</p>',
      },
    ],
  },

  /* /לידים-לעסק/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-בראשון-לציון/ (15.12.2026).
   * ממוקם אחרי המסקנה של סקשן הנתונים, שבו אלעד מסיק מטבלת הערוצים שלו
   * עצמו. ההמשך הוא הבדיקה שמתאימה למי שאין לו טבלה כזו. העמוד בפנייה
   * "אתם". אין כאן מספר ואין טענה על לקוח. */
  {
    id: 'leads-link-to-rishon',
    page: '/לידים-לעסק/',
    after: /^מה למדתי מזה\? שאני צריך להשקיע יותר במערכת ההפניות/,
    why: 'קישור תוכן נכנס לעמוד חדש: איך יודעים מאיפה הלקוחות מגיעים כשאין טבלת ערוצים',
    blocks: [
      {
        type: 'richtext',
        html: '<p>אם אין לכם טבלה כזו, אפשר לבנות אותה בשבועיים: שואלים כל לקוח חדש איך שמע עליכם ומאיזה אזור הגיע. בעיר גדולה, שבה לקוחות מגיעים משכונות שונות ומסיבות שונות, התשובות לא תמיד מתאימות למה שהבעלים מניחים. פירטתי את הבדיקה בעמוד <a href="/ייעוץ-עסקי-בראשון-לציון/">ייעוץ עסקי בראשון לציון</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לחנויות-בגדים/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-בגבעתיים/
   * (15.12.2026). ממוקם אחרי "כל החלטה עסקית נבחנת מול הנתונים והמציאות
   * בשטח", ומוסיף נתון אחד שלא מופיע בשום דוח. העמוד פונה ב"אתה", ולכן
   * המשפט בלי פנייה ישירה. */
  {
    id: 'clothing-link-to-givatayim',
    page: '/ייעוץ-עסקי-לחנויות-בגדים/',
    after: /^כל החלטה עסקית נבחנת מול הנתונים והמציאות בשטח/,
    why: 'קישור תוכן נכנס לעמוד חדש: הלקוח הקבוע שהפסיק להגיע לא מופיע בדוח',
    blocks: [
      {
        type: 'richtext',
        html: '<p>יש נתון אחד שלא יופיע באף דוח מכירות: הלקוח הקבוע שהפסיק להגיע. מה שלא נמכר גם לא נרשם. בחנות שכונתית הוא שווה יותר מעוד לקוח חדש, כי דרכו שומעים על החנות השכנים שלו. איך מוצאים אותו ומה אומרים לו, פירטתי בעמוד <a href="/ייעוץ-עסקי-בגבעתיים/">ייעוץ עסקי בגבעתיים</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לקבלנים/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-לאינסטלטורים/. העוגן
   * הוא הפסקה על תמחור אינטואיטיבי; אצל אינסטלטור האינטואיציה נדרשת גם לנחש מה
   * העבודה. בלי פנייה ישירה. */
  {
    id: 'contractors-link-to-plumbers',
    page: '/ייעוץ-עסקי-לקבלנים/',
    after: /^ממה שאני רואה בשטח, קבלנים רבים מתמחרים/,
    why: 'קישור תוכן נכנס לעמוד חדש, והמקרה שבו מתמחרים לפני שידוע מה העבודה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>תמחור אינטואיטיבי מסוכן עוד יותר כשהעבודה עצמה לא ידועה. בתקלת אינסטלציה נסתרת מבקשים מחיר לפני שמישהו ראה את הצינור, ולכן נכון לגבות קודם על האיתור ולסגור את מחיר התיקון אחריו. השלבים מפורטים בעמוד על <a href="/ייעוץ-עסקי-לאינסטלטורים/">ייעוץ עסקי לאינסטלטורים</a>.</p>',
      },
    ],
  },

  /* הציטוט שהוסר מ-blockDrops, מוחזר כ-blockquote באותו מקום. */
  {
    id: 'lawyers-quote-as-blockquote',
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    after: /^פיתוח עסקי לעורכי דין - האתגרים הייחודיים/,
    before: true,
    why: 'הציטוט חוזר למקומו כציטוט ולא ככותרת H2',
    blocks: [
      {
        type: 'quote',
        html: '<p>החברה הכי בטוחה לעבוד בה היא זו שבונה את עצמה מחדש כל יום.</p>',
      },
    ],
  },

  /* חמישה סקשנים חדשים ל-/ייעוץ-עסקי-לעורכי-דין/, לפי ספק של תומר מ-18.11.2026.
   *
   * ממוקמים לפני "שאלות ותשובות", מה שמקיים את שתי הדרישות בספק: אחרי הסקשן
   * על הגדלת הכנסות, ולפני השאלות. התוכן הקיים נשאר רציף.
   *
   * שלושה תיקונים מול הנוסח בספק, כולם בגלל סעיף 4א (בתוקף מ-16.11):
   *   1. ה-H3 בספק מתחילים בספרה ("1. מתחילים מהמספרים"). הסעיף אוסר כותרת
   *      שמתחילה במספר, אז הספרות ירדו. הסדר נשמר ברצף ובניסוח.
   *   2. "ייעוץ עסקי או שיווק? מה ההבדל" הפך ל"ייעוץ עסקי מול שיווק: מה
   *      ההבדל", בלי סימן שאלה בכותרת.
   *   3. "השיחה הראשונה עם לקוח פוטנציאלי היא סינון, לא מכירה" נוסח מחדש.
   *      ההיפוך "זה לא X, זה Y" אסור מפורשות באותו סעיף.
   *
   * סקשן "משרדי עורכי דין שליוויתי" נכתב רק ממה שרשום בפועל ב-projects.json
   * ובעמודי הלקוחות. **אין שם אתגר ואין תוצאה לאף אחד מהשלושה**, ויש שורת
   * עבודה אחת בלבד, למועלם-מטבייב. לכן הכרטיסים מציגים את תחום העיסוק ואת מה
   * שתועד, בלי שום מספר ובלי סיפור. לא הומצא דבר. */
  {
    id: 'lawyers-five-new-sections',
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'חמישה סקשנים שמכסים כוונות חיפוש שהעמוד לא ענה עליהן: התאמה, תהליך, פגישה ראשונה, ההבדל מול שיווק, ולקוחות בתחום',
    blocks: [
      { type: 'heading', level: 2, text: 'למי מתאים ייעוץ עסקי לעורכי דין' },
      {
        type: 'richtext',
        html: '<p>רוב עורכי הדין שמגיעים אליי לא חסרים עבודה. הם חסרים זמן, ורואים שההכנסה לא גדלה באותו קצב כמו השעות.</p><p>הייעוץ מתאים במיוחד ל:</p>',
      },
      {
        type: 'list',
        items: [
          'עורך דין עצמאי שעובד לבד ומרגיש שהגיע לתקרה, כי כל שקל נוסף דורש עוד שעה שלו.',
          'משרד בוטיק של כמה עורכי דין שרוצה לצמוח בלי לאבד שליטה על הרווחיות.',
          'שותפים שמתלבטים אם להיכנס לתחום חדש או לצמצם תחום שלא משתלם.',
          'עורך דין שיוצא לעצמאות ורוצה לבנות את המשרד נכון מהיום הראשון.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>אם אתם מרגישים שהמשרד עובד טוב מבחינה מקצועית אבל לא מתנהל כמו עסק, זה בדיוק המקום להתחיל.</p>',
      },

      { type: 'heading', level: 2, text: 'איך נראה תהליך הייעוץ העסקי במשרד עורכי דין' },
      { type: 'heading', level: 3, text: 'מתחילים מהמספרים' },
      {
        type: 'richtext',
        html: '<p>לפני כל המלצה אני רוצה לראות מאיפה מגיע הכסף. כמה הכנסה מגיעה מכל תחום, כמה שעות הוא דורש בפועל, ומאיפה מגיעים התיקים. ברוב המשרדים כבר בשלב הזה מתגלה תחום אחד שמחזיק את המשרד ותחום אחר שאוכל זמן ולא משאיר רווח.</p>',
      },
      { type: 'heading', level: 3, text: 'בוחרים על מה לשים את הכוח' },
      {
        type: 'richtext',
        html: '<p>לא כל תיק שווה את אותו מאמץ. מגדירים אילו תחומים וסוגי לקוחות מביאים את הרווח הגבוה ביותר, ובונים סביבם את השיווק ואת סדר היום.</p>',
      },
      { type: 'heading', level: 3, text: 'מסדרים את התמחור' },
      {
        type: 'richtext',
        html: '<p>שכר טרחה שעתי, גלובלי, מקדמות, ריטיינר. הרבה משרדים מתמחרים לפי מה שהיה נהוג כשהתחילו, ולא לפי הערך שהם נותנים היום. תיקון התמחור הוא לרוב הצעד שהכי מהר מורגש בשורה התחתונה.</p>',
      },
      { type: 'heading', level: 3, text: 'משפרים את הדרך שבה פניות הופכות ללקוחות' },
      {
        type: 'richtext',
        html: '<p>בשיחה הראשונה עם לקוח פוטנציאלי אני בודק קודם כל התאמה. בונים תסריט פשוט שחוסך זמן על פניות שאינן רלוונטיות ומעלה את אחוז הסגירה בפניות הנכונות.</p>',
      },
      { type: 'heading', level: 3, text: 'מעקב קבוע' },
      {
        type: 'richtext',
        html: '<p>ייעוץ שנגמר במצגת לא משנה כלום. קובעים כמה מדדים פשוטים, ובודקים אותם יחד באופן קבוע עד שההרגלים החדשים נכנסים לשגרה של המשרד.</p>',
      },

      { type: 'heading', level: 2, text: 'מה בודקים בפגישה הראשונה' },
      {
        type: 'list',
        items: [
          'מאיפה מגיעים היום רוב התיקים, ומה אחוז הסגירה מפניות.',
          'אילו תחומים רווחיים ואילו רק נראים עמוסים.',
          'איך נקבע שכר הטרחה, ומתי הוא עודכן לאחרונה.',
          'כמה זמן הולך על ניהול, גבייה ופניות שלא הבשילו.',
          'איפה אתם רוצים שהמשרד יהיה בעוד שנה.',
        ],
      },

      { type: 'heading', level: 2, text: 'ייעוץ עסקי מול שיווק: מה ההבדל' },
      {
        type: 'richtext',
        html: '<p>שיווק מביא פניות. ייעוץ עסקי דואג שהפניות האלה יהפכו לתיקים רווחיים, ושהמשרד ידע לגדול בלי שהכול ייפול על הכתפיים שלכם.</p><p>אם המשרד מתומחר נכון ויודע מה התחומים החזקים שלו, כל שקל בפרסום עובד טוב יותר. אם לא, גם תקציב גדול לא יפתור את הבעיה. מי שמחפש בעיקר את הצד של הפרסום, כללי הלשכה וערוצי השיווק, ימצא את זה בעמוד <a href="/פרסום-ושיווק-לעורכי-דין/">פרסום ושיווק לעורכי דין</a>.</p>',
      },

      { type: 'heading', level: 2, text: 'משרדי עורכי דין שליוויתי' },
      {
        type: 'richtext',
        html:
          '<p><strong>מועלם, מטבייב</strong> הוא משרד שמטפל בתביעות מול משרד הביטחון והביטוח הלאומי, על כל סוגיהן. העבודה שלי איתם כללה אתר תדמית למשרד וקידום אורגני. <a href="/לקוחות/מועלם-מטבייב-עורכי-דין/">לעמוד הלקוח המלא</a>.</p>' +
          '<p><strong>ליאור עייש</strong> עוסק במשפט פלילי, בצווארון לבן ובדיני צבא וביטחון. אלה תחומים שבהם הלקוח מגיע ברגע לחוץ, וזה משנה את כל הדרך שבה פנייה הופכת לתיק. <a href="/לקוחות/ליאור-עייש-עורכי-דין/">לעמוד הלקוח המלא</a>.</p>' +
          '<p><strong>אסף ברוך</strong> נותן ייעוץ וייצוג במגוון תחומים, עם דגש על ליווי אישי. משרד שעובד ככה מתמודד עם שאלת התמהיל כמעט כל שבוע. <a href="/לקוחות/אסף-ברוך-עורכי-דין/">לעמוד הלקוח המלא</a>.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לעורכי-דין/ - קישור תוכן נכנס ל-/בניית-תוכנית-עסקית-לעורכי-דין/.
   * העוגן הוא הפסקה שסוגרת את רשימת "למי מתאים", שבה מופיע עורך דין שיוצא
   * לעצמאות ורוצה לבנות את המשרד נכון מהיום הראשון. העמוד מסביר תמחור
   * ותחומים, לא איך כותבים תוכנית; הקישור מפריד בין שתי הכוונות. בפנייה
   * "אתם", כמו הפסקה שלפניו. */
  {
    id: 'lawyers-link-to-lawyers-business-plan',
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    after: /אם אתם מרגישים שהמשרד עובד טוב מבחינה מקצועית/,
    why: 'קישור תוכן נכנס לעמוד חדש, והפרדת כוונות בין ייעוץ למשרד קיים לבין התוכנית לפתיחת משרד',
    blocks: [
      {
        type: 'richtext',
        html: '<p>מי שעוד לפני הפתיחה צריך לדעת כמה תיקים חדשים המשרד יצטרך בכל חודש, ומאיפה הם יגיעו כשהמכרים כבר קיבלו שירות, ימצא את החשבון הזה בעמוד על <a href="/בניית-תוכנית-עסקית-לעורכי-דין/">בניית תוכנית עסקית לעורכי דין</a>.</p>',
      },
    ],
  },

  /* ------------------------------------------------------------------
   * ביטויים מ-Search Console, 5.12.2026.
   *
   * תומר אישר את טבלת ההמלצות מאותו יום: קבוצה א' (נושא שחסר בעמוד) וחמש
   * שורות מקבוצה ב' (צורה קרובה כבר קיימת, אזכור אחד בלבד). כל ביטוי נכנס
   * לעמוד שכבר מקבל עליו חשיפות, ורק כשיש לו מה להוסיף לעמוד מעבר לביטוי
   * עצמו. שום בלוק שנלכד לא נגעו בו.
   *
   * לא נטען דבר על ניסיון של אלעד שלא נמסר: אין כאן לקוח, תוצאה או מספר.
   * המספרים בסקשן על רווח גולמי נגזרים מהדוגמה של גלי שכבר בעמוד
   * (500,000 פחות 200,000). ההגדרות של EBITDA, פחת והפחתה הן ההגדרות
   * החשבונאיות המקובלות, והחלוקה לשלוש אסטרטגיות היא של פורטר ומיוחסת לו.
   * ------------------------------------------------------------------ */

  /* /רווח-תפעולי/ - "רווח גולמי רווח תפעולי" (122 חשיפות) ו"רווח תפעולי
   * תזרימי" (58). המילים "גולמי" ו-EBITDA לא הופיעו בעמוד בכלל, והעמוד מדבר
   * על רווח תפעולי מול רווח נקי בלבד. ממוקם אחרי התוצאה של הדוגמה, כדי
   * שהמספרים יהיו מול הקורא. העמוד בגוף ראשון, בלי פנייה ישירה. */
  {
    id: 'operating-profit-gross-and-ebitda',
    page: '/רווח-תפעולי/',
    after: /^זה אומר שהעסק של גלי הרוויח/,
    why: 'ביטויי חיפוש: רווח גולמי מול רווח תפעולי, ורווח תפעולי תזרימי. שני המונחים חסרו בעמוד',
    blocks: [
      { type: 'heading', level: 2, text: 'רווח גולמי ורווח תפעולי: מה ההבדל' },
      {
        type: 'richtext',
        html: '<p>רווח גולמי ורווח תפעולי נשמעים דומים, אבל הם עונים על שאלות שונות. רווח גולמי הוא המחזור פחות עלות המכר, לפני כל שאר ההוצאות. אצל גלי הוא 300,000 ₪, כלומר 60% מהמחזור. הוא אומר כמה נשאר מכל שמלה אחרי הבד והתפירה.</p><p>הרווח התפעולי לוקח את הרווח הגולמי ומוריד ממנו גם את השכירות, הפרסום וההנהלה. אצל גלי נשארו 150,000 ₪ מתוך ה-300,000. הפער בין שני המספרים הוא מה שעולה להחזיק את העסק פתוח, בלי קשר לכמה שמלות נמכרו.</p><p>כשהרווח הגולמי טוב והתפעולי חלש, כדאי לחפש בהוצאות הקבועות. כשגם הגולמי חלש, בודקים קודם את המחיר ואת עלות המכר.</p>',
      },
      { type: 'heading', level: 2, text: 'רווח תפעולי תזרימי (EBITDA)' },
      {
        type: 'richtext',
        html: '<p>עוד מונח שכדאי להכיר הוא רווח תפעולי תזרימי, שבאנגלית נקרא EBITDA. זה הרווח התפעולי לפני פחת והפחתות. פחת הוא החלק משווי הציוד שנרשם כהוצאה בכל שנה. מכונת תפירה שנקנתה בתשלום אחד נפרסת בדוחות על כמה שנים, ובשנים האלה לא יוצא בגללה שקל מהקופה. הפחתה היא אותו רעיון לנכסים בלי גוף, כמו תוכנה או זכויות.</p><p>לכן המדד הזה קרוב יותר לכסף שהפעילות מייצרת בפועל, ובעסק עם הרבה ציוד הוא יכול להיות גבוה בהרבה מהרווח התפעולי. הוא עדיין לא תזרים מזומנים. לקוח שמשלם באיחור ומלאי שיושב על המדף לא נראים בו.</p>',
      },
    ],
  },

  /* /רווח-תפעולי/ - "יעילות תפעולית" (41). הדרך השנייה בעמוד מתארת בדיוק את
   * זה, "להפוך את הייצור ליעיל יותר", בלי לתת לזה שם ובלי לומר איפה מחפשים.
   * הפסקה נכנסת לפני הפסקה על רואי חשבון שכבר יושבת אחרי הדרך השלישית. */
  {
    id: 'operating-profit-operational-efficiency',
    page: '/רווח-תפעולי/',
    after: /^דרך שנייה: הורדת עלות המכר/,
    why: 'ביטוי חיפוש: יעילות תפעולית. הדרך השנייה מתארת אותה בלי השם ובלי מקום להתחיל',
    blocks: [
      {
        type: 'richtext',
        html: '<p>לזה קוראים יעילות תפעולית: כמה עבודה, חומר וזמן צריך כדי לייצר אותה הכנסה. שיפור בה מורגש ישר ברווח התפעולי, כי ההכנסה נשארת והעלות יורדת. כדאי להתחיל מהזמן. כמה זמן לוקח כל שלב בעבודה, ואיפה העבודה עומדת ומחכה. כל דקה שיורדת מהתהליך חוזרת בכל הזמנה.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-למאמני-כושר/ - "ניהול מוניטין למאמני כושר" (34) ושלוש צורות
   * של "ייעוץ/ליווי/יועץ עסקי לחדרי כושר" (21 כל אחת). המילים מוניטין,
   * ביקורות, חדר כושר וסטודיו לא הופיעו בעמוד. ממוקם לפני השאלות. העמוד
   * בפנייה "אתם".
   *
   * לא נאמר שאלעד ליווה חדרי כושר, ולא נאמר דבר על הסכמה לצילום מתאמנים:
   * טיוטה ראשונה כללה "הסכמה בכתב" וזה הוסר, כי זו טענה משפטית שלא נבדקה. */
  {
    id: 'trainers-reputation-and-gyms',
    page: '/ייעוץ-עסקי-למאמני-כושר/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'ביטויי חיפוש: ניהול מוניטין למאמני כושר, וייעוץ עסקי לחדרי כושר. שני הנושאים לא היו בעמוד',
    blocks: [
      { type: 'heading', level: 2, text: 'ניהול מוניטין למאמני כושר' },
      {
        type: 'richtext',
        html: '<p>לפני שמתאמן חדש מתקשר, הוא בדרך כלל קורא מה כתבו עליכם בגוגל ובאינסטגרם. ניהול מוניטין למאמני כושר מתחיל בבקשה לביקורת בזמן הנכון. הרגע הטוב הוא כשמתאמן מספר לכם שהגיע ליעד הראשון שלו, ולא אחרי חודשים כשההתלהבות כבר ירדה.</p><p>על ביקורת שלילית עונים בפומבי, בקצרה ובלי להתווכח. את התשובה יקרא בעיקר המתאמן הבא, והוא בודק בה איך אתם מתנהגים כשמשהו לא הלך.</p><p>את הצד הכללי, מה מותר לבקש לפי הכללים של גוגל ומה עושים עם ביקורת שנראית מזויפת, פירטתי בעמוד על <a href="/ניהול-מוניטין/">ניהול מוניטין לעסקים</a>.</p>',
      },
      { type: 'heading', level: 2, text: 'ייעוץ עסקי לחדרי כושר וסטודיו' },
      {
        type: 'richtext',
        html: '<p>חלק מהמאמנים מגיעים לשלב שבו הם פותחים סטודיו משלהם או חדר כושר קטן. ייעוץ עסקי לחדרי כושר שונה מייעוץ למאמן עצמאי, כי מרגע שיש מקום יש הוצאה קבועה שרצה גם בשעות שאין בהן אף אחד.</p><p>גם השאלות משתנות. כמה מנויים צריך כדי לכסות את השכירות והציוד, באילו שעות המקום ריק, ואיך מתמחרים מנוי חודשי מול כרטיסייה. בשלב הזה מתחילים גם להעסיק מאמנים נוספים, וצריך להחליט איך מתגמלים אותם: משכורת קבועה או תשלום לפי אימון.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-למכללות/ - "ייעוץ שיווקי למוסדות אקדמיים" (400 חשיפות,
   * מיקום 44) ו"ייעוץ למוסדות להשכלה גבוהה" (48). העמוד מונה "חיזוק גיוס
   * הסטודנטים" כיעד ולא אומר עליו מילה אחר כך. ממוקם לפני הסקשן על חוויית
   * סטודנט, שמתחיל מ"שלב הפניה הראשונית" וממשיך מכאן.
   *
   * לא נטען דבר על הכרה בתארים או על כללי פרסום של מוסדות. הפסקה האחרונה
   * אומרת רק שהבטחה צריכה להיות מגובה.
   *
   * 28.12.2026, לבקשת תומר: הסקשן הורחב בטבלת שלבים, ספירת הדרך להרשמה, יום
   * פתוח, הבטחות בפרסום וחלוקת תקציב. שלוש הפסקאות מ-5.12 נשארו. אין מספרים,
   * אין לקוח, ואין טענה על כללי המל"ג או על חובות ביטול: לא נבדקו. */
  {
    id: 'colleges-marketing-and-recruitment',
    page: '/ייעוץ-עסקי-למכללות/',
    after: /^ניהול חוויית סטודנט ושימור/,
    before: true,
    why: 'ביטוי חיפוש עם 400 חשיפות: ייעוץ שיווקי למוסדות אקדמיים. גיוס סטודנטים מופיע בעמוד כיעד בלבד',
    blocks: [
      { type: 'heading', level: 2, text: 'ייעוץ שיווקי למוסדות אקדמיים' },
      {
        type: 'richtext',
        html: '<p>גיוס סטודנטים הוא שיווק לכל דבר, עם מחזור החלטה ארוך במיוחד. מועמד מתחיל לחפש חודשים לפני ההרשמה, משווה כמה מוסדות, ומתייעץ עם המשפחה ועם חברים שכבר לומדים. ייעוץ שיווקי למוסדות אקדמיים צריך לעבוד לפי לוח הזמנים הזה, ולא לפי קמפיין של חודש.</p><p>קל לדבר עם כל המועמדים באותו מסר, מהפנייה הראשונה ועד ההרשמה. ואז מי שעוד לא בחר תחום ומי שכבר משווה שכר לימוד בין שתי מכללות מקבלים את אותה מודעה ואת אותה שיחה. לכן לפני שכותבים מסר, מחליטים לאיזה שלב הוא מיועד.</p>',
      },
      { type: 'heading', level: 3, text: 'מה מועמד שואל בכל שלב' },
      {
        type: 'table',
        html: '<table><thead><tr><th>איפה המועמד נמצא</th><th>מה הוא שואל</th><th>מה המוסד צריך להראות לו</th></tr></thead><tbody><tr><td>מתלבט בתחום</td><td>במה עובדים אחרי הלימודים האלה?</td><td>עמוד תוכנית עם הקורסים, המקצוע ושבוע לימודים רגיל</td></tr><tr><td>משווה בין מוסדות</td><td>כמה זה עולה, ואיך זה מסתדר עם העבודה?</td><td>שכר לימוד, ימי לימוד ומשך התואר, הכול בעמוד אחד</td></tr><tr><td>כמעט נרשם</td><td>יקבלו אותי? ומה אם אתחרט?</td><td>תנאי קבלה ברורים, מדיניות ביטול כתובה ושיחה עם אדם אחד שמלווה אותו</td></tr><tr><td>נרשם ומחכה</td><td>בחרתי נכון?</td><td>קשר קבוע עד יום הלימודים הראשון</td></tr></tbody></table>',
      },
      {
        type: 'richtext',
        html: '<p>השורה האחרונה היא זו שהכי קל לשכוח. בין ההרשמה לפתיחת השנה עוברים לפעמים חודשים, ובזמן הזה מוסדות אחרים ממשיכים לפנות לאותו אדם. שיחה מראש התוכנית, מפגש היכרות עם סטודנטים מהשנה הקודמת או מערכת שעות שנשלחת מוקדם עולים מעט, ושומרים על מי שכבר בחר בכם.</p>',
      },
      { type: 'heading', level: 3, text: 'איפה הולכים לאיבוד בדרך להרשמה' },
      {
        type: 'richtext',
        html: '<p>אני מתחיל מהשאלה מאיפה מגיעים היום הנרשמים, ומה קורה לפנייה מהרגע שהיא נכנסת. פנייה שמחכה ימים לשיחה ראשונה היא תקציב פרסום שהלך לאיבוד, ולכן מהירות המענה נבדקת לפני כל תקציב חדש.</p><p>את הדרך עצמה סופרים בשישה מספרים, לכל תוכנית לימודים בנפרד:</p>',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'כמה פניות נכנסו.',
          'עם כמה מהפונים באמת דיברו.',
          'כמה הגיעו ליום פתוח או לפגישת ייעוץ.',
          'כמה הגישו מועמדות.',
          'כמה נרשמו.',
          'כמה התחילו ללמוד.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>משווים כל שלב לאותו שלב בשנה שעברה, ומחפשים איפה המספר נופל. הרבה פניות ומעט שיחות מצביעות על המענה הטלפוני. הרבה מבקרים ביום הפתוח ומעט מועמדויות מצביעים על מה שקרה ביום עצמו, או על תוכנית שלא מוסברת טוב. את הטבלה הזו אפשר למלא גם בלי יועץ, מיומן הפניות וממערכת הרישום.</p>',
      },
      { type: 'heading', level: 3, text: 'יום פתוח שמוביל להרשמה' },
      {
        type: 'richtext',
        html: '<p>ביום פתוח המועמד כבר השקיע בכם חצי יום. חבל לתת לו שעה של נאומים. עדיף לחלק את היום לפי תוכניות: שיעור קצר לדוגמה, שיחה עם סטודנט בלי נציג של המוסד לידו, וזמן אישי לשאלות על קבלה ועל תשלום.</p><p>לפני שהמועמד יוצא, רושמים מה השאלה שנשארה לו פתוחה. למחרת מתקשרים אליו עם התשובה לשאלה הזו, ולא עם "רצינו לשמוע איך היה".</p>',
      },
      { type: 'heading', level: 3, text: 'בפרסום מבטיחים רק מה שאפשר לגבות' },
      {
        type: 'richtext',
        html: '<p>ייעוץ למוסדות להשכלה גבוהה מחייב גם זהירות במסר. מה שמבטיחים בפרסום, למשל על השמה בעבודה, צריך להיות מדויק ומגובה. סטודנט שמגלה פער בין ההבטחה למציאות מספר על זה לבאים אחריו.</p><p>הכלל שאני ממליץ עליו פשוט: ליד כל נתון שמפרסמים כותבים מאיזו שנה הוא, על איזו קבוצה של בוגרים ומי בדק אותו. אם אין מי שיחתום על המשפט, הוא לא עולה לאוויר. במקומו אפשר להראות דברים שקל לאמת, כמו מי המרצים, איפה עושים התנסות מעשית ומה בוגרים מספרים בשמם ובאישורם.</p>',
      },
      { type: 'heading', level: 3, text: 'לאן מפנים את התקציב' },
      {
        type: 'richtext',
        html: '<p>תקציב אחד לכל המוסד מסתיר את ההבדלים בין התוכניות. תוכנית שמתמלאת לבד לא צריכה את אותו פרסום כמו תוכנית חדשה, ותוכנית שחסרים בה כמה סטודנטים כדי להיפתח היא מקרה שלישי. לכן מתחילים ברשימה של המקומות הפנויים בכל תוכנית, ומחלקים את הכסף לפיה.</p><p>אחר כך קובעים כמה מותר לשלם על פנייה, לפי מספר הפניות שנדרשות לנרשם אחד בתוכנית הזו. איך עושים את החישוב הסברתי בעמוד על <a href="/שיווק-ממומן/">שיווק ממומן</a>. אם המוסד שלכם יודע כמה הוא מוציא על פרסום בשנה, אבל לא כמה עלה לו סטודנט אחד בכל תוכנית, שם הייתי מתחיל.</p>',
      },
    ],
  },

  /* /בניית-אסטרטגיה-עסקית/ - "סוגי אסטרטגיות עסקיות" (135) ו"אסטרטגיה עסקית
   * תחרותית" (87). העמוד מסביר איך בונים אסטרטגיה ולא אילו סוגים יש; המילה
   * "סוגי" לא הופיעה בו. החלוקה היא של מייקל פורטר (Competitive Strategy,
   * 1980), כולל "תקוע באמצע", ומיוחסת לו בטקסט. ממוקם לפני השאלות. */
  {
    id: 'strategy-page-porter-types',
    page: '/בניית-אסטרטגיה-עסקית/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'ביטויי חיפוש: סוגי אסטרטגיות עסקיות, ואסטרטגיה עסקית תחרותית. העמוד לא הציג סוגים',
    blocks: [
      { type: 'heading', level: 2, text: 'סוגי אסטרטגיות עסקיות' },
      {
        type: 'richtext',
        html: '<p>יש כמה דרכים לסווג אסטרטגיות. הסיווג שהכי עוזר לי בעסקים קטנים הוא של מייקל פורטר, שמחלק אסטרטגיה עסקית תחרותית לשלושה סוגים בסיסיים:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '<strong>הובלה בעלות.</strong> למכור במחיר נמוך מהמתחרים ועדיין להרוויח, כי העלויות נמוכות יותר. זה עובד כשיש היקף גדול או תהליך זול במיוחד.',
          '<strong>בידול.</strong> להציע משהו שהלקוח מוכן לשלם עליו יותר, כמו שירות, מומחיות או מותג. כאן המחיר לא חייב להיות הנמוך בשוק.',
          '<strong>מיקוד.</strong> לבחור פלח שוק צר ולשרת אותו טוב יותר מכולם, בעלות נמוכה או בבידול.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>לפי פורטר, עסק שמנסה להיות גם הזול וגם המיוחד בלי לבחור נתקע באמצע, ומפסיד לשני הצדדים. בעסק קטן הבחירה היא כמעט תמיד בין בידול למיקוד, כי קשה לנצח בעלות מול מתחרה גדול.</p>',
      },
    ],
  },

  /* /שיווק-ממומן-בפייסבוק/ - "כתיבה שיווקית בפייסבוק" (59), "קריאייטיב
   * לפרסום ממומן" (109), "קידום ממומן במטא" (15). העמוד מדבר על קריאייטיב
   * חמש פעמים ולא אומר מילה על הטקסט במודעה. נכנס כשתי טקטיקות נוספות אחרי
   * הטסטינג, באותו פורמט של "כותרת: הסבר" ובאותה פנייה בציווי. */
  {
    id: 'facebook-ads-copy-and-meta',
    page: '/שיווק-ממומן-בפייסבוק/',
    after: /^A\/B\/C טסטינג קריאייטיב קבוע/,
    why: 'ביטויי חיפוש: כתיבה שיווקית בפייסבוק, קריאייטיב לפרסום ממומן, קידום ממומן במטא. הטקסט במודעה לא הוזכר',
    blocks: [
      {
        type: 'richtext',
        html: '<p>כתיבה שיווקית בפייסבוק: הטקסט במודעה הוא חלק מהקריאייטיב לפרסום ממומן, בדיוק כמו הסרטון. השורה הראשונה צריכה לעצור את הגלילה, ולכן פתחו בבעיה של הלקוח או בתוצאה שהוא רוצה, ולא בשם העסק. כתבו כמו שהלקוח מדבר, ותנו לכל גרסה זווית אחרת: אחת על המחיר, אחת על הזמן שנחסך, ואחת על החשש שמונע ממנו לקנות.</p>',
      },
      {
        type: 'richtext',
        html: '<p>קידום ממומן במטא רץ על פייסבוק ועל אינסטגרם: מאותו מנהל מודעות, אותה מודעה מוצגת בשתי הפלטפורמות ובמיקומים שנקראים אחרת. ברילס ובסטוריז כמעט לא קוראים טקסט ארוך, אז המסר המרכזי צריך להופיע גם בתוך הסרטון עצמו.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-למטפלים/ - "ייעוץ עסקי לקליניקה" (96) ו"לקליניקות פרטיות"
   * (46). "קליניקה" כבר מופיעה בעמוד, אבל הצירוף לא. משפט אחד אחרי "למי
   * מתאים", בפנייה "אתם" כמו העמוד. */
  {
    id: 'therapists-private-clinic',
    page: '/ייעוץ-עסקי-למטפלים/',
    after: /^הייעוץ מתאים למטפלים בתחילת הדרך/,
    why: 'ביטוי חיפוש: ייעוץ עסקי לקליניקה פרטית. אזכור אחד, במקום שבו העמוד מגדיר למי הוא מתאים',
    blocks: [
      {
        type: 'richtext',
        html: '<p>זה נכון במיוחד למי שמנהלים קליניקה פרטית לבד, בלי קופה או מוסד שמפנים מטופלים. ייעוץ עסקי לקליניקה פרטית מתחיל משאלה פשוטה: כמה שעות טיפול בשבוע הקליניקה צריכה כדי לכסות את עצמה, ומאיפה הן יגיעו.</p>',
      },
    ],
  },

  /* /ייעוץ-לעסקים-קטנים/ - "ייעוץ אסטרטגי לעסקים קטנים" (200, מיקום 38).
   * "אסטרטגי" מופיעה בעמוד שמונה פעמים, אבל אף פעם לא כסוג ייעוץ. בלי
   * פנייה ישירה, כי העמוד מערבב "אתם" ו"אתה". */
  {
    id: 'small-business-strategic-consulting',
    page: '/ייעוץ-לעסקים-קטנים/',
    after: /^בהחלט! ייעוץ עסקי יכול להועיל/,
    why: 'ביטוי חיפוש: ייעוץ אסטרטגי לעסקים קטנים, וההבדל בינו לבין ייעוץ נקודתי',
    blocks: [
      {
        type: 'richtext',
        html: '<p>ההבדל המרכזי הוא בין ייעוץ שפותר בעיה נקודתית לבין ייעוץ אסטרטגי לעסקים קטנים. ייעוץ נקודתי מטפל בתמחור או בקמפיין. ייעוץ אסטרטגי שואל קודם לאן העסק הולך בשלוש השנים הקרובות, ואילו לקוחות ושירותים יביאו אותו לשם. רק אחרי זה מחליטים על התמחור ועל הקמפיין.</p>',
      },
    ],
  },

  /* /ייעוץ-עסקי-לעורכי-דין/ - "יועץ אסטרטגי לעורכי דין" (147, מיקום 24).
   * העוגן הוא פסקה מהסקשן "ייעוץ עסקי מול שיווק" שנוסף ב-18.11, ולכן הכניסה
   * הזאת חייבת לבוא אחרי lawyers-five-new-sections במערך. בפנייה "אתם". */
  {
    id: 'lawyers-strategic-consultant',
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    after: /^שיווק מביא פניות\. ייעוץ עסקי דואג/,
    why: 'ביטוי חיפוש: יועץ אסטרטגי לעורכי דין. אזכור אחד, בסקשן שמבדיל בין ייעוץ לשיווק',
    blocks: [
      {
        type: 'richtext',
        html: '<p>יש מי שמחפשים יועץ אסטרטגי לעורכי דין ומתכוונים בדיוק לזה: מישהו שעוזר להחליט באילו תחומים המשרד יתמקד, את מי הוא משרת ואיך הוא גדל, לפני שמחליטים כמה להשקיע בפרסום. זה החלק בעבודה שלי שמגיע לפני השיווק.</p>',
      },
    ],
  },
  /* Inbound links to /שיווק-באמצעות-וידאו/ (rule 9א), 11.12.2026. Both land
   * where the host page already talks about video: Elad's YouTube how-to
   * series on the leads page, and reels in the Instagram content list. The
   * Instagram paragraph stays clear of the captured "jump on the trend" line:
   * it adds a format, it does not argue with the page. */
  {
    id: 'leads-video-marketing-link',
    page: '/לידים-לעסק/',
    after: /^2\. תוכן שפותר בעיות אמיתיות/,
    why: 'קישור נכנס לעמוד שיווק באמצעות וידאו, מהמקום שבו אלעד מספר על סדרת הסרטונים שלו ביוטיוב',
    blocks: [
      {
        type: 'richtext',
        html: '<p>אותו עיקרון עובד גם בסרטונים קצרים: כל שאלה שלקוח שואל אתכם בטלפון היא סרטון שעונה עליה. איך מוצאים את השאלות, מצלמים כמה תשובות בבוקר אחד ומחליטים איפה כל סרטון יעלה, כתבתי בעמוד על <a href="/שיווק-באמצעות-וידאו/">שיווק באמצעות וידאו לעסק</a>.</p>',
      },
    ],
  },
  {
    id: 'instagram-video-marketing-link',
    page: '/שיווק-באינסטגרם/',
    before: true,
    after: /^האשטאגים - לא מה שחשבתם/,
    why: 'קישור נכנס לעמוד שיווק באמצעות וידאו, מיד אחרי רשימת סוגי התוכן שבה מופיעים הריילס',
    blocks: [
      {
        type: 'richtext',
        html: '<p>ריל לא חייב להיות הפקה. סרטון קצר שבו אתם עונים על שאלה של לקוח עובד כריל, ואפשר להשתמש בו גם באתר ובתשובה בוואטסאפ. פירטתי את זה בעמוד על <a href="/שיווק-באמצעות-וידאו/">שיווק באמצעות וידאו</a>.</p>',
      },
    ],
  },
  /* /ייעוץ-עסקי-לחנויות-בגדים/ - inbound link to the jewellery page (rule 9א),
   * 12.12.2026. Sits at the end of the processes-and-numbers section, whose
   * subject is the data a shop has and does not use. Written without direct
   * address, because this page says אתה and the new sentence should not
   * pick a side. */
  {
    id: 'clothing-jewellery-link',
    page: '/ייעוץ-עסקי-לחנויות-בגדים/',
    before: true,
    after: /^אותנטיות, שקיפות וליווי אמיתי/,
    why: 'קישור נכנס לעמוד ייעוץ עסקי לחנויות תכשיטים, בסוף הסקשן על הנתונים שהחנות מחזיקה',
    blocks: [
      {
        type: 'richtext',
        html: '<p>הנתון שהכי קל לפספס בחנות הוא מי נכנס ולא קנה. בחנות בגדים זה מי שמדד ויצא. בחנות תכשיטים זה מי שבא לתיקון, ושם הביקור הזה קובע לאן הלקוח ילך בקנייה הבאה. על המקרה הזה כתבתי בעמוד על <a href="/ייעוץ-עסקי-לחנויות-תכשיטים/">ייעוץ עסקי לחנויות תכשיטים</a>.</p>',
      },
    ],
  },

  /* /שיווק-ממומן/ - expanded on 13.12.2026 at Tomer's request: "תשפר
   * משמעותית את העמוד של שיווק ממומן עם תוכן איכותי, תרחיב ותעמיק את התוכן".
   *
   * What the captured page had: a list of channels, a paragraph on the future,
   * a glossary of dashboard metrics and a paragraph on Google Ads. All of it
   * describes the advertising platforms. Nothing in it helps a business owner
   * decide anything: which channel, how much a lead may cost, why a campaign
   * that "works" loses money. Those are the four sections added here, in the
   * order a reader meets the questions. Not a word of the captured copy moves.
   *
   * Angles left to neighbours: Facebook campaign mechanics (objectives,
   * audiences, creative) belong to /שיווק-ממומן-בפייסבוק/, budget for Facebook
   * to /פרסום-בפייסבוק/, and where leads come from in general to /לידים-לעסק/.
   *
   * Deliberately not claimed: no market price per click or per lead, no
   * conversion benchmark, no response-time statistic and no client result.
   * The lead-ceiling arithmetic is the reader's own numbers, and the figure's
   * caption says it shows a ratio, not prices. */
  {
    id: 'ppc-search-or-social',
    page: '/שיווק-ממומן/',
    before: true,
    after: /^מה צופן לנו העתיד ואיפה יועץ שיווק ממומן נכנס לתמונה\?$/,
    why: 'העמוד מונה ערוצים ולא אומר איך בוחרים ביניהם: ביקוש קיים בחיפוש מול ביקוש שנוצר ברשתות',
    blocks: [
      { type: 'heading', level: 2, text: 'גוגל או רשתות חברתיות: מי כבר מחפש אתכם' },
      {
        type: 'richtext',
        html: '<p>לפני שבוחרים ערוץ, אני שואל שאלה אחת: האם הלקוח שלכם יודע שהוא צריך אתכם? אם הצינור התפוצץ הבוקר, הוא מקליד "אינסטלטור" בגוגל. אף אחד לא גולל באינסטגרם כדי למצוא אינסטלטור.</p>',
      },
      {
        type: 'richtext',
        html: '<p>בגוגל אתם פוגשים ביקוש שכבר קיים. האדם חיפש, ואתם עונים לו. התחרות על המקום הראשון גבוהה, אבל מי שלחץ כבר נמצא באמצע החלטה.</p>',
      },
      {
        type: 'richtext',
        html: '<p>ברשתות החברתיות אתם מייצרים ביקוש. האדם לא חיפש כלום, הוא גלל. המודעה צריכה לעצור אותו ולגרום לו לרצות משהו שלא חשב עליו לפני רגע. זה עובד טוב למוצר שמבינים בשנייה אחת של תמונה: מסעדה, בגד, סדנה. זה עובד פחות לשירות שנזכרים בו רק כשיש בעיה.</p>',
      },
      {
        type: 'richtext',
        html: '<p>לינקדאין שייך לקטגוריה אחרת. מגיעים בו לפי תפקיד ולפי חברה, ולכן הוא מתאים כשהלקוח הוא מנהל בארגון ולא אדם פרטי.</p>',
      },
      {
        type: 'richtext',
        html: '<p>לעסק שמתחיל אני ממליץ על ערוץ אחד, ולא על שלושה במקביל. תקציב קטן שמתחלק לשלושה לא מספיק לאף אחד מהם כדי ללמוד משהו. אם בחרתם ברשתות, כתבתי בנפרד איך בונים <a href="/שיווק-ממומן-בפייסבוק/">קמפיין ממומן בפייסבוק</a> שלא נשען על טרגוט ידני.</p>',
      },
    ],
  },
  {
    id: 'ppc-lead-ceiling',
    page: '/שיווק-ממומן/',
    before: true,
    after: /^מה נחשב לערוץ הפופולרי ביותר לקידום ממומן\?$/,
    why: 'רשימת המדדים נעצרת בליד. החסר: כמה מותר לשלם על ליד, לפי הרווח מלקוח ויחס הסגירה של העסק עצמו',
    blocks: [
      {
        type: 'richtext',
        html: '<p>כל המדדים ברשימה הזו נעצרים בליד. מערכת הפרסום יודעת שמישהו השאיר פרטים. היא לא יודעת אם חזרתם אליו, אם הוא קנה, וכמה הרווחתם ממנו. את החצי השני של התמונה רק אתם יכולים לראות.</p>',
      },
      { type: 'heading', level: 2, text: 'כמה מותר לשלם על ליד' },
      {
        type: 'richtext',
        html: '<p>זו השאלה שאני שואל בעל עסק לפני שאני פותח קמפיין אחד. התשובה שאני שומע בדרך כלל היא מחיר שמישהו אמר שמקובל בתחום, או מה ששילמו בפעם הקודמת. המספר הנכון מגיע מהעסק שלכם.</p>',
      },
      {
        type: 'richtext',
        html: '<p>החשבון קצר. קחו את הרווח הגולמי מלקוח ממוצע: מה שנשאר לכם אחרי עלות המוצר או שעות העבודה, ולא המחיר ששילם. הכפילו אותו ביחס הסגירה שלכם, כלומר בחלק מהפניות שהופכות ללקוחות. התוצאה היא התקרה. ליד שעולה יותר ממנה מפסיד לכם כסף, גם כשהקמפיין נראה מצוין בדוח.</p>',
      },
      {
        type: 'richtext',
        html: '<p>מכאן נובע משהו שבעלי עסקים מופתעים לשמוע. אם תסגרו שתיים מכל עשר פניות במקום אחת, עלות הלקוח שלכם יורדת בחצי, בלי לגעת במודעה. להוריד את מחיר הקליק בחצי קשה הרבה יותר.</p>',
      },
      {
        type: 'figure',
        caption:
          'כל לבנה היא ליד אחד, ובשלוש העמודות הוא עולה אותו דבר. משתנה רק כמה פניות צריך כדי לסגור לקוח אחד. הקו המקווקו הוא הרווח מלקוח, והלבנים הכתומות שמעליו הן הפסד. האיור מראה יחס, לא מחירים.',
        html: `<svg class="diagram__svg" viewBox="0 0 680 570" role="img" aria-labelledby="ppc-lead-title ppc-lead-desc">
  <title id="ppc-lead-title">אותו מחיר לליד, שלוש עלויות שונות ללקוח</title>
  <desc id="ppc-lead-desc">שלוש עמודות של לבנים זהות, כל לבנה היא ליד אחד באותו מחיר. בעמודה הימנית העסק סוגר לקוח אחד מכל שתי פניות, ולכן לקוח עולה שתי לבנים. בעמודה האמצעית לקוח אחד מכל ארבע, ארבע לבנים. בעמודה השמאלית לקוח אחד מכל שמונה, שמונה לבנים. קו כתום חוצה את שלוש העמודות בגובה חמש לבנים ומסמן את הרווח מלקוח אחד. שתי העמודות הראשונות נשארות מתחתיו. בעמודה השלישית שלוש לבנים עוברות את הקו, והן מסומנות כהפסד.</desc>

  <text class="diagram__eyebrow" x="650" y="48" text-anchor="start">אותו מחיר לליד</text>
  <text class="diagram__head" x="650" y="86" text-anchor="start">כמה לידים עולה לקוח אחד</text>
  <rect class="diagram__rule" x="584" y="98" width="66" height="5" rx="2.5"/>

  <rect class="diagram__chip" x="475" y="444" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="475" y="402" width="130" height="36" rx="8"/>

  <rect class="diagram__chip" x="275" y="444" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="275" y="402" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="275" y="360" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="275" y="318" width="130" height="36" rx="8"/>

  <rect class="diagram__chip" x="75" y="444" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="75" y="402" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="75" y="360" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="75" y="318" width="130" height="36" rx="8"/>
  <rect class="diagram__chip" x="75" y="276" width="130" height="36" rx="8"/>
  <rect class="diagram__badge" x="75" y="234" width="130" height="36" rx="8"/>
  <rect class="diagram__badge" x="75" y="192" width="130" height="36" rx="8"/>
  <rect class="diagram__badge" x="75" y="150" width="130" height="36" rx="8"/>

  <line class="diagram__line diagram__line--rising" x1="40" y1="273" x2="640" y2="273" stroke-dasharray="10 8"/>
  <text class="diagram__note" x="636" y="258" text-anchor="start">הרווח מלקוח אחד</text>
  <text class="diagram__note" x="340" y="214" text-anchor="middle">מה שמעל הקו</text>
  <text class="diagram__note" x="340" y="242" text-anchor="middle">הוא הפסד על כל לקוח</text>

  <line class="diagram__axis" x1="40" y1="486" x2="640" y2="486"/>

  <text class="diagram__note" x="540" y="518" text-anchor="middle">סוגרים 1 מכל 2</text>
  <text class="diagram__note" x="540" y="548" text-anchor="middle">לקוח עולה 2 לידים</text>
  <text class="diagram__note" x="340" y="518" text-anchor="middle">סוגרים 1 מכל 4</text>
  <text class="diagram__note" x="340" y="548" text-anchor="middle">לקוח עולה 4 לידים</text>
  <text class="diagram__note" x="140" y="518" text-anchor="middle">סוגרים 1 מכל 8</text>
  <text class="diagram__note" x="140" y="548" text-anchor="middle">לקוח עולה 8 לידים</text>
</svg>`,
      },
    ],
  },
  /* A photo from the same shoot as lib/portraits.mjs, sent by Tomer on
   * 17.12.2026: Elad at a table with two people, pointing at a chart on a
   * laptop. Every other photo of him is a portrait; this is the only one of
   * him working with someone, so it goes where the page says the business
   * owner holds the half of the data the ad platform cannot see.
   *
   * Not a portrait frame: it is a landscape scene and takes the column width.
   * No caption, and the alt says only what is in the frame. Who the two
   * people are, and what the chart shows, was not supplied, so neither is
   * named. Must come after 'ppc-lead-ceiling', whose paragraph it anchors on. */
  {
    id: 'ppc-meeting-photo',
    page: '/שיווק-ממומן/',
    after: /^כל המדדים ברשימה הזו נעצרים בליד/,
    why: 'תמונה של אלעד בפגישה מול מסך עם גרף, בנקודה שבה העמוד אומר שאת חצי הנתונים רואה רק בעל העסק',
    blocks: [
      {
        type: 'image',
        src: '/assets/images/elad/elad-shurati-meeting.jpg',
        alt: 'אלעד שורתי יושב ליד שולחן עם שני אנשים ומצביע על גרף במסך של מחשב נייד',
        width: 1448,
        height: 1086,
      },
    ],
  },
  {
    id: 'ppc-after-the-click',
    page: '/שיווק-ממומן/',
    before: true,
    after: /^לסיכום$/,
    why: 'למה קמפיין שמביא פניות לא מחזיר את עצמו: הדליפות שאחרי הקליק, ותקציב ראשון שנבנה כניסוי',
    blocks: [
      { type: 'heading', level: 2, text: 'איפה הכסף בורח אחרי הקליק' },
      {
        type: 'richtext',
        html: '<p>כשאני בודק קמפיין שלא מחזיר את עצמו, אני כמעט אף פעם לא מתחיל במודעות. אני מתחיל בטלפון של העסק ובעמוד שהמודעה שולחת אליו. שם, לעיתים קרובות, נמצאת הבעיה:</p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'המודעה מבטיחה דבר אחד, והקליק נוחת בעמוד הבית. הגולש צריך לחפש מחדש את מה שהבטחתם לו, ורובם לא יטרחו.',
          'פנייה נכנסת בצהריים, ומישהו חוזר אליה למחרת. עד אז הלקוח כבר דיבר עם מי שענה לו קודם.',
          'מי שעונה לטלפון לא יודע שרץ קמפיין, ולא מבין על איזו הצעה הלקוח מדבר.',
          'אף אחד לא רושם מאיפה הגיע כל לקוח. אחרי שלושה חודשים אין שום דרך לדעת אם הכסף עבד.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>אלה בעיות של העסק ולא של הפרסום, ולכן מנהל קמפיינים לא תמיד רואה אותן. בגלל זה אני מסתכל על שיווק ממומן יחד עם המכירות והשירות, כחלק מאותה שרשרת. עמוד שמדבר בדיוק על מה שהמודעה הבטיחה הוא חלק מ<a href="/בניית-אתרים/">בניית אתר שנועד למכור</a>, וזה המקום הראשון שאני מתקן.</p>',
      },
      { type: 'heading', level: 2, text: 'תקציב ראשון: איך בודקים בלי לשרוף כסף' },
      {
        type: 'richtext',
        html: '<p>קמפיין ראשון הוא ניסוי. המטרה שלו היא ללמוד, ולכן מחליטים מראש מה ייחשב הצלחה ומתי עוצרים:</p>',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'בחרו שירות אחד או מוצר אחד, את זה שהרווח עליו הכי ברור לכם.',
          'קבעו את התקרה לליד לפי החשבון שלמעלה, לפני שמוציאים שקל.',
          'שפטו לפי מספר פניות ולא לפי ימים. שבוע עם שלוש פניות לא מלמד כלום.',
          'רשמו כל פנייה: מאיפה הגיעה, מי חזר אליה ומה יצא ממנה. מחברת מספיקה.',
          'החליטו מראש מה עושים אם התקרה נשברת: משנים את העמוד, משנים את המודעה, או עוצרים.',
        ],
      },
      {
        type: 'richtext',
        html: '<p>ואגיד גם משהו שלא משרת אותי: קמפיין חיפוש קטן בגוגל לעסק מקומי אפשר להקים לבד, בלי סוכנות ובלי יועץ. מה שקשה לראות לבד הוא את כל השרשרת, מהמודעה דרך הטלפון ועד הכסף שנכנס. שם עוזרת היכרות עם <a href="/לידים-לעסק/">הדרך שבה ליד הופך ללקוח</a>, ושם נחסכות הטעויות היקרות.</p>',
      },
      {
        type: 'richtext',
        html: '<p>אם הקמפיין שלכם מביא פניות והחשבון בבנק לא זז, אל תתחילו ממחיר הקליק. תתחילו ממה שקורה אחרי שהטלפון מצלצל.</p>',
      },
    ],
  },

  /* 16.12.2026 - איחוד עמודי הפייסבוק, בבקשת תומר. /פרסום-בפייסבוק/ יורד
   * בהפניית 301 (retiredPages), והחלק היחיד בו שלא היה כבר כאן, פרסום לעסקים
   * מקומיים, עובר לכאן במילים של אלעד מהלכידה. המשפט על אזור השירות הוא
   * הגשר לפסקה על קהל רחב שכבר בעמוד, כדי ששני החלקים לא יסתרו. ממוקם לפני
   * "אזהרת המסע". */
  {
    id: 'facebook-merge-local-businesses',
    page: '/שיווק-ממומן-בפייסבוק/',
    after: /^אזהרת המסע/,
    before: true,
    why: 'איחוד עם /פרסום-בפייסבוק/: הסקשן על עסקים מקומיים עובר לעמוד שנשאר',
    blocks: [
      { type: 'heading', level: 2, text: 'פרסום בפייסבוק לעסקים מקומיים' },
      {
        type: 'richtext',
        html: '<p>עסקים מקומיים יכולים להרוויח המון מפייסבוק. מסעדות, מנעולנים, קליניקות, יועצים, מתקינים, חנויות ובעלי מקצוע, כולם יכולים להשתמש בפרסום ממוקד לפי אזור גיאוגרפי ולהגיע בדיוק לאנשים הרלוונטיים.</p>',
      },
      {
        type: 'richtext',
        html: '<p>בעסק מקומי, אזור השירות הוא בדרך כלל ההגבלה היחידה שכדאי לשים על הקהל. את כל השאר משאירים רחב, ונותנים למודעה עצמה לבחור את האנשים.</p>',
      },
      {
        type: 'richtext',
        html: '<p>אני רואה לא מעט עסקים מקומיים שמצליחים לייצר זרם קבוע של לקוחות בזכות קמפיינים פשוטים אבל מדויקים מאוד. לא תמיד צריך תקציבי ענק. צריך לדעת לעבוד נכון.</p>',
      },
    ],
  },

  /* 16.12.2026 - איחוד /אודות-2/ ("ייעוץ אסטרטגי") לתוך בניית אסטרטגיה עסקית,
   * בבקשת תומר. שני העמודים התחרו על אותו נושא, ולאף אחד מהם לא היו קליקים.
   * /אודות-2/ יורד בהפניית 301, והתוכן שלו שלא היה כאן (מה זה ייעוץ אסטרטגי
   * ולמי הוא מועיל) עובר לכאן במילים של אלעד מהלכידה, מקוצר. השאלות שלו לא
   * עברו: הן היו על תוכן שיווקי ופיתוח עסקי, לא על אסטרטגיה. ממוקם אחרי סוגי
   * האסטרטגיות ולפני השאלות. */
  {
    id: 'strategy-merge-strategic-consulting',
    page: '/בניית-אסטרטגיה-עסקית/',
    after: /^שאלות ותשובות\s*$/,
    before: true,
    why: 'איחוד עם /אודות-2/: מה זה ייעוץ אסטרטגי ולמי הוא מועיל',
    blocks: [
      { type: 'heading', level: 2, text: 'ייעוץ אסטרטגי: למי הוא מתאים?' },
      {
        type: 'richtext',
        html: '<p>ייעוץ אסטרטגי הוא תהליך שנועד לעזור לעסקים להגדיר את המטרות שלהם, לנתח את השוק ואת המתחרים, ולפתח תוכנית פעולה ברורה להשגת הצלחה ארוכת טווח.</p>',
      },
      {
        type: 'richtext',
        html: '<p>מהניסיון שלי, רוב בעלי העסקים עסוקים בניהול היום-יום של העסק, בטיפול בלקוחות ובפתרון בעיות שוטפות. זה לא תמיד משאיר מספיק זמן לחשוב על התמונה הגדולה. ייעוץ אסטרטגי מאפשר להתרחק מהשגרה ולהתמקד בשאלות החשובות באמת: מה החזון, באיזה שוק פועלים, מי המתחרים, ומה היתרונות והחולשות של העסק.</p>',
      },
      {
        type: 'richtext',
        html: '<p><strong>ייעוץ אסטרטגי מועיל במיוחד עבור:</strong></p>',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '<strong>עסקים חדשים:</strong> לבנות את העסק על בסיס מוצק ולפתח <a href="/בניית-אסטרטגיה-שיווקית/">אסטרטגיית שיווק</a> מוצלחת.',
          '<strong>עסקים שנתקעים:</strong> אם העסק תקוע ולא מצליח לצמוח, לזהות את הבעיות ולמצוא פתרונות.',
          '<strong>עסקים שעומדים בפני שינויים:</strong> שינויים בשוק, בטכנולוגיה או בחברה הם אתגר לכל עסק. ייעוץ אסטרטגי עוזר להתאים את העסק אליהם ולהישאר רלוונטיים.',
        ],
      },
    ],
  },

  /* 16.12.2026 - /ייעוץ-עסקי-לקבלנים/ - קישור תוכן נכנס ל-/ייעוץ-עסקי-לקבלן-שיפוצים/,
   * בבקשת תומר לחזק את עמוד קבלן השיפוצים (המיקום הכי טוב באתר בחיפוש, 9.7,
   * ומעט קישורים נכנסים). העוגן הוא הפסקה על תזרים; העמוד המקושר מפרט לוח
   * תשלומים לפי אבני דרך ותמחור תוספות, ולכן המשפט מתאר רק את מה שכתוב שם. */
  {
    id: 'contractors-link-to-renovation',
    page: '/ייעוץ-עסקי-לקבלנים/',
    after: /^כפי שלמדתי לאורך השנים, תזרים מזומנים/,
    why: 'קישור תוכן נכנס לקבלן שיפוצים: אצל לקוח פרטי התזרים תלוי בלוח התשלומים ובתוספות',
    blocks: [
      {
        type: 'richtext',
        html: '<p>בשיפוצים אצל לקוח פרטי התזרים רגיש עוד יותר, כי התשלומים מגיעים לפי שלבים והתוספות מתבקשות באמצע העבודה. איך קושרים כל תשלום לשלב שמגיע לפני ההוצאות הגדולות, ואיך מתמחרים תוספת לפני שמבצעים אותה, פירטתי בעמוד על <a href="/ייעוץ-עסקי-לקבלן-שיפוצים/">ייעוץ עסקי לקבלן שיפוצים</a>.</p>',
      },
    ],
  },
]

/* ------------------------------------------------- image replacements */

/**
 * A captured image replaced by another one, on one named page.
 *
 * Added on 13.12.2026 for /שיווק-ממומן/, where Tomer asked for the photo of
 * Elad to be replaced with one of the new shoot. The captured src is named in
 * full and must be found on that page exactly `expect` times, so a re-crawl
 * that moves or drops the image stops the build instead of leaving the old
 * photo in place or the new one nowhere.
 *
 * The replacement takes the portrait frame (`variant: 'portrait'`) that
 * lib/portraits.mjs gives every other photo of Elad, so it looks the same
 * as on the pages around it.
 */
export const imageSwaps = [
  {
    id: 'ppc-new-photo',
    page: '/שיווק-ממומן/',
    from: 'https://elad-digital.co.il/wp-content/uploads/2025/08/אלעד-שורתי-min-1-1024x683.webp',
    to: { src: photos.hands.src, alt: photos.hands.alt, variant: 'portrait' },
    expect: 1,
    why: 'תומר ביקש תמונה חדשה של אלעד בעמוד. הצילום של ידיים שלובות ליד שולחן ישיבות מתאים לעמוד שעוסק בחשבון ובהחלטות, ולא היה בשימוש בעמודי השיווק הסמוכים',
  },
]

/* ------------------------------------------------------ alt text */

/**
 * Alt text for images that arrived with none - nothing in the page markup and
 * nothing in the WordPress media library either. Each line here was written by
 * opening the image and describing what is in the frame, which is why it lives
 * in the corrections layer: it is a reviewed editorial decision, not something
 * the build is allowed to invent on its own.
 *
 * The two infographics are transcribed rather than summarised. Their content
 * is text, so a reader using a screen reader should get the same list that a
 * sighted reader gets, not "infographic about market research".
 *
 * Keyed by the decoded URL - the src in the capture is percent-encoded.
 */
export const imageAlts = {
  'https://elad-digital.co.il/wp-content/uploads/2025/02/אינפוגרפיה-על-מחקר-שוק-מאת-אלעד-שורתי-812x1024.png':
    'אינפוגרפיה: מטרות מחקר שוק - הגדרת מטרות, איסוף נתונים, ניתוח נתונים ופיתוח המלצות, ארבעה שלבים שמובילים לאסטרטגיות עסקיות משופרות',
  'https://elad-digital.co.il/wp-content/uploads/2025/01/עקרונות-פיתוח-עסקי.png':
    'אינפוגרפיה: עקרונות פיתוח עסקי - ניתוח שוק, מחקר מתחרים, חזון ויעדים, חדשנות ויצירתיות, ניהול פיננסי ובניית אסטרטגיה',
  'https://elad-digital.co.il/wp-content/uploads/2025/08/אלעד-שורתי-min-1-1024x683.webp':
    'אלעד שורתי בחולצה תכלת על רקע מגדלי משרדים',
  'https://elad-digital.co.il/wp-content/uploads/2025/01/אלעד.jpg':
    'אלעד שורתי, תמונת פורטרט בשחור לבן',
  'https://elad-digital.co.il/wp-content/uploads/2024/06/3E9A2033-1024x683.jpg':
    'אלעד שורתי עומד על רקע לבן בחולצה מודפסת',
  'https://elad-digital.co.il/wp-content/uploads/2023/07/team-work-process-young-business-managers-crew-working-with-new-startup-project-labtop-wood-table-typing-keyboard-texting-message-analyze-graph-plans-1024x683.jpg':
    'שני אנשי עסקים מצביעים על מסך טאבלט, ועל השולחן שלפניהם דוחות וגרפים מודפסים',
  'https://elad-digital.co.il/wp-content/uploads/2023/07/CTA-contact-us-new.png':
    'אישה מצביעה על סקיצה של ממשק ולוח מחוונים המצוירת על לוח לבן',
}

/* ---------------------------------------------------- FAQ items to drop */

export const faqDrops = [
  {
    page: '/ייעוץ-עסקי-למאמני-כושר/',
    match: 'ביבוא או ברהיטים',
    why: 'שאלה על חנות רהיטים בעמוד של מאמני כושר - הועתקה מעמוד אחר.',
  },
]

/* ---------------------------------------------------- FAQ items to add */

/**
 * שאלות שנוספות לבלוק ה-faq של עמוד שהועבר.
 *
 * נוסף ב-18.11.2026. עד אז אפשר היה רק להוריד שאלה (`faqDrops`) ולא להוסיף,
 * והדרך היחידה להוסיף הייתה `blockInserts` - שמייצר בלוק faq שני בעמוד, ומתוכו
 * שתי סכמות FAQPage נפרדות. זה נכון יותר: השאלות נכנסות לבלוק הקיים, ולכן יש
 * בעמוד רשימה אחת וסכמה אחת.
 *
 * השאלות נספרות באורך העמוד ומופיעות בסכמה, בדיוק כמו השאלות שנלכדו.
 */
export const faqAdds = [
  {
    id: 'ppc-faq-three-more',
    page: '/שיווק-ממומן/',
    why: 'שלוש שאלות שבעל עסק שואל לפני שהוא מפעיל קמפיין, ושהעמוד לא ענה עליהן: מתי שופטים, מי מנהל, ולמי זה לא מתאים',
    items: [
      {
        q: 'אחרי כמה זמן אפשר לדעת אם קמפיין ממומן עובד?',
        a: '<p>יש שתי שאלות, והתשובה לכל אחת מגיעה בזמן אחר. האם המודעות מגיעות לאנשים הנכונים רואים מהר, לפי מילות החיפוש שהביאו קליקים ולפי מי שפנה. האם הקמפיין מרוויח רואים רק אחרי שהפניות הפכו ללקוחות, ובעסק עם מחזור מכירה ארוך זה לוקח זמן. בינתיים, שינוי כל יומיים מוחק את מה שהקמפיין הספיק ללמוד.</p>',
      },
      {
        q: 'לנהל קמפיין ממומן לבד או דרך מנהל קמפיינים?',
        a: '<p>השאלה היא כמה שעות יש לכם. ניהול לבד דורש זמן קבוע בכל שבוע, גם בשבוע עמוס. כשיש כמה ערוצים, הרבה מוצרים או תקציב שגדל, מנהל קמפיינים חוסך יותר משהוא עולה. אם אתם שוכרים מישהו, בקשו שהחשבון יהיה רשום על שמכם, כדי שההיסטוריה תישאר אצלכם אם תחליפו אותו.</p>',
      },
      {
        q: 'האם שיווק ממומן מתאים לכל עסק?',
        a: '<p>לא. הוא מתאים לעסק שיודע כמה הוא מרוויח מלקוח, ושיש בו מי שיחזור לפניות מהר. עסק שמרוויח מעט מאוד על כל לקוח יתקשה לשלם על לידים, ועדיף שיתחיל מהפניות ומתוכן. ומוצר שאנשים לא רוצים, פרסום רק יביא אליו יותר אנשים שלא יקנו.</p>',
      },
    ],
  },
  {
    id: 'lawyers-faq-three-more',
    page: '/ייעוץ-עסקי-לעורכי-דין/',
    why: 'שלוש שאלות שמכסות כוונות חיפוש שהעמוד לא ענה עליהן: זמן לתוצאות, התאמה לעצמאי, וההבדל מול חברת שיווק',
    items: [
      {
        q: 'כמה זמן לוקח לראות תוצאות מייעוץ עסקי למשרד עורכי דין?',
        a: '<p>זה תלוי במצב שבו המשרד נמצא. שינויים בתמחור ובסינון פניות מורגשים בדרך כלל מהר יחסית. שינויים במבנה התחומים ובשיווק לוקחים יותר זמן, ולכן התהליך כולל מעקב קבוע ולא פגישה חד פעמית.</p>',
      },
      {
        q: 'האם ייעוץ עסקי מתאים גם לעורך דין עצמאי שעובד לבד?',
        a: '<p>כן, ולפעמים שם הוא משמעותי במיוחד. עורך דין עצמאי הוא גם המקצוען, גם המנהל וגם איש המכירות, וכל החלטה עסקית משפיעה ישירות על הזמן וההכנסה שלו.</p>',
      },
      {
        q: 'מה ההבדל בין יועץ עסקי לבין חברת שיווק לעורכי דין?',
        a: '<p>חברת שיווק מתמקדת בהבאת פניות. יועץ עסקי מסתכל על המשרד כולו: תמחור, תחומים, תהליכי עבודה והפיכת פניות ללקוחות. בדרך כלל כדאי לסדר קודם את הבסיס העסקי, ורק אז להגדיל תקציבי פרסום.</p>',
      },
    ],
  },
]

/* ------------------------------------- FAQ blocks for pages with none */

/**
 * בלוק "שאלות ותשובות" חדש לעמוד שהועבר ולא היה בו בכלל.
 *
 * נוסף ב-7.12.2026, לבקשת תומר: 22 עמודים בלי שאלות ותשובות בסוף העמוד קיבלו
 * 8-13 שאלות כל אחד. `faqAdds` יודע רק להוסיף לבלוק קיים, ולכן זה מנגנון נפרד.
 *
 * הבלוק נכנס עם כותרת H2 "שאלות ותשובות", כמו בעמודים שנלכדו עם שאלות, לפני
 * הבלוק שסוגר את גוף העמוד: בלוק התבנית בעמודים, ו"שתפ\י את המאמר" בפוסטים.
 * אם בעמוד כבר יש בלוק faq, או שנקודת העיגון חסרה או כפולה, הבנייה נעצרת.
 *
 * הסטייה מהמדריך מתועדת: `docs/content-guide.md` קובע 3-5 שאלות בעמוד חדש.
 * כאן מדובר בעמודים שהועברו, ותומר ביקש במפורש 8-13. הכלל שבגללו המדריך קיים,
 * שאף שאלה לא חוזרת על שאלה מעמוד אחר, נאכף למטה בזמן הבנייה.
 *
 * התוכן עצמו נמצא ב-`scripts/lib/faq-blocks/*.mjs`, קובץ לכל קבוצת עמודים, כדי
 * שהקובץ הזה יישאר קריא. בלי מספרים, סיפורי לקוח או טענות רגולטוריות.
 *
 * 18.12.2026: עמוד הבית נוסף (`e.mjs`), עם 12 שאלות וכותרת משלו (`heading`).
 */
export const faqBlocks = [...faqBlocksA, ...faqBlocksB, ...faqBlocksC, ...faqBlocksD, ...faqBlocksE]

/* ------------------------------------------- lastmod per page */

/**
 * תאריך עדכון אמיתי לעמוד שהועבר, במקום תאריך הלכידה מוורדפרס.
 *
 * נוסף ב-18.11.2026, וסוגר את ממצא 15 לעמודים שמופיעים כאן. עמוד שהועבר נושא
 * בסייטמאפ את `lastmod` שנלכד, גם אחרי שהוספנו לו תוכן דרך שכבת התיקונים.
 * `/ייעוץ-עסקי-לעורכי-דין/` הכריז 2025-12-09 אחרי שנכתבו לתוכו חמישה סקשנים
 * חדשים, כלומר אמר לגוגל במפורש שאין מה לחזור ולסרוק.
 *
 * רק עמודים שהתוכן שלהם באמת השתנה נכנסים לכאן. חידוש התאריך בלי שינוי מאחוריו
 * הוא בדיוק אחד מסימני האזהרה של גוגל לתוכן שנכתב למנוע החיפוש.
 */
export const lastmodFixes = {
  '/ייעוץ-עסקי-ליועצי-משכנתאות/': {
    lastmod: '2026-12-18T12:00:00+02:00',
    why: 'פסקה חדשה על הקשר עם מתווכים, עם קישור לעמוד על ייעוץ עסקי למתווכי נדל"ן',
  },
  '/ייעוץ-עסקי-לרופאים/': {
    lastmod: '2026-12-17T15:00:00+02:00',
    why: 'שני סקשנים חדשים: מה נבדק בפגישה הראשונה עם רופא, ותמחור הביקור והעבודה שאחריו',
  },
  '/סוכני-ai/': {
    lastmod: '2026-12-16T14:00:00+02:00',
    why: 'סקשן חדש "בניית סוכן AI לעסק: מאיפה מתחילים" ו-H2 מדויק יותר, מביטויי Search Console (התאריך שנלכד היה 2026-01-03)',
  },
  '/ייעוץ-עסקי-לעורכי-דין/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: '18.11: חמישה סקשנים חדשים, שלוש שאלות, H1 ותיאור חדשים (התאריך שנלכד היה 2025-12-09). 5.12: פסקה על ייעוץ אסטרטגי',
  },
  // 5.12.2026 - ביטויים מ-Search Console, ראו את הבלוק המתאים ב-blockInserts.
  '/רווח-תפעולי/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: 'שני סקשנים חדשים (רווח גולמי, EBITDA) ופסקה על יעילות תפעולית',
  },
  '/ייעוץ-עסקי-למאמני-כושר/': {
    lastmod: '2026-12-21T12:00:00+02:00',
    why: 'שני סקשנים חדשים: ניהול מוניטין, וחדרי כושר וסטודיו (5.12); משפט עם קישור לעמוד ניהול מוניטין בסוף סקשן המוניטין (21.12)',
  },
  '/ייעוץ-עסקי-למכללות/': {
    lastmod: '2026-12-28T12:00:00+02:00',
    why: 'סקשן חדש על שיווק וגיוס סטודנטים (5.12); כותרת ראשית חדשה והרחבת הסקשן (28.12)',
  },
  '/בניית-אסטרטגיה-עסקית/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: 'סקשן חדש על סוגי אסטרטגיות לפי פורטר',
  },
  '/שיווק-ממומן-בפייסבוק/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: 'שתי טקטיקות חדשות: הטקסט במודעה, והמיקומים במטא',
  },
  '/ייעוץ-עסקי-למטפלים/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: 'פסקה על קליניקה פרטית',
  },
  '/ייעוץ-לעסקים-קטנים/': {
    lastmod: '2026-12-05T05:30:00+02:00',
    why: 'פסקה על ייעוץ אסטרטגי מול ייעוץ נקודתי',
  },
  '/שיווק-ממומן/': {
    lastmod: '2026-12-13T12:00:00+02:00',
    why: 'ארבעה סקשנים חדשים, אינפוגרפיקה, שלוש שאלות, תמונה חדשה ותיאור חדש (התאריך שנלכד היה 2026-04-17)',
  },
}

// 7.12.2026: כל עמוד שקיבל בלוק שאלות ותשובות חדש (faqBlocks) השתנה באמת, ולכן
// מקבל את תאריך השינוי. עמוד שכבר היה כאן שומר את הסיבה הקודמת ברשומה.
for (const f of faqBlocks) {
  const prev = lastmodFixes[f.page]
  lastmodFixes[f.page] = {
    lastmod: '2026-12-07T12:00:00+02:00',
    why: (prev ? prev.why + '. ' : '') + `7.12: בלוק שאלות ותשובות חדש, ${f.items.length} שאלות`,
  }
}

// 16.12.2026: שני העמודים שקיבלו את התוכן של העמודים שאוחדו לתוכם.
for (const [page, why] of [
  ['/שיווק-ממומן-בפייסבוק/', '16.12: איחוד עם /פרסום-בפייסבוק/ - סקשן עסקים מקומיים ושלוש שאלות'],
  ['/בניית-אסטרטגיה-עסקית/', '16.12: איחוד עם /אודות-2/ - סקשן ייעוץ אסטרטגי'],
]) {
  const prev = lastmodFixes[page]
  lastmodFixes[page] = {
    lastmod: '2026-12-16T12:00:00+02:00',
    why: (prev ? prev.why + '. ' : '') + why,
  }
}

// 22.12.2026: שני העמודים שקיבלו פסקה עם קישור לעמוד החדש על קונדיטוריה.
for (const [page, why] of [
  ['/ייעוץ-עסקי-למסעדות/', '22.12: פסקה על קינוחים, להכין או לקנות'],
  ['/ייעוץ-עסקי-לקייטרינג/', '22.12: פסקה על ספק הקינוחים'],
]) {
  const prev = lastmodFixes[page]
  lastmodFixes[page] = {
    lastmod: '2026-12-22T12:00:00+02:00',
    why: (prev ? prev.why + '. ' : '') + why,
  }
}

// 25.12.2026: עמוד הייבואנים קיבל פסקה עם קישור לעמוד החדש על מעדנייה.
for (const [page, why] of [['/ייעוץ-עסקי-לייבואנים/', '25.12: פסקה על גודל היחידה ביבוא מזון']]) {
  const prev = lastmodFixes[page]
  lastmodFixes[page] = {
    lastmod: '2026-12-25T12:00:00+02:00',
    why: (prev ? prev.why + '. ' : '') + why,
  }
}

// 27.12.2026: כרטיס של מכתוב נוסף לקרוסלת הפרויקטים.
lastmodFixes['/פרוייקטים/'] = {
  lastmod: '2026-12-27T12:00:00+02:00',
  why: (lastmodFixes['/פרוייקטים/'] ? lastmodFixes['/פרוייקטים/'].why + '. ' : '') + '27.12: מכתוב בקרוסלה',
}

// 31.12.2026: עמודים שהטקסט שלהם תוקן. קישור פנימי לבדו לא מקדם תאריך.
for (const [page, why] of [
  ['/ייעוץ-עסקי-למסעדות/', '31.12: הוסרו אחוז בלי מקור והבטחת תוצאה'],
  ['/ייעוץ-עסקי-לאדריכלים/', '31.12: הוסרה פסקה כפולה'],
  ['/', '31.12: סקשן ייעוץ עסקי וליווי עסקי לפי תחום'],
]) {
  const prev = lastmodFixes[page]
  lastmodFixes[page] = {
    lastmod: '2026-12-31T12:00:00+02:00',
    why: (prev ? prev.why + '. ' : '') + why,
  }
}

/* ------------------------------------------------------------ retired */

/**
 * עמודים שירדו מהאתר ומפנים בהפניית 301 לעמוד שקיבל את התוכן שלהם.
 *
 * נוסף ב-16.12.2026, בבקשת תומר לאחד כפילויות. הלכידה עצמה לא נוגעת: העמוד
 * נשאר ב-pages.json, ו-applyCorrections מוציא אותו לפני כל כלל אחר, ולכן הוא
 * לא נבנה, לא נכנס לסייטמאפ ולא ל-url-map. ההפניה עצמה ב-vercel.json, בשלוש
 * הכתיבות של הכתובת (עברית, %d7 ו-%D7), כי גוגל מחזיק את הקטנה.
 *
 * לפני שמוסיפים עמוד לכאן: לוודא שאין אליו קישור מעמוד אחר (6-linkcheck
 * ייכשל אם יש), ושהתוכן שלו שלא היה ביעד עבר אליו.
 */
export const retiredPages = {
  '/פרסום-בפייסבוק/': {
    to: '/שיווק-ממומן-בפייסבוק/',
    why: 'שני עמודים על פרסום בפייסבוק. לזה 0 חשיפות בחודש האחרון, ליעד 244. סקשן העסקים המקומיים ושלוש שאלות עברו ליעד',
  },
  '/אודות-2/': {
    to: '/בניית-אסטרטגיה-עסקית/',
    why: '"ייעוץ אסטרטגי" בכתובת אודות-2, מתחרה עם בניית אסטרטגיה עסקית ובלי קליקים. מה זה ייעוץ אסטרטגי ולמי הוא מועיל עבר ליעד',
  },
}

/* ------------------------------------------------------------- applier */

const walk = (node, fn) => {
  if (typeof node === 'string') return fn(node)
  if (Array.isArray(node)) return node.map((n) => walk(n, fn))
  if (node && typeof node === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(node)) out[k] = walk(v, fn)
    return out
  }
  return node
}

/**
 * Apply every correction to the captured pages. Returns the corrected pages
 * plus a report, and throws if a rule matched a different number of places
 * than it was written for.
 */
export function applyCorrections(captured) {
  // Retired pages leave before any rule runs, so no rule can quietly keep
  // counting matches on a page that no longer ships.
  const retiredSeen = []
  const pages = captured.filter((p) => {
    const key = decodeURIComponent(p.seo.path)
    if (!retiredPages[key]) return true
    retiredSeen.push(key)
    return false
  })
  const missingRetired = Object.keys(retiredPages).filter((k) => !retiredSeen.includes(k))
  if (missingRetired.length) {
    throw new Error('retiredPages name pages that are not in the capture:\n  ' + missingRetired.join('\n  '))
  }
  const counts = Object.fromEntries(textRules.map((r) => [r.id, 0]))

  const fixString = (s) => {
    let out = s
    for (const r of textRules) {
      r.find.lastIndex = 0
      const hits = (out.match(r.find) || []).length
      if (hits) {
        counts[r.id] += hits
        out = out.replace(r.find, r.replace)
      }
    }
    return out
  }

  // One traversal over everything that is prose. og, twitter and the JSON-LD
  // hold their own copies of the title and description, which is why a single
  // typo shows up a dozen times — each copy has to be corrected, not just the
  // one the page displays.
  let corrected = pages.map((p) => {
    const { seo, ...rest } = p
    // Addresses, not prose. Rewriting one would move the page.
    const { url, path: pth, canonical, ...seoProse } = seo
    // `key` is an identifier, not prose - keep it out of reach too.
    const { key, ...prose } = rest
    return {
      ...walk(prose, fixString),
      key,
      seo: { ...walk(seoProse, fixString), url, path: pth, canonical },
    }
  })

  const seoApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const fix = seoFixes[key]
    if (!fix) return p
    const seo = { ...p.seo }
    const og = { ...seo.og }
    const tw = { ...seo.twitter }
    const oldTitle = seo.title
    const oldDesc = seo.description
    if (fix.title) {
      seo.title = fix.title
      if (og.title) og.title = fix.title
      if (tw.title) tw.title = fix.title
    }
    if (fix.description) {
      seo.description = fix.description
      if (og.description) og.description = fix.description
      if (tw.description) tw.description = fix.description
    }
    // The JSON-LD graph keeps its own name/headline/description. Swap only the
    // copies that still hold the old value, so an unrelated node — the person,
    // the site, an image caption — is never touched.
    const relabel = (node) => {
      if (Array.isArray(node)) return node.map(relabel)
      if (node && typeof node === 'object') {
        const out = {}
        for (const [k, v] of Object.entries(node)) {
          if (typeof v === 'string' && fix.title && v === oldTitle && (k === 'name' || k === 'headline')) out[k] = fix.title
          else if (typeof v === 'string' && fix.description && v === oldDesc && k === 'description') out[k] = fix.description
          else out[k] = relabel(v)
        }
        return out
      }
      return node
    }
    seo.jsonld = relabel(seo.jsonld)
    seoApplied.push(key)
    return { ...p, seo: { ...seo, og, twitter: tw } }
  })

  const joinApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const joins = listJoins.filter((j) => j.page === key)
    if (!joins.length) return p
    const blocks = p.blocks.map((b) => {
      if (b.type !== 'list' || !Array.isArray(b.items)) return b
      const items = []
      for (let i = 0; i < b.items.length; i++) {
        const cur = String(b.items[i])
        const j = joins.find((x) => cur.trimStart().startsWith(x.startsWith))
        const next = b.items[i + 1]
        // Only join when the first really is unfinished: more "(" than ")".
        const unclosed = (cur.match(/\(/g) || []).length > (cur.match(/\)/g) || []).length
        if (j && next !== undefined && unclosed) {
          items.push(cur.trimEnd() + ' ' + String(next).trimStart())
          joinApplied.push(key)
          i++
        } else items.push(b.items[i])
      }
      return { ...b, items }
    })
    return { ...p, blocks }
  })

  const blockApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const drops = blockDrops.filter((d) => d.page === key)
    if (!drops.length) return p
    const text = (b) =>
      b.type === 'heading' ? b.text
      : b.type === 'richtext' ? String(b.html || '').replace(/<[^>]*>/g, '').trim()
      : b.type === 'list' ? (b.items || []).join(' ')
      : ''
    const blocks = p.blocks.filter((b) => {
      const t = text(b)
      if (!t) return true
      const hit = drops.some((d) => d.match.test(t))
      if (hit) blockApplied.push(key)
      return !hit
    })
    return { ...p, blocks }
  })

  // New blocks between existing ones. The captured blocks are left exactly as
  // they were; an anchor that is missing or ambiguous stops the build.
  const insertApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const inserts = blockInserts.filter((ins) => ins.page === key)
    if (!inserts.length) return p
    const textOf = (b) =>
      b.type === 'heading' ? b.text || ''
      : b.type === 'richtext' ? String(b.html || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()
      : ''
    let blocks = [...p.blocks]
    for (const ins of inserts) {
      const at = blocks.flatMap((b, i) => (ins.after.test(textOf(b)) ? [i] : []))
      if (at.length !== 1) {
        throw new Error(`Block insert "${ins.id}" on ${key} needs exactly one anchor block, found ${at.length}`)
      }
      // `before: true` puts the new blocks ahead of the anchor instead of after
      // it - the way to land copy at the end of a body whose last block is a
      // list, since only headings and paragraphs can be matched on.
      const cut = ins.before ? at[0] : at[0] + 1
      blocks = [...blocks.slice(0, cut), ...ins.blocks, ...blocks.slice(cut)]
      insertApplied.push(ins.id)
    }
    return { ...p, blocks }
  })

  // Alt text for images that reached us with none. A block that already has
  // alt keeps it; the media library is consulted later, by altFor, and every
  // entry in imageAlts was checked to have nothing in either place.
  const altApplied = []
  corrected = corrected.map((p) => {
    const blocks = p.blocks.map((b) => {
      if (b.type !== 'image' || !b.src) return b
      if (b.alt && String(b.alt).trim()) return b
      const fix = imageAlts[decodeURIComponent(b.src)]
      if (!fix) return b
      altApplied.push(decodeURIComponent(b.src))
      return { ...b, alt: fix }
    })
    return { ...p, blocks }
  })

  // One captured image replaced by another on a named page. Runs after the
  // alt pass, so an alt written for the old image is still counted as used.
  for (const sw of imageSwaps) {
    let hits = 0
    corrected = corrected.map((p) => {
      if (decodeURIComponent(p.seo.path) !== sw.page) return p
      const blocks = p.blocks.map((b) => {
        if (b.type !== 'image' || decodeURIComponent(b.src || '') !== sw.from) return b
        hits++
        return { type: 'image', src: sw.to.src, alt: sw.to.alt, variant: sw.to.variant, caption: null }
      })
      return { ...p, blocks }
    })
    if (hits !== sw.expect) {
      throw new Error(`Image swap "${sw.id}" on ${sw.page}: expected ${sw.expect}, matched ${hits}`)
    }
  }

  const faqApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const drops = faqDrops.filter((d) => d.page === key)
    if (!drops.length) return p
    const blocks = p.blocks.map((b) => {
      if (b.type !== 'faq') return b
      const items = (b.items || []).filter(
        (i) => !drops.some((d) => String(i.q || '').includes(d.match))
      )
      if (items.length !== (b.items || []).length) faqApplied.push(key)
      return { ...b, items }
    })
    return { ...p, blocks }
  })

  // Questions appended to a captured page's existing faq block, so the page
  // keeps one list and one FAQPage schema rather than two of each.
  const faqAddApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const adds = faqAdds.filter((a) => a.page === key)
    if (!adds.length) return p
    let landed = false
    const blocks = p.blocks.map((b) => {
      if (b.type !== 'faq' || landed) return b
      landed = true
      const extra = adds.flatMap((a) => a.items)
      const have = new Set((b.items || []).map((i) => String(i.q || '').trim()))
      // Never add a question the page already asks, however it got there.
      const fresh = extra.filter((i) => !have.has(String(i.q || '').trim()))
      if (fresh.length !== extra.length) {
        throw new Error(
          `FAQ add on ${key}: ${extra.length - fresh.length} of ${extra.length} questions are already on the page. ` +
            'Remove them from faqAdds rather than publishing the question twice.'
        )
      }
      for (const a of adds) faqAddApplied.push(a.id)
      return { ...b, items: [...(b.items || []), ...fresh] }
    })
    if (!landed) {
      throw new Error(`FAQ add targets ${key}, which has no faq block to append to.`)
    }
    return { ...p, blocks }
  })

  // A whole new FAQ block for a captured page that had none, landed at the end
  // of the body: before the template block on pages, before the share heading
  // on posts.
  const faqBlockApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const entries = faqBlocks.filter((f) => f.page === key)
    if (!entries.length) return p
    if (entries.length > 1) throw new Error(`faqBlocks: ${key} has ${entries.length} entries; use one.`)
    const [entry] = entries
    if (p.blocks.some((b) => b.type === 'faq')) {
      throw new Error(`faqBlocks "${entry.id}": ${key} already has a faq block. Use faqAdds instead.`)
    }
    if (entry.items.length < 8 || entry.items.length > 13) {
      throw new Error(`faqBlocks "${entry.id}": ${entry.items.length} questions; the request was 8-13.`)
    }
    // The home page has neither anchor: homePage() in 4-build.mjs picks its
    // blocks by index, so the FAQ is appended after them (shifting nothing) and
    // that template places it before the closing contact section. 18.12.2026.
    const isEnd = (b) => b.type === 'template' || (b.type === 'heading' && /^שתפ/.test(b.text || ''))
    const ends = key === '/' ? [p.blocks.length] : p.blocks.flatMap((b, i) => (isEnd(b) ? [i] : []))
    if (!ends.length) throw new Error(`faqBlocks "${entry.id}": no end-of-body anchor on ${key}.`)
    const cut = ends[0]
    const blocks = [
      ...p.blocks.slice(0, cut),
      { type: 'heading', level: 2, text: entry.heading || 'שאלות ותשובות' },
      { type: 'faq', items: entry.items },
      ...p.blocks.slice(cut),
    ]
    faqBlockApplied.push(entry.id)
    return { ...p, blocks }
  })
  {
    // No question asked twice across the site: the reason the guide caps FAQs.
    const norm = (q) => String(q || '').replace(/[?"'״׳\s.,]/g, '')
    const seen = new Map()
    for (const p of corrected) {
      for (const b of p.blocks) {
        if (b.type !== 'faq') continue
        for (const i of b.items || []) {
          const n = norm(i.q)
          if (!seen.has(n)) seen.set(n, [])
          seen.get(n).push(p.seo.path)
        }
      }
    }
    const ours = new Set(faqBlocks.flatMap((f) => f.items.map((i) => norm(i.q))))
    const dup = [...seen].filter(([n, at]) => ours.has(n) && at.length > 1)
    if (dup.length) {
      throw new Error('faqBlocks: questions that appear on more than one page:\n  ' + dup.map(([n, at]) => `${n} (${at.map(decodeURIComponent).join(', ')})`).join('\n  '))
    }
  }

  // The real date a migrated page's content last changed, replacing the
  // WordPress capture stamp it would otherwise carry into the sitemap.
  const lastmodApplied = []
  corrected = corrected.map((p) => {
    const key = decodeURIComponent(p.seo.path)
    const fix = lastmodFixes[key]
    if (!fix) return p
    lastmodApplied.push(key)
    // The same date goes into the captured JSON-LD and article:modified_time.
    // Until 5.12.2026 only the sitemap and the visible post date moved, so
    // /רווח-תפעולי/ would have said December 2026 on the page and June 2025 in
    // its schema - two answers to one question. datePublished is left alone.
    const graph = p.seo.jsonld?.[0]?.['@graph']
    const seo = { ...p.seo }
    if (seo.articleModified) seo.articleModified = fix.lastmod
    if (Array.isArray(graph)) {
      const next = graph.map((n) => (n && n.dateModified ? { ...n, dateModified: fix.lastmod } : n))
      seo.jsonld = [{ ...p.seo.jsonld[0], '@graph': next }, ...p.seo.jsonld.slice(1)]
    }
    return { ...p, lastmod: fix.lastmod, seo }
  })

  /**
   * Who wrote the page, in the structured data.
   *
   * WordPress wrote a Person node into the graph of every post, with `@id` and
   * `url` pointing at /author/elad/ — its author archive. That archive was
   * never part of the migration, so the one machine-readable statement of
   * authorship on the site led to a 404. Two smaller faults travelled with it:
   * the name read "elad shurati" in lowercase English while every other node in
   * the same graph says אלעד שורתי, and the Gravatar URL arrived with its
   * ampersands HTML-escaped (&amp;), which is not a URL that loads.
   *
   * All three are repointed at /אודות/ — the page the visible byline links to —
   * so a reader and a crawler are told the same thing about the same person.
   */
  const AUTHOR_ARCHIVE = 'https://elad-digital.co.il/author/elad/'
  const AUTHOR_PAGE = `https://elad-digital.co.il/${encodeURI('אודות')}/`
  const AUTHOR_IMAGE = `https://elad-digital.co.il/assets/images/2025/01/${encodeURI('אלעד')}.jpg`
  const AUTHOR_NAME = 'אלעד שורתי'
  // 60 pages, each with the Person node and the post's reference to it.
  // 58 since 16.12.2026: /פרסום-בפייסבוק/ and /אודות-2/ were retired.
  const AUTHOR_NODES_EXPECTED = 116

  let authorFixed = 0
  corrected = corrected.map((p) => {
    const fixNode = (node) => {
      if (Array.isArray(node)) return node.map(fixNode)
      if (!node || typeof node !== 'object') return node
      if (node['@id'] === AUTHOR_ARCHIVE || node.url === AUTHOR_ARCHIVE) {
        authorFixed++
        const out = { ...node, '@id': AUTHOR_PAGE, name: AUTHOR_NAME }
        if (node.url) out.url = AUTHOR_PAGE
        // Only the Person node carries a picture; the reference inside the
        // post does not, and nothing is invented for it.
        if (node.image) {
          out.image = {
            '@type': 'ImageObject',
            '@id': AUTHOR_IMAGE,
            url: AUTHOR_IMAGE,
            contentUrl: AUTHOR_IMAGE,
            caption: AUTHOR_NAME,
            inLanguage: 'he-IL',
          }
        }
        return out
      }
      const out = {}
      for (const [k, v] of Object.entries(node)) out[k] = fixNode(v)
      return out
    }
    const seen = authorFixed
    const jsonld = fixNode(p.seo.jsonld)
    return seen === authorFixed ? p : { ...p, seo: { ...p.seo, jsonld } }
  })

  if (authorFixed !== AUTHOR_NODES_EXPECTED) {
    throw new Error(
      `Author nodes: expected ${AUTHOR_NODES_EXPECTED} references to the old author archive, found ${authorFixed}.
` +
        'The capture changed. Re-read the graph and update scripts/lib/corrections.mjs.'
    )
  }

  /**
   * The site's social profiles, in the structured data (sameAs).
   *
   * The site-wide #person node — the entity every page's WebSite, WebPage and
   * Article point at as publisher — had no sameAs, so nothing machine-readable
   * tied the site to the profiles its own footer links to. These are exactly
   * the two that WordPress linked in its header and footer social icons, and
   * the two in `site` that the footer here still renders.
   *
   * LinkedIn was left out at first: WordPress showed a LinkedIn icon on the
   * service pages, but the anchor had no href, so there was no address in the
   * capture and none was guessed. Tomer supplied the profile on 4.12.2026 and
   * it was added here and to the footer together. WhatsApp is a contact
   * channel, not a profile. Add any other network only once its address is
   * supplied.
   *
   * Only the node that defines #person (it carries a name) is touched, not the
   * references to it. Authored pages copy this node from the corrected home
   * page, so they inherit it without a second rule.
   */
  const SAME_AS = [site.facebook, site.instagram, site.linkedin]
  const PERSON_ID = 'https://elad-digital.co.il/#person'
  // One defining node on each of the 63 captured pages.
  const SAME_AS_EXPECTED = 61 // 63 until 16.12.2026, when /פרסום-בפייסבוק/ and /אודות-2/ were retired

  let sameAsAdded = 0
  corrected = corrected.map((p) => {
    const graph = p.seo.jsonld?.[0]?.['@graph']
    if (!Array.isArray(graph)) return p
    let hit = false
    const next = graph.map((n) => {
      if (n?.['@id'] !== PERSON_ID || !n.name) return n
      if (n.sameAs) throw new Error(`${p.seo.path}: #person already carries sameAs - re-read the capture before adding it.`)
      hit = true
      sameAsAdded++
      return { ...n, sameAs: SAME_AS }
    })
    if (!hit) return p
    const jsonld = [{ ...p.seo.jsonld[0], '@graph': next }, ...p.seo.jsonld.slice(1)]
    return { ...p, seo: { ...p.seo, jsonld } }
  })

  if (sameAsAdded !== SAME_AS_EXPECTED) {
    throw new Error(
      `sameAs: expected ${SAME_AS_EXPECTED} #person nodes, found ${sameAsAdded}.\n` +
        'The capture changed. Re-read the graph and update scripts/lib/corrections.mjs.'
    )
  }

  const drift = textRules
    .filter((r) => counts[r.id] !== r.expect)
    .map((r) => `  ${r.id}: expected ${r.expect}, matched ${counts[r.id]}`)
  if (drift.length) {
    throw new Error(
      'Correction rules no longer match the source as written:\n' +
        drift.join('\n') +
        '\nThe capture changed. Re-read the text and update scripts/lib/corrections.mjs.'
    )
  }

  const missingSeo = Object.keys(seoFixes).filter((k) => !seoApplied.includes(k))
  if (missingSeo.length) {
    throw new Error('SEO corrections target pages that no longer exist:\n  ' + missingSeo.join('\n  '))
  }
  const missingJoin = listJoins.filter((j) => !joinApplied.includes(j.page))
  if (missingJoin.length) {
    throw new Error('List-join corrections matched nothing: ' + missingJoin.map((j) => j.page).join(', '))
  }
  const missingBlock = blockDrops.filter((d) => !blockApplied.includes(d.page))
  if (missingBlock.length) {
    throw new Error('Block corrections matched nothing: ' + missingBlock.map((d) => d.page).join(', '))
  }
  const missingInsert = blockInserts.filter((ins) => !insertApplied.includes(ins.id))
  if (missingInsert.length) {
    throw new Error('Block inserts matched no page: ' + missingInsert.map((i) => `${i.id} (${i.page})`).join(', '))
  }
  const missingAlt = Object.keys(imageAlts).filter((k) => !altApplied.includes(k))
  if (missingAlt.length) {
    throw new Error('Alt-text corrections matched no image: ' + missingAlt.join(', '))
  }
  const missingFaq = faqDrops.filter((d) => !faqApplied.includes(d.page))
  if (missingFaq.length) {
    throw new Error('FAQ corrections matched nothing:\n  ' + missingFaq.map((d) => d.page + ' / ' + d.match).join('\n  '))
  }
  const missingFaqAdd = faqAdds.filter((a) => !faqAddApplied.includes(a.id))
  if (missingFaqAdd.length) {
    throw new Error('FAQ additions reached no page: ' + missingFaqAdd.map((a) => `${a.id} (${a.page})`).join(', '))
  }
  const missingFaqBlock = faqBlocks.filter((f) => !faqBlockApplied.includes(f.id))
  if (missingFaqBlock.length) {
    throw new Error('FAQ blocks reached no page: ' + missingFaqBlock.map((f) => `${f.id} (${f.page})`).join(', '))
  }
  const missingLastmod = Object.keys(lastmodFixes).filter((k) => !lastmodApplied.includes(k))
  if (missingLastmod.length) {
    throw new Error('lastmod corrections target pages that no longer exist:\n  ' + missingLastmod.join('\n  '))
  }

  return {
    pages: corrected,
    report: { text: counts, seo: seoApplied.length, faq: faqApplied.length, faqAdds: faqAddApplied.length, faqBlocks: faqBlockApplied.length, lastmod: lastmodApplied.length, joins: joinApplied.length, blocks: blockApplied.length, alts: new Set(altApplied).size, inserts: insertApplied.length, author: authorFixed, sameAs: sameAsAdded },
  }
}
