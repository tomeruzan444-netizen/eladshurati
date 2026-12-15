/**
 * ייעוץ עסקי בראשון לציון - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 15.12.2026 together
 * with /ייעוץ-עסקי-בגבעתיים/. The "כללים לעמודים חדשים" section governs, and
 * section 4א was checked against the finished copy.
 *
 * WHY A SECOND AND THIRD CITY PAGE EXIST AFTER ALL. The Tel Aviv page's header
 * says it must not be cloned, because no fact stood behind any other city. On
 * 15.12 Tomer was told so again before anything was written, and asked for a
 * fact per city. His answer: Elad meets clients in person across the centre of
 * the country and comes to them. That fact is the same for every city in the
 * centre, so it does not distinguish this page from Givatayim; Tomer was told
 * that too, in so many words (it is the doorway pattern), and chose to write
 * both pages. What keeps them from being one page with a swapped name is that
 * each makes a different argument, drawn from what is publicly true about the
 * city, not from anything about Elad's work there:
 *   Tel Aviv    the rent runs every open hour; which hours carry it.
 *   Rishon      a large, spread-out city; where customers actually come from.
 *   Givatayim   a small city beside Tel Aviv; which regulars stopped coming.
 * Do not add a fourth city on the same fact. If one is asked for, ask first.
 *
 * Facts used: from Tomer, 15.12.2026, that Elad meets clients in person across
 * the centre and comes to the business. About the city, only what is general
 * public knowledge, stated without a figure: it is one of the large cities in
 * the country; trade is spread between the old centre, neighbourhood centres,
 * malls, and industrial and commercial zones reached by car; the newer
 * neighbourhoods are in the west.
 *
 * Deliberately NOT claimed: any client in Rishon, named or not; any sector he
 * has served there; any number of meetings; a street, a mall or a zone by
 * name; population or any other statistic; parking conditions; anything about
 * municipal policy or arnona. The pattern "owners are sure where customers come
 * from" is written as the reason to check, never as something he has measured.
 *
 * Neighbours, and the line drawn:
 *   /ייעוץ-עסקי-בתל-אביב/       hours and rent. Linked, as the contrast.
 *   /לידים-לעסק/                 lead channels in general. The check here is
 *                                one question asked in the shop; not linked
 *                                out, it links in.
 *   /בניית-אסטרטגיה-שיווקית/    the strategy that follows. Linked.
 *   /למה-חשוב-אתר-אינטרנט-לעסק/ the site as the window for customers who drive.
 *                                Linked.
 *
 * Shape: a slope chart, two ranked columns joined by lines. Not on the site
 * before. The order is an example, and the caption says so.
 */
export default {
  path: '/ייעוץ-עסקי-בראשון-לציון/',
  published: '2026-12-15T12:00:00+02:00',
  modified: '2026-12-15T12:00:00+02:00',
  title: 'ייעוץ עסקי בראשון לציון | מאיפה באמת מגיעים הלקוחות',
  description:
    'אני מגיע לעסקים בכל המרכז, גם בראשון לציון. בעיר גדולה ומפוזרת, הייעוץ מתחיל בשאלה מאיפה הלקוחות שלכם מגיעים באמת, ואיך בודקים את זה בשבועיים.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'מאיפה הגיעו הלקוחות של החודש האחרון?',
    text: 'אני מגיע אליכם לעסק, עוברים יחד על מה שהלקוחות ענו, ומחליטים לאן הולך השקל הבא של הפרסום ולאן הוא כבר לא הולך.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי בראשון לציון: לבדוק מאיפה הלקוחות מגיעים לפני שמשקיעים בפרסום' },
    {
      type: 'richtext',
      html: '<p>ראשון לציון היא אחת הערים הגדולות בארץ, ועסק בה יכול לחיות על עוברים ושבים, על השכונה שסביבו, על קהל של קניון או על לקוחות שנוסעים אליו במיוחד. לכן ייעוץ עסקי בראשון לציון מתחיל אצלי בשאלה אחת: מאיפה הלקוחות שלכם מגיעים בפועל, ואיך הם שמעו עליכם. אני נפגש עם לקוחות פיזית בכל אזור המרכז ומגיע לעסק עצמו. שם, ליד הקופה, אפשר לשאול את מי שבאמת קונה.</p>',
    },
    {
      type: 'richtext',
      html: '<p>לבעלים כמעט תמיד יש תשובה מוכנה. היא נשמעת בטוחה, כי היא נשענת על שנים בעסק. אבל היא נבנתה מהלקוחות שזוכרים, לא מכולם.</p>',
    },

    { type: 'heading', level: 2, text: 'עיר אחת, כמה סוגים של תנועה' },
    {
      type: 'richtext',
      html: '<p>המסחר בעיר מתפזר בין המרכז הוותיק, מרכזים שכונתיים, קניונים ואזורי תעשייה ומסחר שמגיעים אליהם ברכב. השכונות החדשות במערב העיר רחוקות מהמרכז הוותיק מספיק כדי שתושב שלהן יקנה במקום אחר לגמרי.</p><p>כל מיקום כזה חי על סוג אחר של לקוח. ברחוב עובר מי שבמקרה עבר. במרכז שכונתי קונה מי שגר במרחק הליכה. בקניון נכנס מי שבא בשביל משהו אחר. באזור מסחר נמצא מי שנסע בכוונה, אחרי שבדק מראש.</p><p>הטעות שאני מחפש היא ייחוס. בעל עסק שמשוכנע שהלקוחות באים מהרחוב ישקיע בשלט ובחלון, גם אם רובם מצאו אותו בחיפוש בטלפון. ומי שמשוכנע שהכל בא מהאינסטגרם ימשיך לממן פוסטים, בלי לדעת שהלקוחות הכי טובים שלו הגיעו מהמלצה של שכן.</p>',
    },

    { type: 'heading', level: 2, text: 'לשאול כל לקוח חדש, במשך שבועיים' },
    {
      type: 'richtext',
      html: '<p>הבדיקה פשוטה, והיא לא דורשת מערכת. במשך שבועיים שואלים כל לקוח חדש שתי שאלות: איך שמעתם עלינו, ומאיזה אזור הגעתם. רושמים על דף ליד הקופה, או בשדה במערכת ההזמנות אם יש כזו.</p><p>לפני שמתחילים, אני מבקש מהבעלים לכתוב את הסדר שהם מצפים לו: איזה מקור מביא הכי הרבה לקוחות, ואיזה הכי מעט. הדף הזה נשאר סגור עד סוף השבועיים. אחרי שבועיים מניחים את שני הסדרים זה ליד זה.</p><p>יש גם נתונים שכבר קיימים. פרופיל העסק בגוגל מראה כמה אנשים ביקשו מסלול הגעה וכמה התקשרו ישירות ממנו. מועדון לקוחות או מערכת תורים מחזיקים לפעמים כתובת או עיר. אלה משלימים את הדף, ולא מחליפים אותו, כי הם לא יודעים מי המליץ.</p>',
    },
    {
      type: 'figure',
      caption:
        'דוגמה להמחשה, לא נתונים של עסק אמיתי. מימין הסדר שהבעלים כתבו מראש, משמאל הסדר שעלה מהתשובות של הלקוחות. הבדיקה נועדה לגלות אם שני הסדרים זהים, וכאן הקו הכתום מראה מקור שהבעלים שמו ראשון והלקוחות שמו אחרון.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 520" role="img" aria-labelledby="rlz-title rlz-desc">
  <title id="rlz-title">הסדר שבעל העסק מצפה לו מול הסדר שהלקוחות מדווחים: אותם ארבעה מקורות, בדירוג אחר</title>
  <desc id="rlz-desc">שתי עמודות של ארבעה מקורות לקוחות, מחוברות בקווים. בעמודה הימנית, מה שהבעלים חשבו: עוברים ברחוב, המלצה, חיפוש בגוגל, רשתות חברתיות. בעמודה השמאלית, מה שהלקוחות ענו: חיפוש בגוגל, המלצה, רשתות חברתיות, עוברים ברחוב. הקו של עוברים ברחוב, בכתום, יורד מהמקום הראשון לאחרון. השאר בסגול.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">שבועיים של שאלות</text>
  <text class="diagram__head" x="600" y="76" text-anchor="start">מה חשבתם מול מה שענו</text>
  <rect class="diagram__rule" x="534" y="88" width="66" height="5" rx="2.5"/>

  <text class="diagram__step" x="490" y="142" text-anchor="middle">מה הבעלים חשבו</text>
  <text class="diagram__step" x="150" y="142" text-anchor="middle">מה הלקוחות ענו</text>

  <line class="diagram__axis" x1="410" y1="270" x2="230" y2="270"/>
  <line class="diagram__axis" x1="410" y1="350" x2="230" y2="190"/>
  <line class="diagram__axis" x1="410" y1="430" x2="230" y2="350"/>
  <line class="diagram__line diagram__line--rising" x1="410" y1="190" x2="230" y2="430"/>

  <circle class="diagram__node diagram__node--end" cx="410" cy="190" r="9"/>
  <circle class="diagram__node" cx="410" cy="270" r="9"/>
  <circle class="diagram__node" cx="410" cy="350" r="9"/>
  <circle class="diagram__node" cx="410" cy="430" r="9"/>
  <circle class="diagram__node" cx="230" cy="190" r="9"/>
  <circle class="diagram__node" cx="230" cy="270" r="9"/>
  <circle class="diagram__node" cx="230" cy="350" r="9"/>
  <circle class="diagram__node diagram__node--end" cx="230" cy="430" r="9"/>

  <text class="diagram__note" x="600" y="196" text-anchor="start">1</text>
  <text class="diagram__note" x="600" y="276" text-anchor="start">2</text>
  <text class="diagram__note" x="600" y="356" text-anchor="start">3</text>
  <text class="diagram__note" x="600" y="436" text-anchor="start">4</text>

  <text class="diagram__note" x="575" y="196" text-anchor="start">עוברים ברחוב</text>
  <text class="diagram__note" x="575" y="276" text-anchor="start">המלצה</text>
  <text class="diagram__note" x="575" y="356" text-anchor="start">חיפוש בגוגל</text>
  <text class="diagram__note" x="575" y="436" text-anchor="start">רשתות חברתיות</text>

  <text class="diagram__note" x="210" y="196" text-anchor="start">חיפוש בגוגל</text>
  <text class="diagram__note" x="210" y="276" text-anchor="start">המלצה</text>
  <text class="diagram__note" x="210" y="356" text-anchor="start">רשתות חברתיות</text>
  <text class="diagram__note" x="210" y="436" text-anchor="start">עוברים ברחוב</text>

  <text class="diagram__note" x="320" y="490" text-anchor="middle">1 = המקור שמביא הכי הרבה לקוחות</text>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'מה עושים כשהסדרים לא מתאימים' },
    {
      type: 'richtext',
      html: '<p>כל פער מוביל להחלטה אחרת:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'החיפוש בגוגל מוביל, ואתם לא השקעתם בו כלום. הצעד הבא הוא פרופיל העסק: שעות מעודכנות, תמונות אמיתיות, ותשובה לכל ביקורת. זה זול יותר משלט חדש.',
        'הרבה לקוחות מגיעים משכונה רחוקה. יש סיבה שהם נוסעים, ושווה לשאול אותם מה היא. זה מה שכדאי לכתוב במודעה הבאה.',
        'ההמלצות גבוהות ממה שחשבתם. אז מבקשים אותן בגלוי, מלקוח שכבר מרוצה, ולא מחכים שיקרו לבד.',
        'העוברים ברחוב כמעט לא מופיעים. לפני שמשקיעים עוד בחלון הראווה, בודקים אם המקום נראה פתוח מהצד השני של הכביש.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>רק אחרי שיודעים מאיפה הלקוחות מגיעים יש טעם לבנות <a href="/בניית-אסטרטגיה-שיווקית/">אסטרטגיה שיווקית</a>. אחרת היא נבנית על הסדר שבראש של הבעלים.</p>',
    },

    { type: 'heading', level: 2, text: 'לקוח שנוסע אליכם מחליט לפני שהוא יוצא מהבית' },
    {
      type: 'richtext',
      html: '<p>מי שנוסע לאזור מסחר בקצה השני של העיר לא נכנס במקרה. הוא בדק לפני כן את שעות הפתיחה, הסתכל בתמונות וחיפש אם יש מה שהוא צריך. אם הוא לא מצא, הוא לא נסע, ואתם לא תדעו שהוא היה קיים.</p><p>לכן אצל עסק כזה, האתר והפרופיל בגוגל הם חלון הראווה האמיתי. כתבתי בנפרד <a href="/למה-חשוב-אתר-אינטרנט-לעסק/">למה אתר אינטרנט חשוב לעסק</a>, וכאן זה נכון במיוחד: החנות נמצאת במקום שאף אחד לא עובר בו ברגל.</p>',
    },

    { type: 'heading', level: 2, text: 'כשאתם מכירים את רוב הלקוחות בשם' },
    {
      type: 'richtext',
      html: '<p>אני לא אמכור לכם בדיקה שאתם לא צריכים. אם העסק שלכם חי על לקוחות קבועים מהבניין ומהרחוב, ואתם מכירים את רובם בשם, שבועיים של שאלות לא יגלו הרבה. היא שווה כשלקוחות חדשים מפסיקים להגיע, או כשאתם עומדים להוציא כסף על פרסום ולא בטוחים איפה.</p><p>בתל אביב, שבה אני גר, השאלה הראשונה שלי שונה: מה עולה לכם שעה אחת של פתיחה, ואילו שעות מחזירות אותה. פירטתי אותה ב<a href="/ייעוץ-עסקי-בתל-אביב/">עמוד על ייעוץ עסקי בתל אביב</a>. שתי השאלות מגיעות בסוף לאותו מקום, רק מכיוון אחר.</p>',
    },

    {
      type: 'richtext',
      html: '<p>אם אתם יודעים כמה הוצאתם על פרסום בחודש שעבר, אבל לא יודעים מאיפה הגיעו עשרת הלקוחות האחרונים, הכסף הבא כנראה ילך לאותו מקום שהלך אליו הקודם.</p>',
    },

    {
      type: 'faq',
      items: [
        {
          q: 'כמה לקוחות צריך לשאול כדי שהתשובה תהיה שווה משהו?',
          a: '<p>אין מספר קסם. המטרה היא לראות סדר, לא לחשב אחוזים. אם בשבועיים נכנסו מעט לקוחות חדשים, ממשיכים עוד שבועיים. אם הסדר לא זז בין השבוע הראשון לשני, כנראה שהוא אמיתי.</p>',
        },
        {
          q: 'לקוחות לא אוהבים שחוקרים אותם. איך שואלים בלי להביך?',
          a: '<p>שואלים שאלה אחת בזמן התשלום, כחלק מהשיחה ולא כטופס. "איך הגעתם אלינו?" נשמע כמו סקרנות, ורוב האנשים עונים בשמחה. בהזמנה באתר או בטלפון, שדה אחד לא חובה מספיק.</p>',
        },
        {
          q: 'הרבה לקוחות נוסעים אליי מצד אחר של העיר. לפתוח סניף שני קרוב אליהם?',
          a: '<p>לא לפני שמבינים למה הם נוסעים. לקוח שנוסע אליכם בכוונה אומר שהעסק שווה נסיעה, וזה נכס. סניף קרוב יותר יכול לחסוך לו את הנסיעה, אבל גם לחלק את אותם לקוחות בין שני מקומות שצריך לשלם עליהם.</p>',
        },
      ],
    },
  ],
}
