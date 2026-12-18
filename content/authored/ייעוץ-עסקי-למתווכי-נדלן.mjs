/**
 * ייעוץ עסקי למתווכי נדל"ן - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 18.12.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy. One kind of quotation mark throughout (the straight ").
 *
 * Cannibalisation (section 10): no page on the site is about real-estate
 * brokers (grep for מתווכ found only the verb "מתווכח"). The two neighbours
 * hold other intents and are linked, not repeated: /תיווך-עסקים/ is about
 * buying and selling businesses, and /בניית-אתר-לחברת-נדלן/ owns the website of
 * a developer, its project pages and its two audiences. This page owns the
 * broker's business: a fee paid only at signing, open listings where several
 * offices work for one fee, exclusivity as the office's inventory, and holding
 * the commission.
 *
 * Experience anchor: how Elad starts with a broker, asking for the list of
 * properties worked on and what happened to each. There is NO broker client on
 * record (content/projects.json has none), so no client story is told and no
 * pattern is attributed to "most offices". content/drafts/ says what is missing.
 *
 * Regulation, verified 18.12.2026 against the primary texts on Hebrew
 * Wikisource: חוק המתווכים במקרקעין, התשנ"ו-1996, sections 9 and 14, and
 * תקנות המתווכים במקרקעין (פעולות שיווק), התשס"ה-2004, regulation 1.
 *   - fee only with a license, a signed written order, and being the effective
 *     cause of a binding agreement (14(א));
 *   - exclusivity approved by the client's signature on a separate document,
 *     with its period (9(ב));
 *   - for an apartment, when the seller is not acting in the course of
 *     business, at most six months from the order (9(ב1)(2)), and 30 days if no
 *     period was stated (9(ג));
 *   - exclusivity ends after a third of its period if the marketing actions
 *     were not performed (9(ב2)); at least two of the listed actions
 *     (regulation 1(א)), among them inviting at least five other brokers.
 * Deliberately NOT claimed: any commission rate or cap (the law sets none in
 * the sections read, and the rest was not read verbatim); the details a
 * written order must contain (set by 1997 regulations that were not read);
 * anything about broker licensing exams; anything about taxes. The page says
 * plainly that Elad is not a lawyer.
 *
 * Shape: a calendar strip, six month cells of an exclusivity period, the first
 * third marked as the window that decides it. Listed among the unused shapes
 * in .claude/skills/page-visual/reference.md. It draws the law, not data.
 *
 * Outbound links (3): /בניית-אתר-לחברת-נדלן/, /לידים-לעסק/,
 * /ייעוץ-עסקי-ליועצי-משכנתאות/. Inbound: /בניית-אתר-לחברת-נדלן/ (edited there,
 * authored) and /ייעוץ-עסקי-ליועצי-משכנתאות/ (blockInsert in
 * scripts/lib/corrections.mjs).
 *
 * Address: אתם.
 */
export default {
  path: '/ייעוץ-עסקי-למתווכי-נדלן/',
  published: '2026-12-18T12:00:00+02:00',
  modified: '2026-12-18T12:00:00+02:00',
  title: 'ייעוץ עסקי למתווכי נדל"ן | העמלה, הבלעדיות והשעות',
  description:
    'מתווך נדל"ן מקבל עמלה רק כשנחתם הסכם, וכל מה שלפני זה הוא סיכון. איך בונים משרד שמחזיק נכסים בבלעדיות, שומר על העמלה ולא עובד בחינם.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'כמה מהנכסים שלכם נמכרו דרך מישהו אחר?',
    text: 'נעבור יחד על הנכסים של חצי השנה האחרונה, ונראה איפה הלכו השעות ואיפה הלכה העמלה. השיחה הראשונה היא בלי עלות.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'ייעוץ עסקי למתווכי נדל"ן: המשרד חי מהנכסים שהוא מחזיק' },
    {
      type: 'richtext',
      html: '<p>ייעוץ עסקי למתווכי נדל"ן עוסק אצלי בשתי שאלות. מאיפה המשרד מקבל נכסים בבלעדיות, וכמה מהשעות שלו הולכות על עסקאות שבסוף לא משלמות. מתווך מקבל כסף ברגע אחד, כשנחתם הסכם מחייב. כל מה שקורה לפני זה, הסיורים בנכס והשיחות עם קונים, הוא עבודה על חשבון עסקה שאולי תיסגר. משרד שלא מודד את זה עובד קשה ומרוויח פחות ממה שהוא חושב.</p>',
    },
    {
      type: 'richtext',
      html: '<p>כשמתווך יושב איתי, אני לא מתחיל מהמודעות. אני מבקש את רשימת הנכסים שהוא עבד עליהם בחצי השנה האחרונה, ולידה עמודה אחת: מה קרה בסוף. נמכר דרכו, נמכר דרך משרד אחר, בעל הנכס התחרט, או שהנכס עדיין תקוע. הרשימה הזו מספרת על העסק יותר מכל דוח פרסום.</p>',
    },

    { type: 'heading', level: 2, text: 'עמלה אחת, והרבה מתווכים שעבדו בשבילה' },
    {
      type: 'richtext',
      html: '<p>חוק המתווכים במקרקעין קובע שלושה תנאים לדמי תיווך: רישיון, הזמנה בכתב שהלקוח חתם עליה, והיותכם הגורם היעיל שהביא להסכם מחייב. מכאן נובעים שני דברים עסקיים.</p><p>הראשון פשוט. סיור עם קונה שלא חתם על הזמנה הוא עבודה שהחוק לא מתגמל. החתימה באה לפני הסיור, גם כשהקונה ממהר.</p><p>השני כואב יותר. כשדירה מפורסמת בלי בלעדיות, כמה משרדים עובדים עליה במקביל. כולם מצלמים, מפרסמים ומסיירים, ורק אחד מהם יהיה הגורם היעיל. כל השאר עבדו בחינם. אני לא אומר לוותר על נכסים פתוחים. לפעמים הם הדרך להיכנס לרחוב חדש. אבל כדאי לספור שעות לעסקה שנסגרה, ולא לעסקה שטופלה, ולראות מה המספר הזה עושה לחודש שלכם.</p>',
    },

    { type: 'heading', level: 2, text: 'בעלי הנכסים הם המלאי, הקונים כבר מחפשים' },
    {
      type: 'richtext',
      html: '<p>קונים מגיעים לבד. הם גוללים באתרי הנדל"ן כל ערב, ומודעה טובה על נכס טוב תביא טלפונים. מה שחסר למשרד תיווך הוא הצד השני: בעלי נכסים שבוחרים בכם ונותנים לכם בלעדיות. ובכל זאת, את רוב תקציב השיווק מתווכים נוטים להוציא על הקונים.</p><p>הייתי הופך את הסדר. את הכלים שתיארתי בעמוד על <a href="/לידים-לעסק/">איך מביאים לידים לעסק</a> מכוונים אל מי שעומד למכור: נוכחות קבועה בשכונה, עסקאות שסגרתם ברחוב, והסבר ברור איך אתם קובעים מחיר ומה קורה בכל חודש של הבלעדיות. לאתר של המשרד יש בדיוק אותו פיצול בין שני קהלים, והוא דומה מאוד למה שכתבתי על <a href="/בניית-אתר-לחברת-נדלן/">אתר לחברת נדל"ן</a>.</p><p>ובצד הקונים, הסינון חשוב יותר מהכמות. קונה בלי אישור עקרוני למשכנתא הוא קונה שעוד לא מוכן, וסיור איתו הוא בעיקר שעה שלכם. קשר קבוע עם יועץ משכנתאות באזור חוסך לכם סיורים כאלה. גם הוא צריך את הקשר הזה, כמו שתיארתי בעמוד על <a href="/ייעוץ-עסקי-ליועצי-משכנתאות/">ייעוץ עסקי ליועצי משכנתאות</a>.</p><p>אני לא שמאי ולא אגיד לכם כמה שווה דירה ברחוב שלכם. את השוק המקומי אתם מכירים טוב ממני. מה שאני בודק הוא איך העסק שלכם מחזיק את הידע הזה, ואיך הוא הופך אותו לבלעדיות הבאה.</p>',
    },

    { type: 'heading', level: 2, text: 'שישה חודשים שמתחילים לרוץ בחתימה' },
    {
      type: 'richtext',
      html: '<p>בלעדיות היא הנכס החשוב ביותר של משרד תיווך, והחוק שם עליה מסגרת ברורה. היא צריכה חתימה של הלקוח על מסמך נפרד, עם התקופה. בדירה של מוכר פרטי התקופה היא עד שישה חודשים מיום ההזמנה, ובלי תקופה כתובה היא נגמרת אחרי 30 יום. בתקופה הזו המתווך חייב לבצע לפחות שתי פעולות שיווק מתוך רשימה שבתקנות. אם לא ביצע אותן עד תום שליש מהתקופה, הבלעדיות מסתיימת.</p>',
    },
    {
      type: 'figure',
      caption:
        'לפי סעיף 9 לחוק המתווכים במקרקעין ותקנות פעולות השיווק: בלעדיות על דירה, כשהמוכר אינו פועל במסגרת עסקו, נמשכת שישה חודשים לכל היותר מיום ההזמנה. אם עד תום שליש מהתקופה לא בוצעו פעולות השיווק הנדרשות, הבלעדיות מסתיימת.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 400" role="img" aria-labelledby="rb-strip-title rb-strip-desc">
  <title id="rb-strip-title">שישה חודשי בלעדיות על דירה, והשליש הראשון שבו היא נקבעת</title>
  <desc id="rb-strip-desc">רצועה של שישה חודשים ממוספרים, שרצה מימין לשמאל מהחתימה על מסמך הבלעדיות ועד סוף התקופה. החודשים הראשון והשני מודגשים בכתום, ומתחתם כתוב: פעולות שיווק. קו מקווקו אחרי החודש השני מסמן שליש מהתקופה, ומתחתיו כתוב שבלי שתי פעולות שיווק לפחות הבלעדיות פוקעת שם.</desc>

  <text class="diagram__eyebrow" x="610" y="44" text-anchor="start">בלעדיות על דירה</text>
  <text class="diagram__head" x="610" y="82" text-anchor="start">השליש הראשון קובע</text>
  <rect class="diagram__rule" x="544" y="94" width="66" height="5" rx="2.5"/>

  <text class="diagram__note" x="600" y="146" text-anchor="start">חודש 1: חתימה</text>
  <text class="diagram__note" x="66" y="146" text-anchor="end">חודש 6: סוף התקופה</text>

  <rect class="diagram__cell diagram__cell--best" x="516" y="162" width="84" height="66" rx="10"/>
  <rect class="diagram__cell diagram__cell--best" x="426" y="162" width="84" height="66" rx="10"/>
  <rect class="diagram__cell" x="336" y="162" width="84" height="66" rx="10"/>
  <rect class="diagram__cell" x="246" y="162" width="84" height="66" rx="10"/>
  <rect class="diagram__cell" x="156" y="162" width="84" height="66" rx="10"/>
  <rect class="diagram__cell" x="66" y="162" width="84" height="66" rx="10"/>

  <text class="diagram__step" x="558" y="202" text-anchor="middle">1</text>
  <text class="diagram__step" x="468" y="202" text-anchor="middle">2</text>
  <text class="diagram__step" x="378" y="202" text-anchor="middle">3</text>
  <text class="diagram__step" x="288" y="202" text-anchor="middle">4</text>
  <text class="diagram__step" x="198" y="202" text-anchor="middle">5</text>
  <text class="diagram__step" x="108" y="202" text-anchor="middle">6</text>

  <path class="diagram__axis" d="M598 244 V254 H428 V244" fill="none"/>
  <text class="diagram__note" x="513" y="282" text-anchor="middle">פעולות שיווק</text>

  <line class="diagram__axis" x1="423" y1="150" x2="423" y2="300" stroke-dasharray="6 6"/>
  <text class="diagram__step" x="423" y="334" text-anchor="middle">שליש מהתקופה</text>
  <text class="diagram__note" x="423" y="366" text-anchor="middle">בלי שתי פעולות שיווק לפחות, הבלעדיות פוקעת כאן</text>
</svg>`,
    },
    {
      type: 'richtext',
      html: '<p>מה שאני לוקח מזה כעסק: את תוכנית השיווק בונים ביום החתימה, ולא כשהנכס כבר יושב. כותבים ביומן מה קורה בכל שבוע, ומראים לבעל הנכס את הרשימה מראש. מעדכנים אותו בקביעות במה שנעשה, גם כשאין עדיין קונה. העדכון הזה מגן על הבלעדיות. הוא גם מה שבעל הנכס יספר לשכן שלו, כשהשכן ירצה למכור.</p><p>את הטפסים עצמם כדאי לבדוק עם עורך דין שמתמחה בתחום, זה לא המקצוע שלי. אבל לוח זמנים מסודר הוא עבודה עסקית, והוא שלכם.</p>',
    },

    { type: 'heading', level: 2, text: 'כשבעל הנכס מבקש להוריד בעמלה' },
    {
      type: 'richtext',
      html: '<p>החוק לא קובע גובה עמלה, ולכן היא תמיד פתוחה למשא ומתן. השיחה עליה מגיעה בדרך כלל ברגע הכי פחות נוח, כשבעל הנכס כבר מדבר עם עוד שני משרדים.</p><p>מתווך שמגיע לפגישה עם תוכנית שיווק כתובה, עם תאריכים, מוכר משהו שאפשר לראות. מתווך שמגיע רק עם מחיר, מוכר את המחיר, ושם תמיד יהיה מישהו זול יותר. אם אתם מוותרים על חלק מהעמלה, קבלו בתמורה משהו שעוזר לכם למכור: בלעדיות במקום נכס פתוח, או גישה נוחה לסיורים. ויתור בלי תמורה מספר לכל הרחוב כמה העמלה שלכם גמישה.</p><p>אם רוב הנכסים שעבדתם עליהם השנה נמכרו בסוף דרך משרד אחר, אתם משקיעים את השעות בצד הלא נכון של העסקה.</p>',
    },

    { type: 'heading', level: 2, text: 'שאלות שמתווכים שואלים' },
    {
      type: 'faq',
      items: [
        {
          q: 'כדאי בכלל לקחת נכס בלי בלעדיות?',
          a: '<p>לפעמים כן, למשל כשנכנסים לשכונה שאין לכם בה עדיין שם. קובעים מראש כמה שעות מוכנים לתת לנכס כזה, ומחתימים כל קונה על הזמנה לפני סיור. נכס פתוח שבולע יותר שעות מנכס בבלעדיות הוא סימן לעצור.</p>',
        },
        {
          q: 'לעבוד כמתווך עצמאי או להצטרף לרשת תיווך?',
          a: '<p>רשת נותנת שם מוכר, מערכות ונכסים משותפים, ותמורתם משלמים מחלק מההכנסה ומוותרים על חלק מהשליטה. מה שמכריע אצלי הוא מי מביא את הנכסים. אם בעלי נכסים כבר פונים אליכם בזכות השם שלכם, השם של הרשת שווה לכם פחות.</p>',
        },
        {
          q: 'איך משתפים פעולה עם משרד אחר בלי לריב על העמלה?',
          a: '<p>סוגרים בכתב את חלוקת העמלה לפני הסיור הראשון, ולא אחרי שיש קונה. שיתוף פעולה עם מתווכים אחרים הוא גם אחת מפעולות השיווק שהתקנות מונות, כך שהוא יכול לשרת את הבלעדיות שלכם.</p>',
        },
        {
          q: 'קונה מבקש לראות עוד ועוד נכסים. מתי עוצרים?',
          a: '<p>לפני הסיור השלישי עושים שיחה מסודרת: מה התקציב, האם יש אישור עקרוני למשכנתא, ומתי הוא צריך לעבור. קונה שלא יודע לענות עדיין לומד את השוק. אפשר לעזור לו בטלפון, ולשמור את הסיורים למי שמוכן לקנות.</p>',
        },
      ],
    },
  ],
}
