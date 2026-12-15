/**
 * ייעוץ עסקי בגבעתיים - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 15.12.2026 together
 * with /ייעוץ-עסקי-בראשון-לציון/. The "כללים לעמודים חדשים" section governs,
 * and section 4א was checked against the finished copy.
 *
 * WHY THIS CITY PAGE EXISTS: see the header of the Rishon file. In short, the
 * one fact (Elad meets clients in person across the centre and comes to them,
 * Tomer, 15.12.2026) is the same for every city; Tomer was told that this is
 * the doorway pattern and chose to write both. The page therefore has to stand
 * on its own argument:
 *   Tel Aviv    the rent runs every open hour; which hours carry it.
 *   Rishon      a large, spread-out city; where customers actually come from.
 *   Givatayim   a small city beside Tel Aviv; which regulars stopped coming.
 *
 * About the city, only general public knowledge, without a figure: it is small
 * in area and densely built, and it borders Tel Aviv and Ramat Gan, so the
 * alternative to a local business is a short trip away.
 *
 * Deliberately NOT claimed: any client in Givatayim, named or not; any sector
 * he has served there; a street by name; population, density or any other
 * statistic; where residents work or commute (that would be a claim about them,
 * and it is unsourced); anything about municipal policy or arnona. The
 * re-contact advice and the stance on discounts and points clubs are mine and
 * are listed for Elad's approval in content/drafts/ייעוץ-עסקי-בגבעתיים.md.
 *
 * Neighbours, and the line drawn:
 *   /ייעוץ-עסקי-בתל-אביב/        hours and rent. Linked, as the city next door.
 *   /ייעוץ-עסקי-לחנויות-תכשיטים/ one customer's visits over years (event strip).
 *                                 Here the unit is the circle of regulars, not
 *                                 one customer's timeline. Not linked.
 *   /ייעוץ-לעסקים-קטנים/          the general service page. Linked.
 *   /סוגי-אסטרטגיות-שיווקיות/    targeted marketing, which is what a street-
 *                                 sized audience needs. Linked; it was orphaned.
 *
 * Shape: a network graph, one node removed. Not on the site before. No
 * numbers; the caption says it is illustrative.
 */
export default {
  path: '/ייעוץ-עסקי-בגבעתיים/',
  published: '2026-12-15T12:00:00+02:00',
  modified: '2026-12-15T12:00:00+02:00',
  title: 'ייעוץ עסקי בגבעתיים | לקוחות קבועים בעיר קטנה',
  description:
    'אני מגיע לעסקים בכל המרכז, גם בגבעתיים. בעיר קטנה שתל אביב צמודה אליה, עסק חי על לקוחות קבועים. כך מוצאים מי מהם הפסיק להגיע, ומה אומרים לו.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'מי מהקבועים שלכם לא הגיע החודש?',
    text: 'אני מגיע אליכם לעסק, בונים יחד את רשימת הלקוחות הקבועים עם תאריך הביקור האחרון של כל אחד, ומחליטים למי פונים קודם ומה אומרים לו.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי בגבעתיים: איך עסק שכונתי שומר על הלקוחות הקבועים שלו' },
    {
      type: 'richtext',
      html: '<p>גבעתיים היא עיר קטנה וצפופה, צמודה לתל אביב ולרמת גן. לעסק שכונתי בה יש קהל מוגבל של שכנים, וחלופה שנמצאת במרחק נסיעה קצרה. לכן ייעוץ עסקי בגבעתיים מתחיל אצלי ברשימת הלקוחות הקבועים: מי הם, כל כמה זמן הם חוזרים, ומי מהם הפסיק להגיע. אני מגיע ללקוחות בכל אזור המרכז ונפגש איתם בעסק עצמו. הרשימה הזאת כבר קיימת שם, בראש של הבעלים ושל העובדים, גם אם אף אחד לא כתב אותה.</p>',
    },
    {
      type: 'richtext',
      html: '<p>הלקוח הקבוע לא מודיע שהוא עוזב. הוא פשוט מגיע פחות, ואז לא מגיע. בדוח המכירות זה לא נראה, כי אין שם שורה למכירה שלא קרתה.</p>',
    },

    { type: 'heading', level: 2, text: 'למה לקוח קבוע שווה כאן יותר מעוד לקוח חדש' },
    {
      type: 'richtext',
      html: '<p>בעיר גדולה עסק יכול להמשיך למצוא אנשים חדשים עוד הרבה זמן. בעיר קטנה המאגר נגמר מהר יותר. רוב מי שגר במרחק הליכה כבר שמע עליכם, ניסה אתכם, או החליט שלא.</p><p>מכאן שלקוח חדש מגיע בעיקר דרך מי שכבר קונה. השכנה מהבניין, ההורים בגן, הקבוצה של הרחוב. לקוח קבוע הוא גם הכנסה וגם הערוץ שדרכו השכנים שלו שומעים עליכם. כשהוא מפסיק להגיע, אתם מאבדים את שניהם.</p><p>אני לא מאמין בקמפיין רחב לעסק שכונתי. פרסום שמכוון לכל גוש דן משלם בעיקר על אנשים שלא יחצו את העיר בשבילכם. <a href="/סוגי-אסטרטגיות-שיווקיות/">שיווק ממוקד</a>, לרחוב ולשכונה, מחזיר יותר על כל שקל.</p>',
    },
    {
      type: 'figure',
      caption:
        'להמחשה, בלי נתונים. במרכז העסק, סביבו הלקוחות הקבועים, ובחוץ השכנים שכל אחד מהם יכול לספר להם. כשלקוח קבוע אחד מפסיק להגיע, החיבור לשכנים שלו נחלש יחד איתו.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 610" role="img" aria-labelledby="gvt-title gvt-desc">
  <title id="gvt-title">לקוח קבוע מחבר את העסק לשכנים שלו, וכשהוא מפסיק להגיע החיבור הזה נחלש</title>
  <desc id="gvt-desc">רשת של נקודות. במרכז עיגול גדול שמסומן העסק. סביבו חמישה לקוחות קבועים, כל אחד מחובר לעסק בקו. מכל לקוח קבוע יוצאים שני קווים לשני שכנים. לקוח קבוע אחד, מימין, מסומן בכתום ומתויג הפסיק להגיע. הקווים שלו מקווקווים, ושני השכנים שלו אפורים.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">עסק בעיר קטנה</text>
  <text class="diagram__head" x="600" y="76" text-anchor="start">לקוח אחד, כמה שכנים</text>
  <rect class="diagram__rule" x="534" y="88" width="66" height="5" rx="2.5"/>

  <circle class="diagram__node" cx="200" cy="44" r="10"/>
  <text class="diagram__note" x="182" y="49" text-anchor="start">לקוח קבוע</text>
  <circle class="diagram__dot" cx="200" cy="76" r="7"/>
  <text class="diagram__note" x="182" y="81" text-anchor="start">שכן ששומע ממנו</text>

  <line class="diagram__axis" x1="320" y1="360" x2="320" y2="235"/>
  <line class="diagram__axis" x1="320" y1="360" x2="393" y2="461"/>
  <line class="diagram__axis" x1="320" y1="360" x2="247" y2="461"/>
  <line class="diagram__axis" x1="320" y1="360" x2="201" y2="321"/>
  <line class="diagram__line diagram__line--rising" stroke-dasharray="6 6" x1="320" y1="360" x2="439" y2="321"/>

  <line class="diagram__axis" x1="320" y1="235" x2="258" y2="144"/>
  <line class="diagram__axis" x1="320" y1="235" x2="382" y2="144"/>
  <line class="diagram__axis" x1="393" y1="461" x2="497" y2="499"/>
  <line class="diagram__axis" x1="393" y1="461" x2="397" y2="571"/>
  <line class="diagram__axis" x1="247" y1="461" x2="243" y2="571"/>
  <line class="diagram__axis" x1="247" y1="461" x2="143" y2="499"/>
  <line class="diagram__axis" x1="201" y1="321" x2="95" y2="352"/>
  <line class="diagram__axis" x1="201" y1="321" x2="133" y2="234"/>
  <line class="diagram__line diagram__line--rising" stroke-dasharray="6 6" x1="439" y1="321" x2="507" y2="234"/>
  <line class="diagram__line diagram__line--rising" stroke-dasharray="6 6" x1="439" y1="321" x2="545" y2="352"/>

  <circle class="diagram__box diagram__box--surface" cx="320" cy="360" r="54"/>
  <text class="diagram__step" x="320" y="366" text-anchor="middle">העסק</text>

  <circle class="diagram__node" cx="320" cy="235" r="14"/>
  <circle class="diagram__node" cx="393" cy="461" r="14"/>
  <circle class="diagram__node" cx="247" cy="461" r="14"/>
  <circle class="diagram__node" cx="201" cy="321" r="14"/>
  <circle class="diagram__node diagram__node--end" cx="439" cy="321" r="14"/>
  <text class="diagram__note" x="452" y="368" text-anchor="middle">הפסיק להגיע</text>

  <circle class="diagram__dot" cx="258" cy="144" r="9"/>
  <circle class="diagram__dot" cx="382" cy="144" r="9"/>
  <circle class="diagram__dot" cx="497" cy="499" r="9"/>
  <circle class="diagram__dot" cx="397" cy="571" r="9"/>
  <circle class="diagram__dot" cx="243" cy="571" r="9"/>
  <circle class="diagram__dot" cx="143" cy="499" r="9"/>
  <circle class="diagram__dot" cx="95" cy="352" r="9"/>
  <circle class="diagram__dot" cx="133" cy="234" r="9"/>
  <circle class="diagram__cell diagram__cell--off" cx="507" cy="234" r="9"/>
  <circle class="diagram__cell diagram__cell--off" cx="545" cy="352" r="9"/>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'איך מוצאים מי הפסיק להגיע' },
    {
      type: 'richtext',
      html: '<p>אם יש לכם מועדון לקוחות, מערכת תורים או רשימת טלפונים, הנתון כבר שם. ממיינים לפי תאריך הביקור האחרון. לכל לקוח יש קצב משלו: אחד מגיע כל שבוע, אחר פעם בחודש. מי שעבר פעמיים את הקצב הרגיל שלו בלי להגיע הוא מי שמחפשים.</p><p>אם אין מערכת, יושבים עם העובדים ורושמים את הלקוחות שכולם מכירים בשם. ליד כל שם כותבים מתי ראו אותו בפעם האחרונה. הרשימה תצא חלקית, וזה בסדר. היא מספיקה כדי להתחיל.</p>',
    },

    { type: 'heading', level: 2, text: 'מה אומרים ללקוח שנעלם' },
    {
      type: 'richtext',
      html: '<p>לא שולחים לו קופון. הנחה ללקוח שנעלם אומרת לו שהמחיר היה הבעיה, גם כשלא הוא היה. פונים אליו כמו שכן: לא ראינו אותך כבר כמה זמן, הכל בסדר? ואז מקשיבים.</p><p>התשובה שלו קובעת מה הצעד הבא:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'עבר דירה. אין מה לעשות, אבל שווה לשאול אם יש לו מישהו בבניין הישן שכדאי לספר לו עליכם.',
        'מצא חלופה בתל אביב, קרוב לעבודה או עם מבחר גדול יותר. כאן כדאי להבין מה חסר לו אצלכם, ולא בהכרח לנסות להתחרות בזה.',
        'קרה משהו לא נעים בביקור האחרון. זו התשובה הכי חשובה לשמוע, כי כנראה שהיא לא קרתה רק לו.',
        'שום סיבה, פשוט שכח. אצל הלקוחות האלה, הפנייה עצמה היא כבר הפתרון.',
      ],
    },

    { type: 'heading', level: 2, text: 'הרגל של פעם בשבוע' },
    {
      type: 'richtext',
      html: '<p>בדיקה חד פעמית מוצאת את מי שכבר נעלם. מה שמונע את הבא בתור הוא הרגל קבוע. פעם בשבוע, באותו יום, פותחים את הרשימה ומסמנים את מי שעבר את הקצב שלו. פונים לשניים או שלושה, לא לכולם בבת אחת.</p><p>ליד כל פנייה רושמים מה הלקוח ענה. אחרי כמה שבועות הרשימה הזאת מספרת משהו שהקופה לא יודעת: כשאותה סיבה חוזרת אצל כמה לקוחות, יש בעסק משהו שצריך לתקן.</p><p>את ההרגל הזה כדאי לתת לעובד שמכיר את הלקוחות. הוא זה שרואה אותם, ולו הם יענו בכנות.</p>',
    },

    { type: 'heading', level: 2, text: 'בעיר צמודה, לא מתחרים על המבחר' },
    {
      type: 'richtext',
      html: '<p>עסק בגבעתיים לא ינצח את תל אביב במבחר או בשעות פתיחה. הוא יכול לנצח במה שהעיר הגדולה לא נותנת: שמכירים את הלקוח, שהמקום במרחק הליכה, ושמישהו זוכר מה הוא הזמין בפעם הקודמת. עליהם בונים.</p><p>חלק מהלקוחות יעזבו בשביל ההיצע הגדול, ואני לא ממליץ לרדוף אחרי כל אחד מהם. מי שנוסע לתל אביב בשביל משהו שאין לכם, יחזור בשביל מה שיש לכם רק אם הקשר נשמר. מעבר לגבול, בעיר שבה אני גר, אני מתחיל משאלה אחרת, וזה מפורט ב<a href="/ייעוץ-עסקי-בתל-אביב/">ייעוץ עסקי בתל אביב</a>. ליווי של עסק קטן בלי קשר לעיר תיארתי ב<a href="/ייעוץ-לעסקים-קטנים/">ייעוץ לעסקים קטנים</a>.</p>',
    },

    {
      type: 'richtext',
      html: '<p>אם אתם יודעים כמה לקוחות חדשים נכנסו החודש, אבל לא כמה קבועים לא חזרו, אתם סופרים רק את מי שנכנס בדלת ולא את מי שיצא ממנה.</p>',
    },

    {
      type: 'faq',
      items: [
        {
          q: 'פתחתי עסק בגבעתיים לפני כמה חודשים. איך בונים לקוחות קבועים מאפס?',
          a: '<p>מהביקור השני. לקוח שחזר פעם אחת כבר בחר בכם. רושמים את השם שלו ומה הוא לקח, ובפעם הבאה פונים אליו בשם. בעסק חדש, הביקור השני הוא הנתון שכדאי לעקוב אחריו יותר מכל מספר אחר.</p>',
        },
        {
          q: 'כדאי לי מועדון לקוחות עם נקודות?',
          a: '<p>הנקודות פחות חשובות מהרשימה. לקוח קבוע היה מגיע גם בלי נקודות, ולכן הן בעיקר הנחה מאוחרת. הערך של מועדון הוא שיש לכם שם, טלפון ותאריך ביקור אחרון. אם יש לכם את זה בלי מועדון, יש לכם את העיקר.</p>',
        },
        {
          q: 'האם לפרסם בקבוצות הוואטסאפ והפייסבוק של השכונה?',
          a: '<p>כן, אבל כשכן ולא כמפרסם, ובכפוף לכללים של כל קבוצה. פוסט שמוכר נבלע בין עשרות אחרים. מה שעובד יותר הוא לקוח שממליץ עליכם בקבוצה מיוזמתו, ולכן ההשקעה הטובה היא בלקוחות הקבועים, לא בפוסט.</p>',
        },
      ],
    },
  ],
}
