/**
 * ניהול מוניטין - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 21.12.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy. One kind of quotation mark throughout (the straight ").
 *
 * Cannibalisation (section 10): no page is about reputation management. The
 * one neighbour is the "ניהול מוניטין למאמני כושר" section on
 * /ייעוץ-עסקי-למאמני-כושר/ (a blockInsert of 5.12), which owns two ideas:
 * asking for a review at the trainee's first milestone, and answering a
 * negative review briefly, in public, without arguing, for the next reader.
 * This page links to it and does not repeat either. It owns the general
 * question for a small business: what a search for the business name shows,
 * how much of it the owner controls, where negative reviews start, Google's
 * rules for asking, and a weekly routine.
 *
 * Experience anchor: Elad's own site. The reviews on the home page are copied
 * from his Google profile word for word, only reviews Google showed in full,
 * and with no review schema (scripts/lib/reviews.mjs). The count, 37 at 5.0,
 * was confirmed in a screenshot of the profile on 18.12.2026 and is not
 * repeated here, because it will change. There is NO client story about
 * reputation on record, so none is told; content/drafts/ says what is missing.
 *
 * Google policy, verified 21.12.2026 on Google's own pages:
 *   - "selectively solicit positive reviews" is not allowed for merchants
 *     (Maps user-contributed content policy, "Rating manipulation",
 *     support.google.com/contributionpolicy/answer/7400114);
 *   - incentives such as free or discounted goods or services in exchange for
 *     reviews are prohibited (support.google.com/business/answer/3474122 and
 *     the policy above);
 *   - "You can report any review, but only those that violate Google policies
 *     are eligible for removal", and "Do not report a review just because you
 *     disagree with it" (support.google.com/business/answer/4596773);
 *   - since September 2019 Google does not show review rich results for
 *     self-serving reviews of LocalBusiness and Organization
 *     (developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful).
 * Deliberately NOT claimed: anything about Israeli law (defamation, privacy,
 * consumer protection, fake reviews), anything about removing content from
 * sites other than Google, what Google does about competitors' reviews, how
 * Google orders reviews, and any number of reviews a business "needs". The
 * page says plainly that Elad is not a lawyer and does not remove content.
 *
 * Shape: a control spectrum, one horizontal scale from "you write it" to
 * "others write it", with the kinds of search result placed on it and the one
 * tool that fits each point. Not used on any other page.
 *
 * Outbound links (3): /ייעוץ-עסקי-למאמני-כושר/, /מיתוג-אפקטיבי-לעסקים-קטנים/,
 * /ייעוץ-לעסקים-קטנים/. Inbound: /שיווק-לקוסמטיקאיות/ (edited there,
 * authored) and the trainers' reputation section (a blockInsert of ours in
 * scripts/lib/corrections.mjs).
 *
 * Address: אתם.
 */
export default {
  path: '/ניהול-מוניטין/',
  published: '2026-12-21T12:00:00+02:00',
  modified: '2026-12-21T12:00:00+02:00',
  title: 'ניהול מוניטין לעסקים | ביקורות בגוגל, תגובות ושגרה',
  description:
    'מה מוצא לקוח שמחפש את שם העסק שלכם, על מה יש לכם שליטה ועל מה אין, איך מבקשים ביקורות לפי הכללים של גוגל ואיך עונים לביקורת שלילית.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'נחפש ביחד את השם של העסק שלכם',
    text: 'בשיחה נפתח את הפרופיל שלכם בגוגל ואת הביקורות האחרונות, נמצא את התלונה שחוזרת, ונחליט מה משנים בעסק כדי שהיא תפסיק להיכתב.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ניהול מוניטין לעסקים: מה מוצאים עליכם לפני שמתקשרים' },
    {
      type: 'richtext',
      html: '<p>ניהול מוניטין הוא העבודה על מה שאדם מוצא כשהוא מחפש את שם העסק שלכם, רגע לפני שהוא פונה. פרופיל העסק בגוגל, הביקורות, האתר והאזכורים במקומות שאינם שלכם. בעסק קטן רוב העבודה הזו היא שגרה של בעל העסק, פעם בשבוע. החלק שקובע את התמונה קורה עוד קודם, בשירות עצמו.</p>',
    },
    {
      type: 'richtext',
      html: '<p>אני מתייחס לזה כמו לכל חלק אחר בעסק. בעמוד הבית של האתר הזה מופיעות ביקורות מהפרופיל שלי בגוגל, מועתקות מילה במילה. בחרתי רק ביקורות שגוגל הציג במלואן, כי לחתוך ביקורת באמצע זה לערוך מילים של מישהו אחר. גם לא הוספתי להן סימון של כוכבים לגוגל. מספטמבר 2019 גוגל לא מציג כוכבים לביקורות שעסק מפרסם על עצמו באתר שלו, אז הסימון הזה לא קונה כלום.</p>',
    },

    { type: 'heading', level: 2, text: 'מה רואה מי שמחפש את השם שלכם' },
    {
      type: 'richtext',
      html: '<p>חפשו עכשיו את שם העסק בחלון גלישה בסתר. התוצאות מתחלקות לפי מי שכתב אותן, ולכל סוג יש כלי אחר. ככל שהתוצאה רחוקה מכם, יש לכם פחות כלים. בקצה הרחוק נשאר רק דבר אחד שעובד: מה שהלקוחות הבאים יכתבו.</p>',
    },
    {
      type: 'figure',
      caption:
        'מלמעלה למטה, מהתוצאות שאתם כותבים ועד אלה שאחרים כותבים. בכל שורה מופיע הכלי שמתאים לה. התרשים מראה סוגים של תוצאות, ולא כמויות.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 680" role="img" aria-labelledby="rep-scale-title rep-scale-desc">
  <title id="rep-scale-title">מה מופיע כשמחפשים שם של עסק, לפי מי שכותב אותו, והכלי שמתאים לכל סוג</title>
  <desc id="rep-scale-desc">ציר אנכי. למעלה: אתם כותבים. למטה: אחרים כותבים. לאורך הציר ארבעה סוגים של תוצאות. האתר ופרופיל העסק: כותבים ומעדכנים בעצמכם. ביקורות בגוגל: מבקשים מכל לקוח ועונים לכל ביקורת. כתבות, פורומים וקבוצות: מגיבים, ולפעמים מבקשים תיקון. תוכן שקרי או פוגעני: דיווח לפלטפורמה, ובמקרה קשה עורך דין. שורת הביקורות מודגשת, כי שם רוב העבודה של עסק קטן.</desc>

  <text class="diagram__eyebrow" x="600" y="40" text-anchor="start">ניהול מוניטין</text>
  <text class="diagram__head" x="600" y="74" text-anchor="start">מי כותב את מה שמוצאים עליכם</text>
  <rect class="diagram__rule" x="552" y="88" width="48" height="4" rx="2"/>

  <text class="diagram__note" x="610" y="144" text-anchor="start">אתם כותבים</text>
  <line class="diagram__axis" x1="596" y1="154" x2="596" y2="616"/>
  <polygon class="diagram__tip" points="596,630 589,616 603,616"/>
  <text class="diagram__note" x="610" y="664" text-anchor="start">אחרים כותבים</text>

  <rect class="diagram__box" x="40" y="166" width="520" height="96" rx="12"/>
  <line class="diagram__axis" x1="560" y1="214" x2="596" y2="214"/>
  <circle class="diagram__node" cx="596" cy="214" r="10"/>
  <text class="diagram__step" x="536" y="210" text-anchor="start">האתר ופרופיל העסק</text>
  <text class="diagram__note" x="536" y="244" text-anchor="start">כותבים ומעדכנים בעצמכם</text>
  <rect class="diagram__box diagram__box--intent" x="40" y="276" width="520" height="96" rx="12"/>
  <line class="diagram__axis" x1="560" y1="324" x2="596" y2="324"/>
  <circle class="diagram__node diagram__node--end" cx="596" cy="324" r="13"/>
  <text class="diagram__step" x="536" y="320" text-anchor="start">ביקורות בגוגל</text>
  <text class="diagram__note" x="536" y="354" text-anchor="start">מבקשים מכל לקוח, ועונים לכל ביקורת</text>
  <rect class="diagram__box" x="40" y="386" width="520" height="96" rx="12"/>
  <line class="diagram__axis" x1="560" y1="434" x2="596" y2="434"/>
  <circle class="diagram__node" cx="596" cy="434" r="10"/>
  <text class="diagram__step" x="536" y="430" text-anchor="start">כתבות, פורומים וקבוצות</text>
  <text class="diagram__note" x="536" y="464" text-anchor="start">מגיבים, ולפעמים מבקשים תיקון</text>
  <rect class="diagram__box diagram__box--off" x="40" y="496" width="520" height="96" rx="12"/>
  <line class="diagram__axis" x1="560" y1="544" x2="596" y2="544"/>
  <circle class="diagram__node" cx="596" cy="544" r="10"/>
  <text class="diagram__step" x="536" y="540" text-anchor="start">תוכן שקרי או פוגעני</text>
  <text class="diagram__note" x="536" y="574" text-anchor="start">דיווח לפלטפורמה, ובמקרה קשה עורך דין</text>
</svg>`,
    },
    {
      type: 'richtext',
      html: '<p>אני לא עורך דין, ואני לא מוחק תוכן מהרשת. מי שמבטיח להעלים ביקורת שלילית מגוגל מבטיח משהו שגוגל עצמו לא מבטיח. לפי הכללים שלו, אפשר לדווח על כל ביקורת, אבל רק ביקורת שמפרה את המדיניות יכולה לרדת. רוב העסקים הקטנים שאני פוגש לא צריכים בכלל לחשוב על הקצה השמאלי של הציר. הם צריכים לטפל בשורה המודגשת.</p>',
    },

    { type: 'heading', level: 2, text: 'ביקורת שלילית מתחילה בשיחה שלא קרתה' },
    {
      type: 'richtext',
      html: '<p>מהניסיון שלי, לקוח כועס כותב ביקורת כשהוא מרגיש שאין מי שישמע אותו. הוא התקשר ולא חזרו אליו, או כתב בוואטסאפ וקיבל תשובה אחרי שלושה ימים. בשלב הזה גוגל הוא המקום היחיד שבו מישהו יקשיב לו.</p>',
    },
    {
      type: 'richtext',
      html: '<p>לכן הדבר הראשון שאני בודק עם בעל עסק הוא לאן הולכת תלונה. יש מספר אחד, אדם אחד שאחראי לחזור, ותשובה עוד באותו יום עבודה. אחר כך אני קורא איתו את הביקורות השליליות של השנה האחרונה ומחפש סיבה שחוזרת. אם שלוש ביקורות מדברות על זמני המתנה, התיקון נמצא ביומן ולא בתגובה. ואם הבעיה היא בשירות עצמו, שום ניהול מוניטין לא יכסה עליה.</p>',
    },
    {
      type: 'richtext',
      html: '<p>כאן גם עובר הגבול בין מוניטין לבין <a href="/מיתוג-אפקטיבי-לעסקים-קטנים/">מיתוג של עסק קטן</a>. המיתוג הוא מה שאתם אומרים על עצמכם. המוניטין הוא מה שהלקוחות אומרים אחרי שקנו, ושם אין לכם עורך.</p>',
    },

    { type: 'heading', level: 2, text: 'לבקש ביקורות בלי לעבור על הכללים של גוגל' },
    {
      type: 'richtext',
      html: '<p>שני הרגלים נפוצים אסורים לפי המדיניות של גוגל. הראשון הוא הנחה, מתנה או שירות חינם בתמורה לביקורת. השני פחות מוכר: לשלוח קודם סקר פנימי, ולבקש ביקורת בגוגל רק ממי שענה שהוא מרוצה. גוגל אוסר במפורש על עסקים לבקש ביקורות חיוביות באופן סלקטיבי.</p>',
    },
    {
      type: 'richtext',
      html: '<p>מה שכן עובד הוא פשוט ומשעמם. כל לקוח מקבל את אותה בקשה, באותו שלב, עם קישור ישיר לכתיבת ביקורת מתוך פרופיל העסק. לקוח שקיבל קישור לא צריך לחפש איפה כותבים. על התזמון הנכון בתחום שבו לקוח מגיע ליעדים כתבתי בעמוד על <a href="/ייעוץ-עסקי-למאמני-כושר/">ניהול מוניטין למאמני כושר</a>, והעיקרון עובד גם בתחומים אחרים.</p>',
    },

    { type: 'heading', level: 2, text: 'מה כותבים בתשובה לביקורת שלילית' },
    {
      type: 'richtext',
      html: '<p>התשובה מתייחסת לדבר הספציפי שהלקוח כתב, ואומרת מה השתנה מאז, אם השתנה. היא מזמינה להמשיך את השיחה בטלפון ונותנת מספר. היא לא חושפת פרטים על הלקוח ועל מה שקרה אצלכם, גם כשהוא טועה. ביקורת שאתם פשוט לא מסכימים איתה לא מדווחים לגוגל. הוא עצמו מבקש לא לדווח על ביקורת רק בגלל אי הסכמה. משאירים אותה, עונים, וממשיכים.</p>',
    },

    { type: 'heading', level: 2, text: 'שגרה של פעם בשבוע' },
    {
      type: 'list',
      ordered: false,
      items: [
        'קוראים את הביקורות החדשות ועונים לכולן, גם לחיוביות.',
        'מחפשים את שם העסק בגלישה בסתר ורואים מה עלה מאז השבוע שעבר.',
        'בודקים בפרופיל העסק שהשעות, הטלפון והכתובת נכונים, במיוחד לפני חג.',
        'רושמים תלונה שחזרה יותר מפעם אחת, ומעבירים אותה למי שיכול לתקן.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>עסק קטן לא צריך חברה לניהול מוניטין בשביל זה. מספיק שבעל העסק או עובד אחד יעשו את זה בזמן קבוע ביומן. כשאני עובד עם <a href="/ייעוץ-לעסקים-קטנים/">עסקים קטנים</a>, השגרה הזו נכנסת לאותו לוח זמנים של המכירות והשיווק, ולא נשארת למתי שיהיה זמן.</p>',
    },
    {
      type: 'richtext',
      html: '<p>אם אתם מגלים ביקורת חדשה רק כשלקוח מזכיר אותה בטלפון, אתם מנהלים את המוניטין שלכם באיחור.</p>',
    },

    { type: 'heading', level: 2, text: 'שאלות על ניהול מוניטין' },
    {
      type: 'faq',
      items: [
        {
          q: 'אפשר למחוק ביקורת שלילית מגוגל?',
          a: '<p>רק אם היא מפרה את המדיניות של גוגל, למשל ביקורת שלא מתארת חוויה אמיתית של לקוח. מדווחים עליה מתוך פרופיל העסק, וגוגל מחליט. ביקורת שהיא פשוט לא נעימה נשארת, והכלי שלכם הוא התשובה.</p>',
        },
        {
          q: 'מותר לתת הנחה ללקוח שכותב ביקורת?',
          a: '<p>לא. גוגל אוסר על תמריץ מכל סוג בתמורה לביקורת: כסף, הנחה, מוצר או שירות. זה נכון גם כשמבקשים ביקורת כנה ולא דווקא חיובית.</p>',
        },
        {
          q: 'מתי כן כדאי לפנות לחברה לניהול מוניטין או לעורך דין?',
          a: '<p>כשיש משהו שהשגרה לא מטפלת בו: כתבה שמופיעה ראשונה בחיפוש השם, תוכן שקרי שחוזר בכמה אתרים, או פגיעה שיש לה צד משפטי. בשאלה המשפטית פונים לעורך דין. ברוב העסקים הקטנים שאני רואה זה לא המצב.</p>',
        },
        {
          q: 'מה עושים כשנראה שהביקורת נכתבה על ידי מתחרה?',
          a: '<p>מדווחים עליה מתוך פרופיל העסק, ובינתיים עונים בקצרה שאין אצלכם רישום של הלקוח הזה ושתשמחו לדבר בטלפון. הקורא הבא רואה עסק שעונה בשקט, ולא עסק שנכנס לוויכוח.</p>',
        },
      ],
    },
  ],
}
