/**
 * Case study: מועלם מטבייב - written for the site, not migrated. The first
 * authored blog post (`kind: 'post'`), requested by Tomer on 14.12.2026:
 * "תוסיף פוסט לבלוג קייסטאדי על איך הצלחנו להביא לידים איכותיים שסגרו עסקאות
 * למשרד עורכי דין מועלם מטבייב באמצעות חיבורים נכונים עם אנשי מקצוע רלוונטים,
 * מקדם אתרים ואיש ppc שהגדילו את החשיפה לאתר והמשרד הצליח לקבל תיקים מאוד
 * רלוונטים בתחום משרד הביטחון."
 *
 * Every fact about the project comes from that sentence and nothing else:
 * Elad connected the firm to an SEO specialist and a PPC specialist, the site's
 * exposure grew, and the firm received highly relevant Ministry of Defense
 * cases that closed. What the firm does is taken from its own public site,
 * law-mm.co.il (claims to the קצין תגמולים, medical boards, appeals, National
 * Insurance), read on 14.12.2026. The existing project page,
 * /לקוחות/מועלם-מטבייב-עורכי-דין/, says Elad built the firm's site with SEO;
 * this post links to it and does not restate it.
 *
 * Deliberately not claimed: no numbers of any kind (leads, cases, traffic,
 * budget, time), no names of the two specialists, no tactic either of them
 * used, no case outcome, compensation or legal result, and no statement about
 * appeal deadlines or any other rule of the Ministry of Defense procedure.
 * What SEO and PPC do is described as what those trades do, not as what was
 * done here. The firm's name is used because Tomer asked for a case study of
 * this firm by name, and it already appears on the site as a client.
 *
 * Cannibalisation: /פרסום-ושיווק-לעורכי-דין/ owns the Bar's advertising rules
 * and which practice area is worth a budget; /ייעוץ-עסקי-לעורכי-דין/ owns the
 * business side. This post owns one story: getting a narrow-practice firm
 * relevant cases by putting the right specialists around it.
 *
 * Shape: a frame holding a hub - three parties pointing at one target, the
 * relevant case, with the frame as the person who chose and connected them.
 */
export default {
  path: '/קייס-סטאדי-לידים-למשרד-עורכי-דין/',
  kind: 'post',
  published: '2026-12-14T12:00:00+02:00',
  modified: '2026-12-14T12:00:00+02:00',
  title: 'קייס סטאדי: תיקים רלוונטיים למשרד עורכי דין | מועלם מטבייב',
  description:
    'איך משרד מועלם מטבייב, שמייצג מול משרד הביטחון, התחיל לקבל תיקים רלוונטיים מהתחום שלו: מקדם אתרים ואיש PPC, וחיבור נכון ביניהם.',
  image: `https://elad-digital.co.il${encodeURI('/assets/images/פרוייקטים ולקוחות/פרוייקט 1 - מועלם מטבייב משרד עורכי דין.png')}`,
  cta: {
    title: 'אילו פניות נכנסות אליכם, ואילו מהן הופכות לתיקים?',
    text: 'בשיחה אחת נעבור על הפניות של החודש האחרון ונראה כמה מהן היו מהתחום שלכם. משם אפשר להחליט אם חסר לכם איש מקצוע, ואיזה.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'קייס סטאדי: איך משרד מועלם מטבייב התחיל לקבל תיקים רלוונטיים בתחום משרד הביטחון' },
    {
      type: 'richtext',
      html: '<p>משרד עורכי הדין מועלם מטבייב מייצג נפגעים מול משרד הביטחון וביטוח לאומי: תביעות לקצין התגמולים, ועדות רפואיות וערעורים. המטרה שהגדרנו הייתה פניות מהתחום של המשרד, מאנשים שבאמת יש להם תיק.</p>',
    },
    {
      type: 'richtext',
      html: '<p>מה שעשיתי היה לחבר את המשרד לשני אנשי מקצוע: מקדם אתרים ואיש קמפיינים ממומנים. החשיפה של האתר גדלה, והמשרד התחיל לקבל תיקים רלוונטיים מאוד בתחום משרד הביטחון. פניות שנסגרו לעסקאות.</p>',
    },
    { type: 'heading', level: 2, text: 'מי מחפש עורך דין משרד הביטחון' },
    {
      type: 'richtext',
      html: '<p>הלקוח של משרד כזה לא מקליד "עורך דין" ומחכה לראות מה יוצא. הוא קיבל מכתב מקצין התגמולים, או החלטה של ועדה רפואית, ועכשיו הוא רוצה לדעת מה עושים. החיפוש שלו ספציפי: ערעור על החלטה, אחוזי נכות, הכרה בפוסט טראומה.</p><p>ומשרד שעובד גם מול ביטוח לאומי מדבר בעצם עם שני קהלים. כל אחד מהם מחפש במילים אחרות, וצריך עמודים ומודעות משלו.</p>',
    },
    {
      type: 'richtext',
      html: '<p>בשביל משרד עם התמחות צרה, פנייה כללית היא עלות. מי שעבר תאונת דרכים, או מחפש עורך דין לגירושין, תופס זמן בטלפון ולא יהפוך לתיק. אז השאלה הייתה איך מגיעים לאנשים הנכונים. כמה תנועה תגיע לאתר הייתה שאלה שנייה.</p>',
    },
    { type: 'heading', level: 2, text: 'למה חיברתי אנשי מקצוע במקום לעשות הכל בעצמי' },
    {
      type: 'richtext',
      html: '<p>בפרויקט הזה את הקמפיין ואת העמודים עשו אחרים. התפקיד שלי היה לדעת מי צריך לעשות את זה, ולחבר בינו לבין המשרד. קידום אורגני וקמפיינים ממומנים הם שני מקצועות, והם עובדים על שני זמנים שונים:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'מקדם אתרים בונה נוכחות לטווח ארוך. עמוד שעונה טוב על שאלה ספציפית ממשיך להביא פניות חודשים אחרי שעלה.',
        'איש ה<a href="/שיווק-ממומן/">שיווק הממומן</a> מביא תנועה מהיום הראשון, לחיפושים שאנשים מקלידים עכשיו. בתחום שבו אדם מחפש תשובה ביום שקיבל החלטה, זה משנה.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>שני הערוצים יחד מכסים גם את מי שמחפש היום וגם את מי שיחפש בעוד חצי שנה. כל אחד מהם לבד משאיר חור.</p>',
    },
    {
      type: 'figure',
      caption:
        'כך נבנתה העבודה סביב המשרד: המשרד יודע איזה תיק הוא רוצה, מקדם האתרים ואיש הקמפיינים מביאים אליו את מי שמחפש, ואני בחרתי אותם וחיברתי ביניהם. האיור מתאר את מבנה העבודה, לא נתונים.',
      html: `<svg class="diagram__svg" viewBox="0 0 680 560" role="img" aria-labelledby="mm-hub-title mm-hub-desc">
  <title id="mm-hub-title">שלושה צדדים שמכוונים לאותו תיק</title>
  <desc id="mm-hub-desc">מסגרת גדולה שעליה כתוב "החיבור: אלעד שורתי". בתוכה שלושה כרטיסים: למעלה המשרד, שיודע איזה תיק הוא רוצה. למטה מימין מקדם אתרים, נוכחות לטווח ארוך. למטה משמאל איש PPC, פניות מהיום הראשון. משלושתם יוצא חץ אל מטרה אחת במרכז: תיק רלוונטי בתחום משרד הביטחון.</desc>

  <text class="diagram__eyebrow" x="650" y="48" text-anchor="start">מבנה העבודה</text>
  <text class="diagram__head" x="650" y="86" text-anchor="start">שלושה צדדים, מטרה אחת</text>
  <rect class="diagram__rule" x="584" y="98" width="66" height="5" rx="2.5"/>

  <rect class="diagram__box" x="20" y="116" width="640" height="424" rx="28"/>
  <text class="diagram__note" x="636" y="150" text-anchor="start">החיבור: אלעד שורתי</text>

  <rect class="diagram__cell" x="230" y="166" width="220" height="84" rx="18"/>
  <text class="diagram__head" x="340" y="202" text-anchor="middle">המשרד</text>
  <text class="diagram__note" x="340" y="234" text-anchor="middle">יודע איזה תיק הוא רוצה</text>

  <rect class="diagram__box diagram__box--intent" x="200" y="296" width="280" height="80" rx="40"/>
  <text class="diagram__head" x="340" y="330" text-anchor="middle">תיק רלוונטי</text>
  <text class="diagram__note" x="340" y="360" text-anchor="middle">בתחום משרד הביטחון</text>

  <rect class="diagram__cell" x="420" y="420" width="220" height="96" rx="18"/>
  <text class="diagram__head" x="530" y="458" text-anchor="middle">מקדם אתרים</text>
  <text class="diagram__note" x="530" y="490" text-anchor="middle">נוכחות לטווח ארוך</text>

  <rect class="diagram__cell" x="40" y="420" width="220" height="96" rx="18"/>
  <text class="diagram__head" x="150" y="458" text-anchor="middle">איש PPC</text>
  <text class="diagram__note" x="150" y="490" text-anchor="middle">פניות מהיום הראשון</text>

  <line class="diagram__line" x1="340" y1="250" x2="340" y2="282"/>
  <polygon class="diagram__tip" points="340,296 333,282 347,282"/>
  <line class="diagram__line" x1="505" y1="420" x2="452" y2="386"/>
  <polygon class="diagram__tip" points="440,378 455.6,379.7 448,391.5"/>
  <line class="diagram__line" x1="175" y1="420" x2="228" y2="386"/>
  <polygon class="diagram__tip" points="240,378 224.4,379.7 232,391.5"/>
</svg>`,
    },
    { type: 'heading', level: 2, text: 'מה המשרד קיבל' },
    {
      type: 'richtext',
      html: '<p>החשיפה של האתר גדלה, וזה הצעד הראשון. הצעד שחשוב למשרד בא אחריו: הפניות שהגיעו היו מהתחום שלו. תיקים רלוונטיים מאוד בתחום משרד הביטחון, מאנשים שהמשרד יכול לעזור להם, והם נסגרו לעסקאות.</p>',
    },
    {
      type: 'richtext',
      html: '<p>את המספרים עצמם לא אפרסם כאן בלי אישור של המשרד. משרד עורכי דין עובד עם מידע רגיש, וזה חל גם על מי שעובד איתו. את <a href="/לקוחות/מועלם-מטבייב-עורכי-דין/">האתר שבניתי למשרד</a> אפשר לראות בעמוד הפרויקט.</p>',
    },
    {
      type: 'image',
      src: '/assets/images/פרוייקטים ולקוחות/פרוייקט 1 - מועלם מטבייב משרד עורכי דין.png',
      alt: 'צילום מסך של עמוד הבית באתר משרד עורכי הדין מועלם מטבייב',
      caption: 'האתר של מועלם מטבייב. אליו מגיע מי שחיפש, גם מהקידום האורגני וגם מהקמפיין.',
    },
    { type: 'heading', level: 2, text: 'מה אפשר לקחת מזה למשרד שלכם' },
    {
      type: 'richtext',
      html: '<p>גם אם אתם לא בתחום משרד הביטחון, הדברים האלה עובדים בכל משרד עם התמחות צרה:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'הגדירו מה זה תיק רלוונטי לפני שמשלמים על קליק אחד: סוג ההליך, הגוף שמולו עובדים, והשלב שבו הלקוח נמצא.',
        'חפשו אנשי מקצוע שמבינים שהמטרה היא תיקים. שאלו אותם איך ידעו אם פנייה הפכה ללקוח.',
        'תנו לקידום האורגני ולקמפיין לעבוד על אותם נושאים. החיפוש הממומן מראה מהר אילו ביטויים מביאים פניות טובות, והאורגני בונה עליהם לטווח ארוך.',
      ],
    },
    { type: 'heading', level: 2, text: 'מה לתת לאנשי המקצוע ביום הראשון' },
    {
      type: 'richtext',
      html: '<p>מקדם אתרים ואיש קמפיינים לא מכירים את המשרד שלכם מבפנים. הם יעבדו טוב יותר אם יקבלו ממנו כמה דברים מוכנים מראש:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'רשימה של סוגי התיקים שהמשרד לוקח, וגם של אלה שהוא מעביר הלאה.',
        'דוגמה לתיק טוב, ודוגמה לפנייה שנראתה טוב ולא התאימה. בלי פרטים מזהים.',
        'איש קשר אחד במשרד שעונה להם על שאלות מקצועיות, כדי שהעמודים לא ייכתבו מניחושים.',
        'דרך קבועה לספר להם מה קרה לכל פנייה: נסגרה, לא התאימה, או שלא חזרו אליה.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>בלי הדברים האלה, גם איש מקצוע מצוין מכוון לפי מה שנראה טוב בדוח.</p>',
    },
    {
      type: 'richtext',
      html: '<p>ואם אתם עוד לא יודעים איזה מתחומי העיסוק שלכם שווה תקציב בכלל, פירטתי את זה במדריך <a href="/פרסום-ושיווק-לעורכי-דין/">פרסום ושיווק לעורכי דין</a>, כולל מה כללי הלשכה מתירים לפרסם.</p>',
    },
    {
      type: 'richtext',
      html: '<p>ובכנות, לפעמים משרד לא צריך יועץ בשביל זה. אם אתם כבר מכירים מקדם אתרים טוב ואיש קמפיינים שמבין את התחום, חברו ביניהם בעצמכם. מה שאני מוסיף הוא את הבחירה במי, ואת המבט על כל השרשרת, מהחיפוש ועד התיק.</p>',
    },
    {
      type: 'richtext',
      html: '<p>אם המשרד שלכם מקבל הרבה טלפונים ומעט תיקים, תבדקו קודם מי מתקשר, ורק אחר כך כמה.</p>',
    },
    { type: 'heading', level: 2, text: 'שאלות ותשובות' },
    {
      type: 'faq',
      items: [
        {
          q: 'איך בודקים אם מקדם אתרים או איש PPC מתאים למשרד עורכי דין?',
          a: '<p>בקשו ממנו לתאר במילים שלו מה הלקוח שלכם עושה ביום שהוא מתחיל לחפש. מי שעונה במילות מפתח כלליות עוד לא הבין את התחום. מי שמתאר את המכתב שהלקוח קיבל ואת השאלה שיש לו, כבר חושב כמו המשרד.</p>',
        },
        {
          q: 'צריך גם קידום אורגני וגם קמפיין ממומן, או שאחד מספיק?',
          a: '<p>משרד שצריך פניות כבר החודש יתחיל בממומן. משרד שחושב על השנים הבאות לא יוותר על האורגני. במועלם מטבייב השילוב בין השניים הוא מה שעבד.</p>',
        },
        {
          q: 'מה התפקיד של יועץ עסקי כשיש כבר מקדם אתרים ואיש קמפיינים?',
          a: '<p>לבחור אותם, לחבר ביניהם ובין המשרד, ולבדוק שכולם מכוונים לאותה מטרה: התיקים שהמשרד רוצה. אנשי מקצוע טובים יודעים לעשות את העבודה שלהם. מישהו צריך לראות את התמונה כולה.</p>',
        },
      ],
    },
  ],
}
