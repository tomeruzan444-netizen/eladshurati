/**
 * ייעוץ עסקי בתל אביב - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 30.11.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy.
 *
 * THE ONLY CITY PAGE, AND WHY IT IS ALLOWED TO EXIST. On 27.11 city pages were
 * rejected as doorway pages, which Google treats as spam. Tomer was told so on
 * 30.11 before anything was written, and answered with the two facts this page
 * stands on: Elad lives in Tel Aviv, and he meets clients there. Those facts are
 * the page's whole basis. It must not be cloned for other cities: a second city
 * with the same frame and a swapped name is exactly the doorway pattern, and
 * there is no fact behind any other city.
 *
 * Facts used, all from Tomer on 30.11.2026: lives in Tel Aviv; meets clients in
 * Tel Aviv. Nothing else about his Tel Aviv work is claimed: no office address,
 * no neighbourhood, no named or unnamed Tel Aviv client, no sector he has served
 * there, no count of meetings.
 *
 * The argument, which needs the in-person meeting: in a city where a square
 * metre is among the most expensive in the country, the space is paid for every
 * open hour, but it earns only in some of them. Which hours, a Zoom call cannot
 * show; an hour inside the business at the right time can. The consultation's
 * first question is therefore what each open hour of the space costs, and which
 * hours carry it.
 *
 * "Among the most expensive in the country" is general knowledge about Tel Aviv
 * commercial property, stated without a figure. No rent, arnona rate or
 * commission figure appears. Arnona and management fees are named only as
 * costs that come with a space, with nothing said about how they are set.
 *
 * Neighbours, and the line drawn:
 *   /ייעוץ-עסקי-למספרות/        the chair occupied while the stylist is free.
 *                                Here the unit is the whole space and the hour.
 *   /ייעוץ-עסקי-לפסיכולוגים/    a week grid of one practitioner's hours.
 *   /רווח-תפעולי/                the measure. Linked.
 *   /ייעוץ-עסקי-לפתיחת-עסק/     opening in general. Linked, for choosing a space.
 *   /ייעוץ-לעסקים-קטנים/         the general service page. Linked.
 *
 * Shape: a sankey-ish split of one flow into several, on reference.md's list of
 * unused shapes. One month's rent flows into three groups of open hours, each
 * band as thick as the hours it covers; the dead hours are orange.
 *
 * Numbers: none. Band thicknesses are illustrative and the caption says so.
 */
export default {
  path: '/ייעוץ-עסקי-בתל-אביב/',
  published: '2026-11-30T15:37:00+02:00',
  // modified 15.12.2026: a paragraph linking the Rishon and Givatayim pages.
  modified: '2026-12-15T12:00:00+02:00',
  title: 'ייעוץ עסקי בתל אביב | פגישה בעסק, בשעות שהוא פתוח',
  description:
    'אני גר בתל אביב ונפגש עם לקוחות בעיר. בעסק שמשלם שכירות תל אביבית כדאי להיפגש בתוך העסק, כדי לראות אילו שעות מכסות את המקום ואילו לא.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'כמה עולה לכם שעה אחת שהמקום פתוח?',
    text: 'בפגישה בעסק עצמו נעבור על השעות שבהן אתם פתוחים, נחשב את העלות לשעה ונראה אילו שעות מכסות אותה ומה עושים עם השאר.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי בתל אביב: מה רואים כשנפגשים בעסק עצמו' },
    {
      type: 'richtext',
      html: '<p>אני גר בתל אביב ונפגש עם לקוחות בעיר, וכשללקוח יש מקום פיזי, אני מעדיף להיפגש בתוכו. הסיבה פשוטה. בעיר שבה המטר הרבוע הוא מהיקרים בארץ, ייעוץ עסקי בתל אביב מתחיל בשאלה כמה עולה כל שעה שהמקום פתוח, ואילו שעות באמת מכסות את העלות הזאת. את התשובה אי אפשר לראות בשיחת וידאו. רואים אותה כשיושבים שעה בתוך העסק, בזמן הנכון.</p>',
    },
    {
      type: 'richtext',
      html: '<p>השכירות משולמת על כל שעה שהדלת פתוחה. ההכנסה לא מגיעה ככה. היא מתרכזת בחלק מהשעות, ושאר הזמן המקום עולה כסף ומחכה.</p>',
    },

    { type: 'heading', level: 2, text: 'למה אני מבקש להגיע דווקא בשעה החלשה' },
    {
      type: 'richtext',
      html: '<p>הנטייה הטבעית היא לקבוע פגישה בשעה שנוחה לבעלים. אני מציע לבחור אותה בכוונה: השעה הכי חלשה בשבוע, כשהמקום פתוח וכמעט ריק.</p><p>בשעה כזאת רואים מה עובדים עושים כשאין לקוחות, מי עובר ברחוב ולא נכנס, ואם המקום בכלל נראה פתוח מבחוץ. בשעת עומס כל עסק נראה טוב. בשעה מתה רואים את ההוצאה הקבועה עובדת בלי תמורה.</p><p>אחרי שעה כזאת אני מבקש את דוח הקופה לפי שעות, אם המערכת מפיקה אותו. מה שנראה בעין צריך להופיע גם במספרים, ואם לא, אחד מהם מטעה.</p>',
    },

    { type: 'heading', level: 2, text: 'כמה עולה שעה פתוחה אצלכם' },
    {
      type: 'richtext',
      html: '<p>החשבון לוקח עשר דקות. מחברים את כל מה שמשלמים על המקום בחודש: שכירות, ארנונה, דמי ניהול, וגם את העובדים שחייבים להיות שם כל עוד הדלת פתוחה. מחלקים במספר השעות שהעסק פתוח בחודש. יוצא מספר אחד: כמה עולה לכם שעה של פתיחה, עוד לפני שנמכר משהו.</p><p>את המספר הזה מניחים ליד ההכנסה בכל שעה. שעה שבה ההכנסה לא מכסה אותו היא שעה שבה העסק משלם כדי להיות פתוח. מה זה עושה לשורה התחתונה, כתבתי בעמוד על <a href="/רווח-תפעולי/">רווח תפעולי</a>, המדד שבו ההפסד הזה נראה.</p>',
    },
    {
      type: 'figure',
      caption:
        'שכירות של חודש אחד מתפצלת על כל השעות שהעסק פתוח. עובי כל פס הוא מספר השעות בקבוצה, להמחשה ולא נתון. בשעות המתות השכירות ממשיכה לרוץ.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 540" role="img" aria-labelledby="tlv-title tlv-desc">
  <title id="tlv-title">השכירות החודשית מתחלקת על כל השעות שהעסק פתוח, גם על השעות שלא מכסות אותה</title>
  <desc id="tlv-desc">מימין עמודה כהה אחת שמייצגת את השכירות של חודש אחד. ממנה יוצאים שמאלה שלושה פסים, ועובי כל פס הוא מספר השעות שהוא מייצג. הפס העליון מגיע לשעות עומס, שבהן המקום מלא. האמצעי מגיע לשעות רגילות, שבהן המקום מלא בחלקו. התחתון, בכתום, מגיע לשעות מתות, שבהן השכירות רצה והמקום כמעט ריק.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">עסק רחוב בתל אביב</text>
  <text class="diagram__head" x="600" y="76" text-anchor="start">לאן הולכת השכירות</text>
  <rect class="diagram__rule" x="534" y="88" width="66" height="5" rx="2.5"/>

  <text class="diagram__note" x="600" y="132" text-anchor="start">חודש אחד</text>
  <rect class="diagram__bar" x="530" y="146" width="56" height="330" rx="6"/>

  <path class="diagram__box" d="M528,146 C420,146 400,130 292,130 V250 C400,250 420,266 528,266 Z"/>
  <path class="diagram__box" d="M528,266 C420,266 400,280 292,280 V385 C400,385 420,371 528,371 Z"/>
  <path class="diagram__box diagram__box--intent" d="M528,371 C420,371 400,415 292,415 V520 C400,520 420,476 528,476 Z"/>

  <rect class="diagram__box diagram__box--surface" x="40" y="130" width="250" height="120" rx="12"/>
  <text class="diagram__head" x="165" y="184" text-anchor="middle">שעות עומס</text>
  <text class="diagram__note" x="165" y="214" text-anchor="middle">המקום מלא</text>

  <rect class="diagram__box diagram__box--surface" x="40" y="280" width="250" height="105" rx="12"/>
  <text class="diagram__head" x="165" y="326" text-anchor="middle">שעות רגילות</text>
  <text class="diagram__note" x="165" y="356" text-anchor="middle">מלא בחלקו</text>

  <rect class="diagram__box diagram__box--intent" x="40" y="415" width="250" height="105" rx="12"/>
  <text class="diagram__head" x="165" y="461" text-anchor="middle">שעות מתות</text>
  <text class="diagram__note" x="165" y="491" text-anchor="middle">השכירות רצה</text>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'כשהקופה לא מפיקה דוח לפי שעות' },
    {
      type: 'richtext',
      html: '<p>לא כל מערכת קופה יודעת לחלק את היום לשעות. אז סופרים ביד, שבוע אחד: דף ליד הקופה, שורה לכל שעה, קו לכל לקוח שנכנס. שבוע מספיק כדי לראות את הצורה של היום, ושבוע נוסף בחודש אחר מראה אם היא קבועה.</p><p>עוד מקור זמין הוא גרף השעות העמוסות שגוגל מציג בפרופיל העסק במפות, כשיש לעסק מספיק מבקרים כדי שיופיע. הוא נותן תמונה יחסית ולא מספרים. לשאלה איזו שעה הכי חלשה אצלכם, זה מספיק.</p>',
    },

    { type: 'heading', level: 2, text: 'מה עושים עם שעה שלא מכסה את עצמה' },
    {
      type: 'richtext',
      html: '<p>יש ארבע תשובות, ואני בוחר ביניהן רק אחרי שראיתי את המקום.</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'לסגור אותה. עסק שפותח שעה מוקדם יותר רק כי כך היה תמיד, חוסך את העובד ואת החשמל של השעה הזאת בלי לאבד כמעט כלום.',
        'למכור בה משהו אחר. מוצר או שירות שמתאים לקהל שכן עובר ברחוב בשעה הזאת, גם אם הוא לא הקהל של שעת העומס.',
        'להעביר אליה עבודה שאין לה לקוח מולה: הכנות, הזמנות, צילום למדיה, הדרכת עובד חדש.',
        'להשכיר אותה. מקום שעומד ריק בבוקר יכול לשמש עסק אחר בשעות האלה, אם החוזה מאפשר.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>ומה לא אמליץ: להוריד מחיר בשעה המתה כברירת מחדל. הנחה מביאה לקוחות שהיו מגיעים בכל מקרה, רק בשעה אחרת ובפחות כסף.</p>',
    },

    { type: 'heading', level: 2, text: 'גם עסק בלי חלון ראווה משלם על מקום' },
    {
      type: 'richtext',
      html: '<p>תל אביב מלאה בעסקים שאין להם חנות: משרד בוטיק, סטודיו, פרילנסר שעובד מחלל עבודה משותף. גם אצלם יש מטרים שמשלמים עליהם, רק שהשאלה עוברת מהשעה לשולחן. כמה ימים בשבוע מישהו באמת יושב בכל עמדה, והאם משרד קטן יותר היה עושה את אותה עבודה.</p><p>לפעמים, וזה ויתור שלי, פגישה פיזית לא מוסיפה כלום. עסק שכל העבודה שלו נעשית מול מסך ייעזר באותה מידה בשיחת וידאו, ואין סיבה שתחכו בשבילה לחלון ביומן. על העבודה עם עסק קטן בכל מקום כתבתי בעמוד על <a href="/ייעוץ-לעסקים-קטנים/">ייעוץ לעסקים קטנים</a>.</p>',
    },

    {
      type: 'richtext',
      html: '<p>מי שעומד לחתום על נכס בעיר, לפני שיש עסק בכלל, צריך את החשבון הזה הפוך: כמה שעות בשבוע המקום חייב להיות מלא כדי לשלם על עצמו. על השלב הזה בפתיחה כתבתי בעמוד <a href="/ייעוץ-עסקי-לפתיחת-עסק/">ייעוץ עסקי לפתיחת עסק</a>.</p>',
    },

    {
      type: 'richtext',
      html: '<p>אני מגיע ללקוחות גם מחוץ לעיר, בכל אזור המרכז, ושם השאלה הראשונה משתנה. בעיר גדולה ומפוזרת היא מאיפה הלקוחות מגיעים, וכתבתי עליה בעמוד <a href="/ייעוץ-עסקי-בראשון-לציון/">ייעוץ עסקי בראשון לציון</a>. בעיר קטנה שצמודה לתל אביב היא מי מהלקוחות הקבועים הפסיק לחזור, ועליה כתבתי בעמוד <a href="/ייעוץ-עסקי-בגבעתיים/">ייעוץ עסקי בגבעתיים</a>.</p>',
    },

    {
      type: 'richtext',
      html: '<p>אם אתם יודעים בעל פה כמה אתם משלמים על המקום בחודש, אבל לא יודעים כמה עולה לכם שעה אחת שלו, כדאי להתחיל דווקא בשעה שבה אף אחד לא נכנס.</p>',
    },

    {
      type: 'faq',
      items: [
        {
          q: 'אני שוקל לעבור לנכס גדול יותר. מה בודקים לפני שחותמים?',
          a: '<p>קודם את המקום הנוכחי. אם הוא לא מלא באופן קבוע בשעות העומס, מקום גדול יותר רק יגדיל את השעות המתות. אם הוא מלא, מחשבים את העלות לשעה של הנכס החדש, עם הארנונה ודמי הניהול שלו, ושואלים כמה הכנסה נוספת בכל שעה פתוחה צריך כדי לכסות את ההפרש.</p>',
        },
        {
          q: 'איך מכירה דרך אפליקציות משלוחים משנה את החשבון?',
          a: '<p>בעסק מזון, הזמנה למשלוח משתמשת במטבח בלי לתפוס כיסא, ולכן היא דרך למלא שעה מתה. אבל משלמים עליה עמלה. בחשבון של השעה הזאת סופרים רק את מה שנשאר אחרי העמלה, ובודקים אם זה מכסה את העלות של השעה.</p>',
        },
        {
          q: 'יש לי שני סניפים בעיר. עושים את החשבון לכל אחד בנפרד?',
          a: '<p>כן, כי לכל סניף שכירות משלו ושעות עומס משלו. הדבר המעניין קורה כשמניחים את שני החשבונות זה ליד זה. אותה שעה יכולה להיות מתה בסניף אחד ומלאה בשני, וזה רמז למה שהסניף החלש עושה אחרת, או לקהל שעובר אצלו ברחוב בשעה הזאת.</p>',
        },
      ],
    },
  ],
}
