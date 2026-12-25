/**
 * ייעוץ עסקי לקונדיטוריה - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 22.12.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy. One kind of quotation mark throughout (the straight ").
 *
 * Cannibalisation (section 10): no page on the site is about a patisserie or a
 * bakery. The neighbours are /ייעוץ-עסקי-למסעדות/ (menu, service, social) and
 * /ייעוץ-עסקי-לקייטרינג/, which owns the true cost of a dish including waste,
 * the deposit and final headcount, and logging what is left after an event.
 * Those are linked to, not repeated. /ייעוץ-עסקי-לצלמים/ owns the unpriced
 * hours after the shoot, and /ייעוץ-עסקי-לחנויות-תכשיטים/ owns reminders by
 * consent; both ideas get one sentence here and a link.
 *
 * The argument: a patisserie runs two businesses from one kitchen. The display
 * case is baked on a guess, orders are known ahead, and both want the same
 * hands before the weekend. What sells out early leaves no trace, so the owner
 * sees only the leftovers.
 *
 * Experience anchor: how Elad works, splitting the till into two lines before
 * any talk of marketing. There is NO patisserie client story on record, so
 * none is told; content/drafts/ says what is missing.
 *
 * Deliberately not claimed: any margin, waste rate, price or sales figure; any
 * rule on business licensing, home baking, allergens, labelling or kashrut
 * (none was checked, so the FAQ sends the reader to the local authority before
 * signing); any claim about what freezes well.
 *
 * Shape: small multiples. One display case, three products, photographed at
 * three hours of the same day. Not on the list of shapes taken. It is an
 * illustration, not data, and the caption says so.
 *
 * Outbound links (3): /ייעוץ-עסקי-לצלמים/, /ייעוץ-עסקי-לקייטרינג/,
 * /ייעוץ-עסקי-לחנויות-תכשיטים/. Inbound: /ייעוץ-עסקי-לקייטרינג/ and
 * /ייעוץ-עסקי-למסעדות/ (blockInserts in scripts/lib/corrections.mjs).
 * 25.12.2026: a fourth outbound link, to /ייעוץ-עסקי-למעדנייה/.
 *
 * FAQ: eight questions, above the guide's 3-5, at Tomer's request (22.12.2026).
 *
 * Address: אתם.
 */
export default {
  path: '/ייעוץ-עסקי-לקונדיטוריה/',
  published: '2026-12-22T12:00:00+02:00',
  modified: '2026-12-25T12:00:00+02:00',
  title: 'ייעוץ עסקי לקונדיטוריה | ויטרינה, הזמנות ושעות קישוט',
  description:
    'מה נגמר בוויטרינה כבר בצהריים, כמה שעות קישוט נבלעות בעוגה מעוצבת, ומתי סוגרים את ספר ההזמנות לפני חג. שיטת עבודה לבעלי קונדיטוריות.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'איזה מהשניים מחזיק את הקונדיטוריה שלכם?',
    text: 'תביאו לשיחה קופה של חודש אחד ואת ספר ההזמנות. נפצל אותם יחד לוויטרינה ולהזמנות, ותראו מה כל צד מכניס וכמה ידיים הוא לוקח. בלי התחייבות.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי לקונדיטוריה: ויטרינה והזמנות הן שני עסקים' },
    {
      type: 'richtext',
      html: '<p>מאותו מטבח של קונדיטוריה יוצאים שני עסקים. הוויטרינה נאפית בבוקר לפי ניחוש, ומה שלא נמכר עד הערב יורד לפח. ההזמנות ידועות מראש, אבל הן אוכלות את השעות היקרות ביותר שלכם, שעות הקישוט. ייעוץ עסקי לקונדיטוריה מתחיל בהפרדה: כמה מכניס כל צד, כמה ידיים הוא צריך, ומי מהם מקבל את המטבח ביום חמישי.</p>',
    },
    {
      type: 'richtext',
      html: '<p>לפני שאני מדבר עם בעל עסק כזה על שיווק, אני מבקש לפצל את הקופה לשתי שורות. שורה לוויטרינה ושורה להזמנות. כל עוד הן רשומות יחד, חודש טוב של עוגות יום הולדת מסתיר ויטרינה שמפסידה, וגם להפך.</p>',
    },

    { type: 'heading', level: 2, text: 'מה שנגמר בצהריים לא משאיר עקבות' },
    {
      type: 'richtext',
      html: '<p>בסוף היום רואים בוויטרינה רק את מה שנשאר. שלוש פרוסות עוגת גבינה על המגש כואבות, כי אתם זורקים אותן בידיים. הקרואסון שנגמר לפני הצהריים לא כואב לאף אחד. הוא אפילו נראה כמו הצלחה, אף שכל מי שביקש אותו אחר כך יצא בלי.</p>',
    },
    {
      type: 'figure',
      caption:
        'המחשה של יום אחד ולא נתונים מדודים. בסגירה נשארת רק עוגת הגבינה, ולכן היא מושכת את כל תשומת הלב. המגש שהתרוקן כבר בצהריים הוא המקום שבו אבדו מכירות.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 560" role="img" aria-labelledby="ptc-day-title ptc-day-desc">
  <title id="ptc-day-title">אותה ויטרינה בשלוש שעות: מה שנגמר מוקדם כבר לא נראה בסגירה</title>
  <desc id="ptc-day-desc">טבלה של שלושה מוצרים בשלוש שעות, מימין לשמאל: פתיחה, צהריים וסגירה. בפתיחה יש ארבע יחידות מכל מוצר. הקרואסון נגמר כבר בצהריים, והתא שלו מסומן בכתום. מהאקלר נשארו בצהריים שתי יחידות ובסגירה אף אחת. מעוגת הגבינה נשארו בצהריים ארבע פרוסות ובסגירה שלוש.</desc>

  <text class="diagram__eyebrow" x="610" y="44" text-anchor="start">ויטרינה אחת, יום אחד</text>
  <text class="diagram__head" x="610" y="82" text-anchor="start">בסגירה רואים רק את מה שנשאר</text>
  <rect class="diagram__rule" x="544" y="94" width="66" height="5" rx="2.5"/>

  <text class="diagram__lever" x="398" y="146" text-anchor="middle">פתיחה</text>
  <text class="diagram__lever" x="250" y="146" text-anchor="middle">צהריים</text>
  <text class="diagram__lever" x="102" y="146" text-anchor="middle">סגירה</text>

  <text class="diagram__lever" x="618" y="214" text-anchor="start">קרואסון</text>
  <text class="diagram__lever" x="618" y="312" text-anchor="start">אקלר</text>
  <text class="diagram__lever" x="618" y="410" text-anchor="start">עוגת גבינה</text>

  <rect class="diagram__cell" x="330" y="164" width="136" height="84" rx="12"/>
  <rect class="diagram__cell diagram__cell--lost" x="182" y="164" width="136" height="84" rx="12"/>
  <rect class="diagram__cell diagram__cell--off" x="34" y="164" width="136" height="84" rx="12"/>
  <rect class="diagram__cell" x="330" y="262" width="136" height="84" rx="12"/>
  <rect class="diagram__cell" x="182" y="262" width="136" height="84" rx="12"/>
  <rect class="diagram__cell diagram__cell--off" x="34" y="262" width="136" height="84" rx="12"/>
  <rect class="diagram__cell" x="330" y="360" width="136" height="84" rx="12"/>
  <rect class="diagram__cell" x="182" y="360" width="136" height="84" rx="12"/>
  <rect class="diagram__cell" x="34" y="360" width="136" height="84" rx="12"/>

  <path class="diagram__chip" d="M340 214 Q353 184 366 214 Q353 202 340 214Z"/>
  <path class="diagram__chip" d="M370 214 Q383 184 396 214 Q383 202 370 214Z"/>
  <path class="diagram__chip" d="M400 214 Q413 184 426 214 Q413 202 400 214Z"/>
  <path class="diagram__chip" d="M430 214 Q443 184 456 214 Q443 202 430 214Z"/>
  <text class="diagram__head" x="250" y="215" text-anchor="middle">נגמר</text>

  <rect class="diagram__chip" x="341" y="297" width="24" height="14" rx="7"/>
  <rect class="diagram__chip" x="371" y="297" width="24" height="14" rx="7"/>
  <rect class="diagram__chip" x="401" y="297" width="24" height="14" rx="7"/>
  <rect class="diagram__chip" x="431" y="297" width="24" height="14" rx="7"/>
  <rect class="diagram__chip" x="223" y="297" width="24" height="14" rx="7"/>
  <rect class="diagram__chip" x="253" y="297" width="24" height="14" rx="7"/>

  <path class="diagram__chip" d="M341 412 H365 V390Z"/>
  <path class="diagram__chip" d="M371 412 H395 V390Z"/>
  <path class="diagram__chip" d="M401 412 H425 V390Z"/>
  <path class="diagram__chip" d="M431 412 H455 V390Z"/>
  <path class="diagram__chip" d="M193 412 H217 V390Z"/>
  <path class="diagram__chip" d="M223 412 H247 V390Z"/>
  <path class="diagram__chip" d="M253 412 H277 V390Z"/>
  <path class="diagram__chip" d="M283 412 H307 V390Z"/>
  <path class="diagram__chip" d="M60 412 H84 V390Z"/>
  <path class="diagram__chip" d="M90 412 H114 V390Z"/>
  <path class="diagram__chip" d="M120 412 H144 V390Z"/>

  <line class="diagram__axis" x1="330" y1="466" x2="466" y2="466"/>
  <line class="diagram__axis" x1="182" y1="466" x2="318" y2="466"/>
  <line class="diagram__axis" x1="34" y1="466" x2="170" y2="466"/>
  <text class="diagram__lever" x="398" y="502" text-anchor="middle">מגשים</text>
  <text class="diagram__lever" x="398" y="534" text-anchor="middle">מלאים</text>
  <text class="diagram__lever" x="250" y="502" text-anchor="middle">כאן אבדו</text>
  <text class="diagram__lever" x="250" y="534" text-anchor="middle">מכירות</text>
  <text class="diagram__lever" x="102" y="502" text-anchor="middle">רק את זה</text>
  <text class="diagram__lever" x="102" y="534" text-anchor="middle">רואים</text>
</svg>`,
    },
    {
      type: 'richtext',
      html: '<p>התיקון הוא דף אחד ליד הקופה, במשך שבועיים. לכל מוצר רושמים:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'כמה יחידות יצאו לוויטרינה בבוקר.',
        'באיזו שעה נמכרה האחרונה.',
        'כמה ביקשו אותו אחרי שנגמר, קו לכל לקוח.',
        'כמה נשאר בסגירה.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>את השורה השלישית הכי קל לשכוח. אחרי שבועיים מחליטים מוצר אחר מוצר, ולכל יום בשבוע לחוד, כי יום שני ויום שישי הם שתי ויטרינות שונות. מה שנגמר מוקדם מקבל אפייה שנייה קטנה, אם המטבח מאפשר. ממה שנשאר שוב ושוב אופים פחות, או מורידים מהוויטרינה. את הדף הזה אפשר למלא בלי יועץ, ותתחילו ממנו גם אם לא תתקשרו אליי לעולם.</p>',
    },

    { type: 'heading', level: 2, text: 'שעות הקישוט חסרות במחיר העוגה' },
    {
      type: 'richtext',
      html: '<p>את החמאה והשוקולד קל לספור, יש עליהם חשבונית. על שעתיים של פרחי סוכר אין. גם לא על ההתכתבות עם הלקוחה: סקיצה, שינוי צבע, עוד תמונה מהאינסטגרם ושאלה אם אפשר להוסיף חד קרן.</p><p>קחו את שלוש העוגות האחרונות שיצאו מהמטבח, אחת פשוטה, אחת בינונית ואחת מושקעת. רשמו לכל אחת כמה זמן לקחו האפייה, הקישוט וההתכתבות. אחר כך הורידו מהמחיר את חומרי הגלם וחלקו את מה שנשאר בשעות. אם העוגה המושקעת משאירה לשעה פחות מהפשוטה, אתם נותנים הנחה על העבודה הקשה ביותר שלכם. צלמים מכירים את הבעיה מקרוב, ובעמוד על <a href="/ייעוץ-עסקי-לצלמים/">ייעוץ עסקי לצלמים</a> הראיתי איך סוגרים את מספר התיקונים מראש.</p><p>הפתרון שאני ממליץ עליו הוא קטלוג קצר של עיצובים קבועים, עם מחיר ליד כל אחד. עוגה מהקטלוג מזמינים בהודעה אחת. עיצוב אישי מקבל הצעת מחיר נפרדת, שבה שעות הקישוט כתובות. מי שרוצה משהו מיוחד ישלם עליו, ומי שרצה עוגה יפה ליום שישי יבחר מהרשימה ויחסוך לכם ערב של הודעות.</p>',
    },

    { type: 'heading', level: 2, text: 'ערב חג: ספר ההזמנות נסגר לפי שעות' },
    {
      type: 'richtext',
      html: '<p>לפני סוף שבוע, ועוד יותר לפני ראש השנה ושבועות, שני העסקים רוצים את אותן ידיים. קונדיטוריה שמקבלת הזמנות עד שהטלפון משתתק מגלה ביום חמישי בלילה שאין מי שימלא את הוויטרינה.</p><p>לכן קובעים תקרה, ומודדים אותה בשעות קישוט. עשרים עוגות גבינה זהות ועשרים עוגות מעוצבות הן שני שבועות שונים לגמרי. סופרים כמה שעות קישוט יש לצוות באותו שבוע, מורידים מהן את מה שהוויטרינה צריכה, ומה שנשאר פתוח להזמנות. כשהוא מתמלא, הספר נסגר.</p>',
    },
    {
      type: 'table',
      html: '<table><thead><tr><th>מה מחליטים לפני חג</th><th>ויטרינה</th><th>הזמנות</th></tr></thead><tbody><tr><td>תפריט</td><td>מעט מוצרים, אלה שנגמרים ראשונים</td><td>רשימת חג קצרה, בלי עיצוב אישי</td></tr><tr><td>מתי נסגר</td><td>כשהמגש ריק</td><td>בתאריך שפורסם, או קודם אם השעות נגמרו</td></tr><tr><td>מי אחראי</td><td>מי שעומד בדלפק</td><td>אדם אחד שרק הוא מאשר הזמנה</td></tr></tbody></table>',
    },
    {
      type: 'richtext',
      html: '<p>הזמנה גדולה לאירוע היא כבר סיפור קרוב יותר לעולם של מטבחי אירועים, ושם שווה להעתיק כללים מוכנים. מתי גובים מקדמה ומתי ננעלת הכמות, תמצאו בשאלות שבעמוד על <a href="/ייעוץ-עסקי-לקייטרינג/">ייעוץ עסקי לקייטרינג</a>.</p><p>לאירוח קטן בבית יש שותף טבעי: <a href="/ייעוץ-עסקי-למעדנייה/">מעדנייה שמוכרת מגשי אירוח</a>, ורק הקינוח חסר לה.</p>',
    },

    { type: 'heading', level: 2, text: 'יום ההולדת יחזור גם בשנה הבאה, באותו תאריך' },
    {
      type: 'richtext',
      html: '<p>מעט עסקים יודעים מתי הלקוח שלהם יצטרך אותם שוב. אתם יודעים את היום המדויק, הוא כתוב על פתק ההזמנה. בדרך כלל הפתק נזרק יחד עם הקרטון.</p><p>תשמרו ממנו ארבעה פרטים: תאריך, טעם, מספר סועדים ותמונה של העוגה. בשנה הבאה השיחה מתחילה ב"כמו בפעם הקודמת, או משהו אחר?", והיא קצרה בהרבה. למי מותר להזכיר ואיך שואלים על זה כתבתי בעמוד על <a href="/ייעוץ-עסקי-לחנויות-תכשיטים/">חנויות תכשיטים</a>, שגם אצלן הלקוח חוזר סביב תאריכים.</p><p>ויש את האורחים. כולם טעמו מהעוגה, ורובם לא ידעו מי אפה אותה. כרטיס קטן עם שם הקונדיטוריה והטעם, שנכנס לכל קופסה, עולה מעט ומגיע בדיוק לשולחן הנכון.</p><p>אם אתם מסיימים כל יום חמישי מותשים, ועדיין לא יודעים מי משני העסקים שילם על הלילה הזה, אל תוסיפו עוד טעם לתפריט. קודם תפצלו את הקופה.</p>',
    },

    { type: 'heading', level: 2, text: 'מה בעלי קונדיטוריות שואלים' },
    {
      type: 'faq',
      items: [
        {
          q: 'להוריד מחיר בשעה האחרונה על מה שנשאר בוויטרינה?',
          a: '<p>לא כהרגל קבוע. לקוחות לומדים מהר לחכות לשעה הזולה, ואז אתם מוכרים בהנחה גם את מה שהיה נמכר במחיר מלא. עדיף מארז סוף יום מעורב, בכמות מוגבלת. ואם יש ממה להרכיב אותו כל ערב, הכמות של הבוקר גדולה מדי.</p>',
        },
        {
          q: 'לקוחה שולחת תמונה של עוגה ומבקשת בדיוק כזו. מה עונים?',
          a: '<p>שואלים קודם שלוש שאלות: לאיזה תאריך, לכמה סועדים ומה התקציב. אחר כך מציעים את העיצוב הקרוב ביותר שכבר עשיתם, עם תמונה שלכם ומחיר. ככה היא יודעת מה תקבל, ואתם לא מתחייבים לעבודה של מישהו אחר.</p>',
        },
        {
          q: 'כדאי למכור עוגות גם לבתי קפה?',
          a: '<p>כן, אם זה ממלא שעות שבהן התנור עומד. בית קפה מזמין כמות ידועה ליום ידוע, וזה ההפך מוויטרינה. המחיר ליחידה נמוך יותר, אז מוכרים לו מוצרים בלי קישוט. ולא נותנים לבית קפה אחד לתפוס את רוב המטבח.</p>',
        },
        {
          q: 'אני אופה מהבית. מתי נכון לפתוח חנות?',
          a: '<p>כשההזמנות לבדן מכסות את השכירות, בלי לספור מכירות מוויטרינה שעוד לא קיימת. חנות מוסיפה לכם עסק שני, עם שעות פתיחה ועם סחורה שנזרקת. את דרישות הרישוי והמטבח בודקים מול הרשות המקומית לפני שחותמים על חוזה.</p>',
        },
        {
          q: 'כדאי להוסיף קפה ומקומות ישיבה?',
          a: '<p>להתחיל בקפה לקחת. הוא נמכר יחד עם מאפה ולא תופס מקום. שולחנות מוסיפים שירות, ניקיון ואנשים שיושבים שעה על כוס אחת. מוסיפים אותם רק אם יש שעות חלשות שהם באמת ימלאו.</p>',
        },
        {
          q: 'כמה מוצרים שונים להחזיק בוויטרינה?',
          a: '<p>כמה שאתם מצליחים למכור עד הסגירה ביום רגיל. כל מוצר נוסף הוא עוד הכנה ועוד מגש שעלול להישאר. כשנכנס טעם חדש, מוציאים את החלש ביותר לפי דף המעקב.</p>',
        },
        {
          q: 'לקוחות מבקשים משלוח של עוגה מעוצבת. להציע?',
          a: '<p>רק במחיר נפרד ובאזור מוגדר. עוגה כזו נוסעת לאט, ומישהו מהצוות נוסע איתה. כותבים מראש מי אחראי אם היא נפגעת בדרך, ומצלמים אותה ברגע המסירה.</p>',
        },
        {
          q: 'סדנאות אפייה הן הכנסה טובה או הסחת דעת?',
          a: '<p>הכנסה טובה, אם הן יושבות על ימים שבהם המטבח פנוי. סדנה ביום חמישי לוקחת ידיים מההזמנות. בודקים עם סדנה אחת בתחילת השבוע, וסופרים גם את שעות ההכנה והניקיון.</p>',
        },
      ],
    },
  ],
}
