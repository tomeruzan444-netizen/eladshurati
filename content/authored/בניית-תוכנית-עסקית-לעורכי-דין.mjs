/**
 * בניית תוכנית עסקית לעורכי דין - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 30.11.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy.
 *
 * Demand: no Search Console data was supplied for this topic, unlike the
 * doctors' plan page. Worth reading the queries in four weeks.
 *
 * Spelling: "תוכנית", as on the doctors' plan page. The general page is
 * /בניית-תכנית-עסקית/ and keeps its own spelling; the anchor to it uses it.
 *
 * Cannibalisation, and the line drawn:
 *   /ייעוץ-עסקי-לעורכי-דין/   pricing, which areas are profitable, closing rate,
 *                              KPIs. Linked, for pricing and closing rate.
 *   /פרסום-ושיווק-לעורכי-דין/ what the Bar's advertising rules allow and which
 *                              area deserves a budget. Linked, for the search
 *                              channel. Its quadrant figure is not repeated.
 *   /בניית-תכנית-עסקית/        the general parts of any plan. Linked.
 * This page does not use "ייעוץ עסקי לעורכי דין" in title, H1, H2 or
 * description.
 *
 * The argument: in most legal fields a client needs you once. A divorce, a flat
 * purchase, a criminal case. So the core of a law office's plan is not a market
 * analysis but one count: how many NEW files must open each month to cover the
 * office, after what returning business clients bring, and where each of those
 * files comes from once the personal network is used up.
 *
 * Deliberately NOT the argument, because a neighbour owns it: the time between
 * the work and the money. /ייעוץ-עסקי-לפיזיותרפיסטים/ is built on it. Success
 * fees appear once, in an FAQ, only as a question of how to count them.
 *
 * Regulation deliberately NOT touched, Elad is not a lawyer and none of this
 * was checked against primary text:
 *   - nothing on caps or rules for contingency / success fees;
 *   - nothing on referral fees between lawyers or to non-lawyers. Lawyers in
 *     adjacent fields appear only as a source of referrals;
 *   - nothing on whether clients of a former employer may follow a lawyer who
 *     leaves. The FAQ only says not to count them as income;
 *   - nothing on trust accounts, professional insurance or advertising rules.
 *     Advertising is sent to the marketing page, which read the regulation.
 *
 * Shape: a stock-and-flow with an accumulating level, on reference.md's list of
 * unused shapes. The office is a tank of open files; three sources pour in;
 * closed one-time files drain out (the orange line the argument turns on); a
 * returning business client loops back in.
 *
 * E-E-A-T: the anchor rests on the lawyers' consulting page, which already
 * names law offices Elad has worked with. No client, case or result is claimed.
 *
 * Numbers: none. The level in the tank is illustrative and the caption says so.
 */
export default {
  path: '/בניית-תוכנית-עסקית-לעורכי-דין/',
  published: '2026-11-30T15:10:00+02:00',
  modified: '2026-11-30T15:10:00+02:00',
  title: 'בניית תוכנית עסקית לעורכי דין | כמה תיקים חדשים בחודש',
  description:
    'ברוב תחומי המשפט לקוח צריך אתכם פעם אחת. לכן תוכנית עסקית של משרד עורכי דין מתחילה ממספר התיקים החדשים שצריך בכל חודש, ומאיפה הם יגיעו.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'כמה תיקים חדשים המשרד שלכם צריך החודש?',
    text: 'בשיחה אחת נפריד בין התחומים החד-פעמיים לחוזרים, נחשב את היעד, ונכתוב ליד כל תיק חדש מאיפה הוא אמור להגיע.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'בניית תוכנית עסקית לעורכי דין: מאיפה יגיע התיק הבא' },
    {
      type: 'richtext',
      html: '<p>רוב הלקוחות של עורך דין צריכים אותו פעם אחת. מי שסיים הליך גירושין לא חוזר שנה אחרי, ומי שקנה דירה לא קונה עוד אחת בכל רבעון. לכן בניית תוכנית עסקית לעורכי דין מתחילה בשאלה שאין לה מקום בתבנית רגילה: כמה תיקים חדשים המשרד צריך לפתוח בכל חודש כדי לכסות את עצמו, ומאיפה הם יגיעו. השוק, המתחרים והמיתוג באים אחרי המספר הזה.</p>',
    },
    {
      type: 'richtext',
      html: '<p>אני לא פותח תוכנית כזאת בשאלה במה אתם טובים. את זה עורך דין יודע הרבה לפני שהוא תולה שלט. השאלה הראשונה שלי היא כמה פעמים אותו לקוח ישלם לכם.</p>',
    },

    { type: 'heading', level: 2, text: 'תחום שהלקוח עובר בו פעם אחת, ותחום שהוא חוזר אליו' },
    {
      type: 'richtext',
      html: '<p>כמעט כל משרד מחזיק שני סוגי תחומים, גם אם לא קרא להם כך. בסוג הראשון הלקוח מגיע עם אירוע אחד בחיים: משפחה, פלילי, עסקת נדל"ן פרטית, תביעת נזיקין. התיק נסגר והלקוח הולך. בסוג השני הלקוח הוא עסק, והוא חוזר: חוזה ספק, עובד שעזב, הסכם שצריך לחדש.</p><p>אין כאן סוג טוב ורע, ויש עורכי דין שבנו משרד מצוין רק על תחומים חד-פעמיים. ההבדל הוא במה שהתוכנית צריכה לבנות. לתחום חד-פעמי צריך מנוע שמביא פניות חדשות כל חודש מחדש. לתחום חוזר צריך שירות שגורם ללקוח להרים טלפון אליכם ולא למישהו אחר כשהבעיה הבאה מגיעה.</p><p>הדבר הראשון שאני עושה עם משרד הוא לחלק את ההכנסה של השנה האחרונה לשני הסוגים. במשרד חדש מחלקים את הצפי, וכבר מהחלוקה הזאת רואים איזה מנוע המשרד צריך לבנות.</p>',
    },

    { type: 'heading', level: 2, text: 'החשבון שבונה את היעד החודשי' },
    {
      type: 'richtext',
      html: '<p>החשבון עצמו פשוט, והוא עובד בכל גודל של משרד. מחברים את ההוצאות הקבועות של החודש להכנסה שאתם צריכים כדי לחיות. את הסכום מחלקים בשכר הטרחה הממוצע לתיק בתחום שלכם. יוצא מספר התיקים שהמשרד צריך לסגור בחודש.</p><p>מהמספר הזה מורידים את מה שהלקוחות החוזרים מביאים בחודש רגיל. מה שנשאר הוא השורה החשובה בתוכנית: כמה תיקים חדשים, מאנשים שעוד לא עבדו איתכם, צריכים להיכנס בכל חודש.</p><p>ואז עוד צעד: לא כל פנייה הופכת לתיק, ולכן מספר הפניות שצריך גדול ממספר התיקים. בכמה, זה תלוי באחוז הסגירה ובתמחור, ועל שניהם כתבתי בעמוד <a href="/ייעוץ-עסקי-לעורכי-דין/">ייעוץ עסקי לעורכי דין</a>.</p>',
    },
    {
      type: 'figure',
      caption:
        'המשרד כמאגר של תיקים פתוחים. בתחום שבו הלקוח צריך אתכם פעם אחת, כל תיק שנסגר יוצא מהמאגר, ולכן התוכנית נבנית סביב מה שממלא אותו. הגובה במאגר להמחשה ולא נתון.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 560" role="img" aria-labelledby="lawplan-title lawplan-desc">
  <title id="lawplan-title">משרד עורכי דין כמאגר של תיקים פתוחים: מה ממלא אותו ומה מרוקן אותו</title>
  <desc id="lawplan-desc">מימין שלושה מקורות של תיקים חדשים, וחץ מכל אחד מהם אל מאגר במרכז שכתוב עליו המשרד. המקור העליון הוא הרשת האישית, והוא מתרוקן. האמצעי הוא הפניות מלקוחות ומעמיתים. התחתון הוא חיפוש ופרסום, שנבנה לאט. בתוך המאגר יש מפלס של תיקים פתוחים. מתחתיו יוצא חץ כתום: תיק נסגר והלקוח לא חוזר. משמאל קו סגול חוזר מתחתית המאגר אל צדו: לקוח עסקי שחוזר עם התיק הבא.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">תוכנית עסקית למשרד</text>
  <text class="diagram__head" x="600" y="76" text-anchor="start">מה ממלא את המשרד, ומה מרוקן אותו</text>
  <rect class="diagram__rule" x="534" y="88" width="66" height="5" rx="2.5"/>

  <rect class="diagram__box" x="400" y="130" width="200" height="72" rx="12"/>
  <text class="diagram__head" x="500" y="162" text-anchor="middle">הרשת האישית</text>
  <text class="diagram__note" x="500" y="190" text-anchor="middle">מתרוקנת</text>

  <rect class="diagram__box" x="400" y="222" width="200" height="72" rx="12"/>
  <text class="diagram__head" x="500" y="254" text-anchor="middle">הפניות</text>
  <text class="diagram__note" x="500" y="282" text-anchor="middle">מלקוחות ועמיתים</text>

  <rect class="diagram__box" x="400" y="314" width="200" height="72" rx="12"/>
  <text class="diagram__head" x="500" y="346" text-anchor="middle">חיפוש ופרסום</text>
  <text class="diagram__note" x="500" y="374" text-anchor="middle">נבנה לאט</text>

  <line class="diagram__axis" x1="398" y1="166" x2="356" y2="166"/>
  <polygon class="diagram__tip" points="356,158 356,174 342,166"/>
  <line class="diagram__axis" x1="398" y1="258" x2="356" y2="258"/>
  <polygon class="diagram__tip" points="356,250 356,266 342,258"/>
  <line class="diagram__axis" x1="398" y1="350" x2="356" y2="350"/>
  <polygon class="diagram__tip" points="356,342 356,358 342,350"/>

  <text class="diagram__head" x="225" y="118" text-anchor="middle">המשרד</text>
  <rect class="diagram__box" x="110" y="130" width="230" height="256" rx="14"/>
  <rect class="diagram__bar" x="118" y="232" width="214" height="146" rx="8"/>
  <text class="diagram__barlabel" x="225" y="314" text-anchor="middle">תיקים פתוחים</text>

  <line class="diagram__line diagram__line--rising" x1="310" y1="386" x2="310" y2="448"/>
  <polygon class="diagram__tip--alert" points="300,448 320,448 310,464"/>
  <text class="diagram__note" x="310" y="494" text-anchor="middle">תיק נסגר, הלקוח לא חוזר</text>

  <path class="diagram__line" d="M150,386 V470 H60 V258 H96"/>
  <polygon class="diagram__tip" points="96,250 96,266 110,258"/>
  <text class="diagram__note" x="100" y="502" text-anchor="middle">לקוח עסקי</text>
  <text class="diagram__note" x="100" y="528" text-anchor="middle">חוזר</text>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'הרשת האישית נגמרת, ובתוכנית צריך להיות כתוב מתי' },
    {
      type: 'richtext',
      html: '<p>התיקים הראשונים של משרד חדש מגיעים כמעט תמיד מאנשים שמכירים אתכם. משפחה, חברים, עמיתים מהתקופה הקודמת שזוכרים במה עסקתם. זה מקור מצוין, והוא גם סופי, כי בתחום חד-פעמי כל אדם מהרשת שכבר קיבל שירות יצא מהמאגר.</p><p>מה שאני רואה שוב ושוב אצל עורכי דין בשנה הראשונה הוא חודש טוב מאוד, ואחריו ירידה שאיש לא תכנן. הרשת פשוט נגמרה, והמקור הבא עוד לא נבנה.</p><p>לכן ליד הרשת האישית כותבים בתוכנית תאריך משוער שבו היא כבר לא תספיק, ולצדו את המקורות שצריכים להחליף אותה. הפניות מלקוחות שסיימו תיק. עורכי דין בתחומים סמוכים, שרואים לקוחות שצריכים בדיוק אתכם. וחיפוש, שלוקח הכי הרבה זמן לבנות ולא נגמר. מה מותר לעורך דין לפרסם, ואיזה תחום בכלל שווה תקציב, פירטתי בעמוד על <a href="/פרסום-ושיווק-לעורכי-דין/">פרסום ושיווק לעורכי דין</a>. את המקורות האלה מתחילים לבנות כשהרשת עוד עובדת.</p>',
    },

    { type: 'heading', level: 2, text: 'השורות שחייבות להופיע בתוכנית של משרד' },
    {
      type: 'list',
      ordered: true,
      items: [
        'חלוקת התחומים לחד-פעמיים וחוזרים, וכמה מההכנסה מגיע מכל סוג.',
        'היעד החודשי: ההוצאות הקבועות ועוד ההכנסה שאתם צריכים כדי לחיות.',
        'מספר התיקים החדשים שהיעד דורש, אחרי מה שהלקוחות החוזרים מביאים.',
        'מקור לכל תיק חדש, ותאריך שבו הרשת האישית כבר לא תספיק.',
        'בדיקה פעם ברבעון: כמה תיקים נפתחו מול היעד, ומאיזה מקור כל אחד הגיע.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>תוכנית מלאה צריכה גם ניתוח שוק ותחזית כספית. איך בונים אותם בכל עסק כתבתי בעמוד על <a href="/בניית-תכנית-עסקית/">בניית תכנית עסקית</a>, ולא אחזור על זה כאן.</p>',
    },

    { type: 'heading', level: 2, text: 'התוכנית לא בוחרת לכם תחום' },
    {
      type: 'richtext',
      html: '<p>עורכי דין חוששים לפעמים שתוכנית עסקית תגיד להם לעזוב את מה שהם אוהבים. עורכת דין שבנתה את עצמה על דיני משפחה לא רוצה לשמוע שהכסף בריטיינר של חברות.</p><p>התוכנית שאני בונה עונה על שאלה אחרת: מה התחום שבחרתם דורש מהמשרד. תחום חד-פעמי דורש יותר פניות חדשות, ולכן יותר השקעה במקורות שלהן. לפעמים מוסיפים לצדו שירות אחד שלקוח חוזר אליו, ולפעמים לא, וגם זו החלטה שנכתבת.</p><p>ויש מקרה שבו תוכנית מפורטת יכולה לחכות: עורך דין שמשרד אחר מעביר לו עבודה באופן קבוע יכול להתחיל בלעדיה, בתנאי שהוא יודע שביום שהמקור הזה ייסגר, הוא יצטרך את כל השורות שלמעלה בבת אחת.</p>',
    },

    {
      type: 'richtext',
      html: '<p>עורך דין שיודע לומר בלי מחשבון כמה תיקים חדשים הוא צריך החודש כבר כתב את החלק הקשה של התוכנית. אם התשובה שלכם מתחילה ב"תלוי", מכאן מתחילים.</p>',
    },

    {
      type: 'faq',
      items: [
        {
          q: 'אני עדיין שכיר במשרד. מתי לכתוב את התוכנית?',
          a: '<p>לפני שאתם מודיעים על עזיבה, כי היא עונה על שאלה שכדאי לסגור מראש: כמה תיקים חדשים צריכים להיות באופק כדי שהחודשים הראשונים יחזיקו. דבר אחד לא כדאי לכתוב בה כהכנסה: לקוחות של המשרד שבו אתם עובדים היום. מה יקרה איתם לא תלוי רק בכם, ואת זה בודקים בנפרד.</p>',
        },
        {
          q: 'כדאי לקחת בהתחלה עבודה כקבלן משנה של משרדים אחרים?',
          a: '<p>זו דרך טובה למלא שעות ולהכניס כסף בחודשים שבהם המשרד עוד ריק. החיסרון שלה הוא שהיא לא בונה לכם לקוחות, כי הלקוח נשאר של המשרד שהעביר את העבודה. לכן בתוכנית כותבים כמה מהשבוע מוקדש לעבודה כזאת, ומתי החלק הזה אמור לקטון.</p>',
        },
        {
          q: 'איך מכניסים לתוכנית תיק בשכר טרחה שמותנה בתוצאה?',
          a: '<p>רושמים אותו בנפרד, כי הוא נפתח החודש, אבל הכסף ממנו מגיע בחודש שאיש לא יודע מראש. אם תספרו אותו בתוך היעד החודשי, התוכנית תיראה מלאה בחודש שבו בפועל לא נכנס שקל. את היעד בונים מתיקים שמשלמים תוך כדי העבודה, ואת התיקים המותנים רושמים בשורה משלהם, כתוספת.</p>',
        },
      ],
    },
  ],
}
