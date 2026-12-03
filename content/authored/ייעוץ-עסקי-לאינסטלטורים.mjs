/**
 * ייעוץ עסקי לאינסטלטורים - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 3.12.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy.
 *
 * Demand: no Search Console data was supplied. "אינסטלטור" and "שרברב" appeared
 * on no page before this one, so it is a bet on a new intent.
 *
 * The argument: the customer calls with a symptom (a stain, low pressure, a
 * drain that backs up) and asks for a price before anyone has seen the cause.
 * The plumber who answers with one number carries the whole unknown alone. So
 * the first decision in the business is what is sold first: the finding, and
 * only then the repair, with a price that narrows as the job is uncovered.
 *
 * Deliberately NOT written, because a neighbour owns it:
 *   - travel, call-out fee, urgent calls, van stock, grouping by area, small
 *     jobs, a second worker. /ייעוץ-עסקי-לחשמלאים/, linked.
 *   - pricing a whole project, overheads, cash flow. /ייעוץ-עסקי-לקבלנים/, linked.
 *   - leads and project chaos. /ייעוץ-עסקי-לקבלן-שיפוצים/.
 *   - unpriced work trailing a delivered job. /ייעוץ-עסקי-לצלמים/. Here the
 *     unknown comes before the job, and the question is who carries it.
 *   - one price, different cost to serve. /ייעוץ-עסקי-ליועצי-מס/.
 *
 * Deliberately NOT claimed: nothing on licensing, on consumer law and quotes,
 * on warranty periods, on insurers, or on who in a building is liable for a
 * leak. All regulation, none checked against primary text. The trade facts used
 * (a damp ceiling can have several sources; a wall is opened to see a pipe) are
 * general and carry no figures.
 *
 * E-E-A-T: Elad has never said he works with plumbers, and the page does not
 * say so. The anchor is his own published claim on /ייעוץ-עסקי-לקבלנים/, that
 * contractors price by intuition. Its "15%" is not repeated.
 *
 * Shape: floating interval bars, one per stage of the job, each the range of
 * possible prices at that stage. Nearest neighbours: the accountants' wedge
 * (two series diverging over time) and the physiotherapists' bars (length as
 * waiting time from a common start). Here the bars share no start and what is
 * read is the width shrinking.
 *
 * Numbers: none. Bar widths are illustrative and the caption says so.
 */
export default {
  path: '/ייעוץ-עסקי-לאינסטלטורים/',
  published: '2026-12-03T09:35:00+02:00',
  modified: '2026-12-03T09:35:00+02:00',
  title: 'ייעוץ עסקי לאינסטלטורים | איך מתמחרים תקלה שעוד לא ראיתם',
  description:
    'הלקוח מתקשר עם כתם בתקרה ורוצה מחיר בטלפון. איך מפרידים בין איתור לתיקון, מתי נותנים טווח ומתי מחיר סופי, ומי נושא בעלות כשהקיר נפתח.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'מה אתם עונים כששואלים בטלפון כמה זה יעלה?',
    text: 'הביאו את שלוש ההצעות האחרונות שנתתם. נעבור עליהן ונראה איפה התחייבתם למחיר מוקדם מדי, ומה אפשר היה לכתוב במקום.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי לאינסטלטורים: הלקוח מדווח על סימן, אתם מתמחרים סיבה' },
    {
      type: 'richtext',
      html: '<p>כתם בתקרה, לחץ מים חלש, ניקוז שעולה חזרה. הלקוח מתאר לאינסטלטור סימן ומבקש מחיר, עוד לפני שמישהו ראה את הסיבה. לכן ייעוץ עסקי לאינסטלטורים מתחיל אצלי בשאלה מה אתם מוכרים קודם. התשובה שלי: קודם איתור, במחיר קבוע וידוע, ורק אחריו תיקון, במחיר שנסגר כשיודעים מה יש שם.</p>',
    },
    {
      type: 'richtext',
      html: '<p>מי שנוקב במספר אחד בטלפון לוקח על עצמו את כל מה שלא ידוע. אם התקלה פשוטה, הלקוח ירגיש ששילם יותר מדי. אם היא מסובכת, אתם תעבדו את ההפרש בחינם.</p>',
    },

    { type: 'heading', level: 2, text: 'האיתור הוא שירות בפני עצמו' },
    {
      type: 'richtext',
      html: '<p>החלק שדורש הכי הרבה ידע בעבודה שלכם הוא להבין מאיפה המים מגיעים. לפעמים התיקון עצמו קצר, ודווקא הדרך אליו לקחה שעה של בדיקות. כשגובים רק על התיקון, השעה הזאת נעלמת מהחשבון.</p><p>בעמוד על <a href="/ייעוץ-עסקי-לקבלנים/">ייעוץ עסקי לקבלנים</a> כתבתי על תמחור לפי תחושה. אצל אינסטלטור המלכודת יושבת מוקדם יותר, כי התחושה צריכה לנחש גם מה העבודה.</p><p>איתור שנמכר לבד צריך תוצר שהלקוח מחזיק ביד: מה נבדק, מה נמצא, תמונה, ומה האפשרויות לתיקון. כשזה כתוב, קל להסביר על מה שילמו, גם אם בסוף יבחרו לתקן אצל מישהו אחר. כן, זה יקרה לפעמים. עדיף לקבל תשלום על איתור ולהפסיד תיקון מאשר לתת את האיתור במתנה ולהפסיד את שניהם.</p>',
    },

    { type: 'heading', level: 2, text: 'טווח כשלא יודעים, מחיר כשיודעים' },
    {
      type: 'richtext',
      html: '<p>בכל שלב של הקריאה אתם יודעים קצת יותר, ולכן מותר להתחייב קצת יותר. בטלפון יודעים רק את הסימן. בביקור רואים את המקום. אחרי בדיקה יש חשד מבוסס, וכשהצינור גלוי יש ודאות.</p><p>הטעות היקרה היא לסגור מחיר בשלב שבו הטווח עוד רחב. בשלב כזה אומרים ללקוח בין כמה לכמה, ומה יקבע לאיזה צד זה ילך.</p>',
    },
    {
      type: 'figure',
      caption:
        'רוחב כל פס הוא מרחק בין המחיר הנמוך לגבוה שעוד אפשריים באותו שלב. הרוחב להמחשה ולא נתון. ככל שמגלים יותר, הפס מתקצר, ורק בסופו כדאי להתחייב.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 500" role="img" aria-labelledby="plumb-title plumb-desc">
  <title id="plumb-title">טווח המחירים האפשרי מצטמצם בכל שלב, מהטלפון ועד שהצינור גלוי</title>
  <desc id="plumb-desc">ארבע שורות, מלמעלה למטה: בטלפון, בביקור, אחרי בדיקה, וכשהצינור גלוי. בכל שורה פס אופקי שמראה את מרחק המחירים בין נמוך לגבוה. הפס בטלפון הוא הרחב ביותר, וכל פס אחריו צר יותר. הפס האחרון צר מאוד וצבוע כתום, ולידו כתוב שכאן סוגרים מחיר.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">קריאה אחת, ארבעה שלבים</text>
  <text class="diagram__head" x="600" y="76" text-anchor="start">מתי יודעים כמה זה יעלה</text>
  <rect class="diagram__rule" x="534" y="88" width="66" height="5" rx="2.5"/>

  <text class="diagram__head" x="600" y="166" text-anchor="start">בטלפון</text>
  <rect class="diagram__box" x="40" y="134" width="380" height="48" rx="10"/>
  <text class="diagram__note" x="230" y="165" text-anchor="middle">רק סימן</text>

  <text class="diagram__head" x="600" y="246" text-anchor="start">בביקור</text>
  <rect class="diagram__box" x="80" y="214" width="290" height="48" rx="10"/>
  <text class="diagram__note" x="225" y="245" text-anchor="middle">רואים את המקום</text>

  <text class="diagram__head" x="600" y="326" text-anchor="start">אחרי בדיקה</text>
  <rect class="diagram__box" x="120" y="294" width="190" height="48" rx="10"/>
  <text class="diagram__note" x="215" y="325" text-anchor="middle">חשד מבוסס</text>

  <text class="diagram__head" x="600" y="406" text-anchor="start">הצינור גלוי</text>
  <rect class="diagram__box diagram__box--intent" x="196" y="374" width="44" height="48" rx="10"/>
  <text class="diagram__note" x="218" y="454" text-anchor="middle">כאן סוגרים מחיר</text>

  <text class="diagram__note" x="420" y="486" text-anchor="start">זול</text>
  <text class="diagram__note" x="40" y="486" text-anchor="end">יקר</text>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'מה להגיד בטלפון, ומה לשמור לביקור' },
    {
      type: 'richtext',
      html: '<p>לקוח ששואל כמה זה עולה רוצה לדעת שלא יופתע. אפשר לתת לו את זה בלי לנחש. אני ממליץ לנסח תשובה קבועה, כזאת שגם מי שעונה במקומכם יכול להגיד:</p>',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'המחיר של הביקור והאיתור, כמספר אחד, ומה הוא כולל.',
        'שתיים או שלוש סיבות אפשריות לסימן שהוא מתאר, במילים פשוטות.',
        'הסכום שמעליו לא ממשיכים בלי אישור שלו.',
        'מה כדאי לעשות עד שתגיעו, למשל לסגור ברז ראשי או לצלם את המקום.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>הסעיף השלישי הוא זה שמרגיע. לקוח שיודע שיש תקרה, ושתעצרו לפניה, מפחד הרבה פחות ממה שמסתתר מאחורי הקיר.</p><p>כמה תעלה לכם הדרך אליו זו כבר שאלה אחרת. על הנסיעות ועל דמי הקריאה כתבתי בעמוד על <a href="/ייעוץ-עסקי-לחשמלאים/">ייעוץ עסקי לחשמלאים</a>, והחשבון שם מתאים גם לכם.</p>',
    },

    { type: 'heading', level: 2, text: 'הרגע שבו הקיר נפתח' },
    {
      type: 'richtext',
      html: '<p>כאן נשברות רוב ההסכמות שנעשו בעל פה. פותחים, ומתברר שהצינור אכול לאורך מטר ולא בנקודה אחת. אתם עומדים עם כלים ביד, הלקוח לחוץ, והמים סגורים. זה הזמן הגרוע ביותר לנהל משא ומתן.</p><p>לכן את הכללים לרגע הזה קובעים לפניו. כותבים ללקוח, בהודעה קצרה לפני שמתחילים, מה כלול, מה ייחשב עבודה נוספת, ומי סוגר את הקיר אחריכם. השורה האחרונה נראית קטנה. בפועל, קיר פתוח שאף אחד לא לקח עליו אחריות מקלקל גם תיקון מושלם.</p><p>כשמגיעים לשם עוצרים, מצלמים, שולחים מחיר חדש ומחכים לאישור כתוב. כמה דקות של המתנה זולות מוויכוח בסוף היום.</p>',
    },

    { type: 'heading', level: 2, text: 'עבודות שבהן מחיר קבוע הוא הבחירה הנכונה' },
    {
      type: 'richtext',
      html: '<p>לא כל קריאה צריכה איתור בתשלום. החלפת ברז, התקנת אסלה או חיבור מכונת כביסה הן עבודות שהסיבה בהן ידועה מראש. שם מחירון פתוח חוסך לכם שיחות ומושך לקוח שרוצה לסגור מהר, ואין שום סיבה לסבך אותו בשלבים.</p><p>אני לא מציע להפוך כל נזילה לפרויקט. אני מציע לחלק את הקריאות לשתי ערימות, סיבה ידועה וסיבה לא ידועה, ולענות לכל אחת אחרת. את החלוקה הזאת אתם יכולים לעשות לבד הערב, מתוך יומן השיחות של החודש האחרון.</p>',
    },

    {
      type: 'richtext',
      html: '<p>אם יש לכם עבודות שזכורות לכם בתור אלה שיצאתם מהן בהפסד, חזרו לשיחה הראשונה עם הלקוח. סביר שהמחיר נסגר שם, לפני שנפתח ברז אחד.</p>',
    },

    {
      type: 'faq',
      items: [
        {
          q: 'הלקוח אומר שאחרים נותנים מחיר בטלפון בלי לבוא. מה עונים?',
          a: '<p>שגם אתם נותנים מחיר בטלפון, למה שידוע: הביקור והאיתור. אחר כך שואלים אותו שאלה אחת, מה קורה אצל האחר אם הסיבה מתגלה כשונה. מי שהמספר הנמוך הוא הדבר היחיד שחשוב לו ילך לשם, וזה בסדר.</p>',
        },
        {
          q: 'לקזז את מחיר האיתור אם הלקוח מתקן אצלי?',
          a: '<p>אפשר, בתנאי שזו החלטה מחושבת. קיזוז מלא מחזיר אתכם למצב שבו האיתור ניתן בחינם לכל מי שממשיך. אני מעדיף קיזוז חלקי, או בלי קיזוז ועם תיקון שמתומחר נמוך יותר כי הסיכון כבר ירד.</p>',
        },
        {
          q: 'מה עושים כשהאיתור לא מצא את הסיבה?',
          a: '<p>מחליטים על זה לפני הביקור הראשון ואומרים ללקוח. המחיר משלם על סדרת בדיקות מוגדרת, ומה שנשלל בה הוא גם תוצאה, כי הוא מצמצם את החיפוש. מוסרים רשימה של מה נבדק ומה הצעד הבא, עם המחיר שלו.</p>',
        },
        {
          q: 'תיקנתי, והכתם חזר. זו עבודה חדשה או תיקון חוזר?',
          a: '<p>תלוי אם הסיבה זהה, ולכן התיעוד מהפעם הראשונה שווה כסף. אם תיקנתם את מה שכתוב שתיקנתם והמים מגיעים ממקום אחר, אפשר להראות את זה בתמונה. אם זו אותה נקודה, חוזרים ומתקנים. בלי תיעוד, שני המקרים נראים ללקוח אותו דבר.</p>',
        },
      ],
    },
  ],
}
