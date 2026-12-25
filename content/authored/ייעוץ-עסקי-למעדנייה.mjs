/**
 * ייעוץ עסקי למעדנייה - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 25.12.2026 ("if it
 * is not on the site already"; it was not: no page mentions a deli at all).
 * The "כללים לעמודים חדשים" section governs, and section 4א was checked
 * against the finished copy. One kind of quotation mark throughout.
 *
 * Cannibalisation (section 10), and the line drawn against the neighbours:
 *   /ייעוץ-עסקי-למסעדות/      menu and service. Linked.
 *   /ייעוץ-עסקי-לקייטרינג/    true cost of a dish, choosing events. Linked.
 *   /ייעוץ-עסקי-לקונדיטוריה/  waste of whole units, splitting the till, holiday
 *                             order cap. Not repeated here: this page is about
 *                             weight lost inside one product.
 *   /ייעוץ-עסקי-בגבעתיים/     finding regulars who stopped coming. Linked.
 *
 * The argument: a deli buys by the kilo and sells by the slice, and some of
 * the weight disappears in between. The other half of the profit is decided by
 * whoever stands at the counter, in the question asked after the first order.
 *
 * Experience anchor: only what is already on the site, that in restaurants
 * Elad starts from the numbers. There is NO deli client on record, so the page
 * says "הייתי מתחיל" and tells no story. See content/drafts/.
 *
 * Deliberately not claimed: any real margin, loss rate or basket size (the
 * salami sum is a worked example with round numbers and says so); any rule on
 * weighing, packaging weight, unit-price display, labelling, kashrut, storage
 * temperature or shelf life. None was checked.
 *
 * Shape: an anatomical section of one salami log, end to end, with what was
 * paid for above and what was sold below. Not on the list of shapes taken.
 * Proportions are illustrative and the caption says so.
 *
 * Outbound links (3): מסעדות, גבעתיים, קייטרינג. Inbound:
 * /ייעוץ-עסקי-לייבואנים/ (blockInsert) and /ייעוץ-עסקי-לקונדיטוריה/ (authored).
 *
 * Address: אתם.
 */
export default {
  path: '/ייעוץ-עסקי-למעדנייה/',
  published: '2026-12-25T12:00:00+02:00',
  modified: '2026-12-25T12:00:00+02:00',
  title: 'ייעוץ עסקי למעדנייה | משקל, דלפק ומגשי אירוח',
  description:
    'כמה מהגליל שקניתם באמת עבר בקופה, מה המוכר שואל אחרי "200 גרם, בבקשה", ואיך מתמחרים מגש אירוח. שיטת עבודה לבעלי מעדניות.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'כמה עלה לכם הקילו שנמכר?',
    text: 'בחרו מוצר אחד שנמכר אצלכם הרבה, והביאו לשיחה את החשבונית שלו ואת דוח המכירות. נחשב יחד כמה ממנו הגיע לקופה, ונחליט אם לתקן את המחיר או את העבודה בדלפק.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי למעדנייה: הרווח נמצא על המשקל ובשיחה ליד הדלפק' },
    {
      type: 'richtext',
      html: '<p>מעדנייה קונה לפי קילו ומוכרת לפי פרוסה, ובדרך נעלם משקל. קצוות, טעימות ופרוסות שהתייבשו שולמו לספק ולא עברו בקופה. ייעוץ עסקי למעדנייה מתחיל בשתי בדיקות: כמה עולה לכם קילו שבאמת נמכר, ומה קורה בדלפק אחרי שהלקוח ביקש את הדבר הראשון. שיווק בא אחריהן, כי הוא מביא עוד אנשים אל אותו משקל ואל אותה שיחה.</p>',
    },

    { type: 'heading', level: 2, text: 'הקילו שקניתם והקילו שמכרתם' },
    {
      type: 'richtext',
      html: '<p>רוב המחירים בדלפק נולדים מהחשבונית: עלות לקילו, ועליה תוספת קבועה. החישוב הזה מניח שכל גרם נמכר.</p><p>דוגמה במספרים עגולים, רק כדי להראות את החשבון. גליל נקניק של שני קילו עלה 200 שקל. אם 1.7 קילו ממנו נמכרו, כל קילו שנמכר עלה לכם כמעט 118 שקל, ולא 100. התוספת שחשבתם שאתם מרוויחים כבר קטנה יותר, עוד לפני שכר ושכירות.</p>',
    },
    {
      type: 'figure',
      caption:
        'חתך של גליל אחד, להמחשה. הרוחב של כל חלק אינו נתון מדוד. החלקים הכתומים שולמו לספק ולא עברו בקופה, ולכן העלות שלהם יושבת על הפרוסות שכן נמכרו.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 450" role="img" aria-labelledby="deli-log-title deli-log-desc">
  <title id="deli-log-title">גליל נקניק אחד מקצה לקצה: שילמתם על כולו, והלקוחות שילמו רק על האמצע</title>
  <desc id="deli-log-desc">גליל נקניק שוכב לרוחב ומחולק לחמישה חלקים. קו מעליו מסמן שהתשלום לספק היה על כל האורך. מימין לשמאל: קצה, טעימות, חלק אמצעי גדול של פרוסות שנמכרו, חלק שהתייבש וקצה שני. קו מתחתיו מסמן שהלקוחות שילמו רק על החלק האמצעי. ארבעת החלקים האחרים מסומנים בכתום.</desc>

  <text class="diagram__eyebrow" x="610" y="40" text-anchor="start">חתך של גליל אחד</text>
  <text class="diagram__head" x="610" y="76" text-anchor="start">לאן הלך המשקל שקניתם</text>
  <rect class="diagram__rule" x="544" y="88" width="66" height="5" rx="2.5"/>

  <text class="diagram__lever" x="320" y="138" text-anchor="middle">לספק שילמתם על כל האורך</text>
  <line class="diagram__axis" x1="30" y1="160" x2="610" y2="160"/>
  <line class="diagram__axis" x1="30" y1="150" x2="30" y2="170"/>
  <line class="diagram__axis" x1="610" y1="150" x2="610" y2="170"/>

  <path class="diagram__cell diagram__cell--lost" d="M562 188 H574 Q610 188 610 238 Q610 288 574 288 H562Z"/>
  <rect class="diagram__cell diagram__cell--lost" x="506" y="188" width="50" height="100"/>
  <rect class="diagram__cell" x="152" y="188" width="348" height="100"/>
  <rect class="diagram__cell diagram__cell--lost" x="96" y="188" width="50" height="100"/>
  <path class="diagram__cell diagram__cell--lost" d="M90 188 H66 Q30 188 30 238 Q30 288 66 288 H90Z"/>

  <line class="diagram__trace" x1="210" y1="188" x2="210" y2="288"/>
  <line class="diagram__trace" x1="268" y1="188" x2="268" y2="288"/>
  <line class="diagram__trace" x1="326" y1="188" x2="326" y2="288"/>
  <line class="diagram__trace" x1="384" y1="188" x2="384" y2="288"/>
  <line class="diagram__trace" x1="442" y1="188" x2="442" y2="288"/>
  <circle class="diagram__chip" cx="174" cy="212" r="5"/>
  <circle class="diagram__chip" cx="190" cy="258" r="6"/>
  <circle class="diagram__chip" cx="232" cy="236" r="6"/>
  <circle class="diagram__chip" cx="250" cy="206" r="4"/>
  <circle class="diagram__chip" cx="288" cy="264" r="5"/>
  <circle class="diagram__chip" cx="306" cy="218" r="6"/>
  <circle class="diagram__chip" cx="346" cy="246" r="5"/>
  <circle class="diagram__chip" cx="364" cy="208" r="5"/>
  <circle class="diagram__chip" cx="404" cy="262" r="6"/>
  <circle class="diagram__chip" cx="424" cy="220" r="5"/>
  <circle class="diagram__chip" cx="462" cy="244" r="6"/>
  <circle class="diagram__chip" cx="482" cy="208" r="4"/>

  <line class="diagram__axis" x1="152" y1="316" x2="500" y2="316"/>
  <line class="diagram__axis" x1="152" y1="306" x2="152" y2="326"/>
  <line class="diagram__axis" x1="500" y1="306" x2="500" y2="326"/>
  <text class="diagram__lever" x="326" y="354" text-anchor="middle">הלקוחות שילמו רק על זה</text>

  <text class="diagram__lever" x="584" y="326" text-anchor="middle">קצה</text>
  <line class="diagram__trace" x1="531" y1="294" x2="531" y2="386"/>
  <line class="diagram__trace" x1="121" y1="294" x2="121" y2="386"/>
  <text class="diagram__lever" x="531" y="416" text-anchor="middle">טעימות</text>
  <text class="diagram__lever" x="60" y="326" text-anchor="middle">קצה</text>
  <text class="diagram__lever" x="121" y="416" text-anchor="middle">התייבש</text>
</svg>`,
    },
    {
      type: 'richtext',
      html: '<p>הבדיקה פשוטה. בוחרים מוצר אחד, שוקלים אותו כשהוא נפתח ורושמים תאריך. ביום שהוא נגמר מוציאים מהקופה כמה גרמים ממנו נמכרו, ומחלקים את מחיר הקנייה במשקל הזה. מתחילים בחמשת המוצרים הנמכרים ביותר, כי שם כל טעות חוזרת כל יום.</p><p>כשהפער גדול, עוד לא מעלים מחיר. בודקים קודם את הדלפק. אולי פתוחים במקביל שני גלילים מאותו סוג, ואולי מוצר שנמכר לאט יושב חתוך ימים. לפעמים מספיק לקנות יחידה קטנה יותר, גם אם הקילו שלה יקר יותר. את הקצוות מתכננים מראש לכריך או לפשטידה, במתכון ובמחיר.</p>',
    },

    { type: 'heading', level: 2, text: 'מה המוכר שואל אחרי "200 גרם, בבקשה"' },
    {
      type: 'richtext',
      html: '<p>במסעדות אני מתחיל מהמספרים, וכתבתי על זה בעמוד על <a href="/ייעוץ-עסקי-למסעדות/">ייעוץ עסקי למסעדות</a>. במעדנייה הייתי מוסיף שעה של הקשבה ליד הדלפק. במסעדה התפריט מציע ללקוח את המנה הבאה. אצלכם אין תפריט, יש אדם עם סינר, והוא מחליט אם הלקוח יוצא עם מוצר אחד או עם ארוחה.</p><p>"עוד משהו?" היא שאלה שקל לענות עליה "לא, תודה". שאלה על השימוש פותחת שיחה:</p>',
    },
    {
      type: 'table',
      html: '<table><thead><tr><th>הלקוח ביקש</th><th>המוכר שואל</th><th>מה מתאים להציע</th></tr></thead><tbody><tr><td>גבינה קשה, חתיכה קטנה</td><td>לבישול או לצלחת?</td><td>לצלחת: קרקר וריבה שהולכים איתה</td></tr><tr><td>נקניק פרוס דק</td><td>לכריכים של הבוקר?</td><td>חרדל, מלפפון חמוץ</td></tr><tr><td>"משהו טעים לאורחים"</td><td>כמה תהיו, ומה שותים?</td><td>מגש קטן במקום שלוש שקיות</td></tr></tbody></table>',
    },
    {
      type: 'richtext',
      html: '<p>כתבו טבלה כזו לעשרת המוצרים שמבקשים אצלכם הכי הרבה, יחד עם מי שעומד בדלפק. הוא כבר יודע חצי מהתשובות. ולא מציעים בכל קנייה: מי שממהר עם 100 גרם זיתים צריך לצאת מהר, ואז הוא גם יחזור.</p>',
    },

    { type: 'heading', level: 2, text: 'מגש אירוח מתמחרים לפי אורחים' },
    {
      type: 'richtext',
      html: '<p>לקוח שמארח לא יודע כמה גרם גבינה אוכלים שמונה אנשים. אתם יודעים. לכן מגש עם מחיר לפי מספר סועדים מוריד ממנו את הניחוש, ומשאיר לכם את ההרכב.</p><p>אני ממליץ על שלושה גדלים קבועים, עם תמונה אמיתית של כל אחד. במחיר נכנסים גם הכלי, הסידור והזמן שלוקח לפרוס. בהרכב כותבים "גבינה קשה" ולא שם של גבינה מסוימת, כדי שתוכלו לבחור לפי מה שפתוח וטרי באותו יום. כשמבקשים מכם גם אוכל חם ומלצרים, זה כבר אירוע, והשיקולים אחרים. עליהם כתבתי בעמוד על <a href="/ייעוץ-עסקי-לקייטרינג/">קייטרינג</a>.</p>',
    },

    { type: 'heading', level: 2, text: 'הסופר ינצח אתכם על הגבינה הצהובה' },
    {
      type: 'richtext',
      html: '<p>ואין טעם להילחם בו עליה. מוצר שהלקוח מכיר מהמדף בסופר הוא מוצר שהוא יודע את מחירו, וכל הפרש ירגיש לו כמו קנס. מחזיקים ממנו מעט, במחיר סביר, למי שכבר נמצא בחנות.</p><p>את המקום הטוב בדלפק נותנים למה שבאים בשבילו. עברו על המוצרים ושאלו על כל אחד שאלה אחת: אם הוא ייעלם מחר, מישהו ישאל עליו? מוצר שאף אחד לא ישאל עליו, וגם לא מצטרף לסל של מוצר אחר, מפנה את מקומו. מיון כזה לוקח ערב אחד, ולא צריך בשבילו יועץ.</p><p>היתרון השני שלכם הוא שאתם מכירים את הלקוחות. מי שקונה אצלכם כל יום שישי ונעלם לא יתקשר להסביר למה, ובעמוד על <a href="/ייעוץ-עסקי-בגבעתיים/">שמירה על לקוחות קבועים בעסק שכונתי</a> פירטתי איך מזהים אותו בזמן.</p><p>אם מחיר הקילו אצל הספק שגור לכם בפה, ואין לכם מושג כמה ממנו עבר בקופה, אתם מכירים את המחיר של הסחורה ועוד לא את המחיר של המכירה.</p>',
    },

    { type: 'heading', level: 2, text: 'שאלות מהצד שלכם של הדלפק' },
    {
      type: 'faq',
      items: [
        {
          q: 'לפרוס ולארוז מראש, או רק לפי בקשה?',
          a: '<p>לפרוס מראש רק את מה שנגמר באותו יום, ובעיקר לפני שעות העומס. זה מקצר את התור למי שיודע מה הוא רוצה. את המוצרים המיוחדים משאירים לפריסה מול הלקוח, כי שם מתנהלת השיחה.</p>',
        },
        {
          q: 'כמה טעימות לתת בלי להפסיד עליהן?',
          a: '<p>תנו טעימה כשהיא עוזרת להחליט, ורק ממוצר שאתם רוצים למכור היום. צלחת חופשית על הדלפק מאכילה בעיקר את מי שעומד בתור. שוקלים פעם אחת כמה יוצא לטעימות בשבוע, ומכניסים את זה לעלות.</p>',
        },
        {
          q: 'הלקוח ביקש 200 גרם ויצאו 240. מה עושים?',
          a: '<p>אומרים את המספר ושואלים אם להשאיר, לפני שאורזים. מי שמגלה את ההפרש רק בקופה זוכר אותו. אם זה קורה הרבה, מתרגלים פריסה לפי יעד. לקוח שסומך על המשקל שלכם מפסיק לבדוק אותו.</p>',
        },
        {
          q: 'כדאי להוסיף כריכים לשעות הצהריים?',
          a: '<p>כן, אם עוברים לידכם אנשים רעבים ויש מי שיכין בלי לעזוב את הדלפק. מתחילים בשני כריכים קבועים, ממוצרים שכבר פתוחים. אם התור לכריך מבריח את מי שקונה לשבת, עוצרים.</p>',
        },
        {
          q: 'הספק העלה מחיר. מתי מעדכנים את המחיר בדלפק?',
          a: '<p>כשהסחורה היקרה נכנסת, ולא חודשיים אחר כך. מעדכנים את המוצר שהתייקר ולא את כל הדלפק. למוכר נותנים משפט אחד להסבר, ומוצר דומה וזול יותר להציע למי שמתלבט.</p>',
        },
      ],
    },
  ],
}
