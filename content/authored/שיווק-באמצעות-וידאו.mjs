/**
 * שיווק באמצעות וידאו - written for the site, not migrated from WordPress.
 *
 * Written to docs/content-guide.md, requested by Tomer on 11.12.2026. The
 * "כללים לעמודים חדשים" section governs, and section 4א was checked against
 * the finished copy: no spaced hyphen, no em dash, no "זה לא X, זה Y", no
 * heading opening on a number, no announce-before-content, none of the listed
 * words. One kind of apostrophe throughout (the straight ').
 *
 * Cannibalisation (section 10): no page on the site is about video. The
 * closest is /שיווק-באינסטגרם/ (business profile, content, hashtags,
 * collaborations), which never mentions video or reels; it gets a link from
 * here and gives one back. "וידאו" elsewhere is a passing word in a list
 * (/בניית-אסטרטגיה-שיווקית/, /ייעוץ-עסקי-לקבלן-שיפוצים/) or a video call.
 *
 * The argument: for a business that sells a service, video is how a customer
 * meets the owner before calling. The video that does it best is also the
 * cheapest: the owner answering one question customers already ask. So the
 * topics come from the phone and WhatsApp, the work is batched into one
 * recording morning, and one answer is used in several places, not only the
 * feed.
 *
 * Experience anchor: Elad's own channel ("אלעד שורתי 360"). Every video shown
 * on the site answers one question a business owner asks (content/videos.json),
 * and /לידים-לעסק/ already says, in his words, that he made a series of
 * how-to videos on YouTube. The page claims only that this is how he works and
 * what the videos are for. It does NOT claim any result from them: no
 * enquiries, no views, no client who came through a video.
 *
 * Deliberately not claimed: any statistic about video (watch rates, share of
 * traffic, conversion lift, "second largest search engine"), any platform
 * length limit or algorithm rule, any price for equipment or production.
 * "Many people watch without sound" is stated as an observation with no
 * number on it. The AI answer states the limitation, per the guide.
 *
 * Shape: a fit matrix, four video types against five places a video can live.
 * Not on the list of shapes taken: the lawyers quadrant plots two continuous
 * axes, the psychologists grid is a week of time slots. Here both axes are
 * categories and each cell is a yes or no. The fits are Elad's recommendation,
 * not measured data, and the caption says so.
 *
 * Outbound links (4): /בניית-אתרים/, /שיווק-באינסטגרם/, /שיווק-ממומן/,
 * /לידים-לעסק/. Inbound: /שיווק-באינסטגרם/ and /לידים-לעסק/, through
 * blockInserts in scripts/lib/corrections.mjs.
 *
 * Address: אתם.
 */
export default {
  path: '/שיווק-באמצעות-וידאו/',
  published: '2026-12-11T10:00:00+02:00',
  modified: '2026-12-11T10:00:00+02:00',
  title: 'שיווק באמצעות וידאו לעסק | איזה סרטון, איפה ומאיפה מתחילים',
  description:
    'שיווק באמצעות וידאו לעסק שמוכר שירות: איזה סרטון לצלם קודם, מאיפה מביאים נושאים, איפה כל סרטון עובד, ומה מודדים במקום צפיות.',
  // JPEG on purpose: X's cards do not render WebP.
  image: 'https://elad-digital.co.il/wp-content/uploads/2025/01/%D7%90%D7%9C%D7%A2%D7%93.jpg',
  cta: {
    title: 'אילו סרטונים כבר מחכים בטלפון שלכם?',
    text: 'בשיחה אחת נעבור על השאלות שלקוחות שואלים אתכם, ונבחר את הראשונות לצלם. תצאו ממנה עם רשימה מוכנה לבוקר הצילום הראשון.',
  },
  blocks: [
    { type: 'heading', level: 1, text: 'שיווק באמצעות וידאו: הלקוח פוגש אתכם לפני השיחה הראשונה' },
    {
      type: 'richtext',
      html: '<p>שיווק באמצעות וידאו, בעסק שמוכר שירות, הוא הדרך לתת ללקוח לפגוש אתכם לפני שהוא מרים טלפון. הוא שומע איך אתם מדברים ואיך אתם מסבירים, ומחליט אם הוא סומך עליכם. הסרטון שעושה את זה הכי טוב הוא גם הפשוט ביותר: אתם, מול המצלמה, עונים על שאלה אחת שלקוחות שואלים אתכם כל שבוע. בשביל זה לא צריך צוות הפקה, רק טלפון, חדר שקט ורשימת השאלות שלקוחות כבר שואלים.</p>',
    },
    {
      type: 'richtext',
      html: '<p>ככה אני עובד עם הסרטונים שלי: כל סרטון בערוץ עונה על שאלה אחת שבעלי עסקים שואלים אותי, למשל מה עושים עד שההמלצות מפה לאוזן מתחילות להגיע. המטרה פשוטה: מי שפונה אליי אחרי כמה סרטונים כבר יודע איך אני חושב, ונשאר רק לבדוק אם זה מתאים לעסק שלו.</p>',
    },

    { type: 'heading', level: 2, text: 'איזה סרטון לצלם קודם' },
    {
      type: 'richtext',
      html: '<p>אצל עסקים קטנים אני פוגש ארבעה סוגים של סרטונים. הם לא שווים באותה מידה כשמתחילים:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'סרטון תשובה, שבו אתם עונים על שאלה אחת של לקוחות, קצר ולעניין.',
        'הצצה לעבודה: איך נראה התהליך, מה קורה מאחורי הקלעים, לפני ואחרי.',
        'לקוח מספר, במילים שלו, מה השתנה אצלו אחרי העבודה איתכם.',
        'סרטון תדמית, הפקה מסודרת על העסק עם צילום מקצועי ומוזיקה.',
      ],
    },
    {
      type: 'richtext',
      html: '<p>אני ממליץ להתחיל בסרטוני תשובה, כי אפשר לצלם אותם לבד וכל אחד מהם עומד בפני עצמו. אני לא מאמין בסרטון תדמית כצעד ראשון. הוא יקר, והוא מדבר על העסק במקום על הבעיה של הלקוח. אחרי שהוא עולה לעמוד הבית, בדרך כלל אין לו לאן ללכת.</p>',
    },
    {
      type: 'figure',
      caption:
        'איפה כל סוג סרטון עובד, לפי ההמלצה שלי. כתום: סרטון התשובה, היחיד שמתאים לכל חמשת המקומות. סגול: מתאים. אפור: לא המקום שלו. זו המלצה מקצועית, לא נתונים שנמדדו.',
      html: `<svg class="diagram__svg" viewBox="0 0 640 450" role="img" aria-labelledby="vid-fit-title vid-fit-desc">
  <title id="vid-fit-title">סרטון התשובה הוא סוג הסרטון היחיד שמתאים לכל המקומות שבהם סרטון עובד</title>
  <desc id="vid-fit-desc">טבלה של ארבעה סוגי סרטונים מול חמישה מקומות: עמוד באתר, תשובה בוואטסאפ, יוטיוב, פיד ברשתות ומודעה ממומנת. סרטון תשובה מתאים לכל החמישה. הצצה לעבודה מתאימה לאתר, לפיד ולמודעה. לקוח מספר מתאים לאתר, לוואטסאפ, לפיד ולמודעה. סרטון תדמית מתאים לאתר ולמודעה בלבד.</desc>

  <text class="diagram__eyebrow" x="610" y="40" text-anchor="start">איפה כל סרטון עובד</text>
  <text class="diagram__head" x="610" y="76" text-anchor="start">סוג הסרטון מול המקום</text>
  <rect class="diagram__rule" x="544" y="88" width="66" height="5" rx="2.5"/>

  <text class="diagram__note" x="395" y="146" text-anchor="middle">אתר</text>
  <text class="diagram__note" x="315" y="146" text-anchor="middle">וואטסאפ</text>
  <text class="diagram__note" x="235" y="146" text-anchor="middle">יוטיוב</text>
  <text class="diagram__note" x="155" y="146" text-anchor="middle">פיד</text>
  <text class="diagram__note" x="75" y="146" text-anchor="middle">מודעה</text>

  <text class="diagram__head" x="610" y="197" text-anchor="start">סרטון תשובה</text>
  <rect class="diagram__cell diagram__cell--best" x="362" y="164" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--best" x="282" y="164" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--best" x="202" y="164" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--best" x="122" y="164" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--best" x="42" y="164" width="66" height="52" rx="10"/>
  <polyline class="diagram__icon diagram__icon--alert" points="385,190 392,197 406,183"/>
  <polyline class="diagram__icon diagram__icon--alert" points="305,190 312,197 326,183"/>
  <polyline class="diagram__icon diagram__icon--alert" points="225,190 232,197 246,183"/>
  <polyline class="diagram__icon diagram__icon--alert" points="145,190 152,197 166,183"/>
  <polyline class="diagram__icon diagram__icon--alert" points="65,190 72,197 86,183"/>

  <text class="diagram__head" x="610" y="263" text-anchor="start">הצצה לעבודה</text>
  <rect class="diagram__cell" x="362" y="230" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="282" y="230" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="202" y="230" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="122" y="230" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="42" y="230" width="66" height="52" rx="10"/>
  <polyline class="diagram__icon" points="385,256 392,263 406,249"/>
  <polyline class="diagram__icon" points="145,256 152,263 166,249"/>
  <polyline class="diagram__icon" points="65,256 72,263 86,249"/>

  <text class="diagram__head" x="610" y="329" text-anchor="start">לקוח מספר</text>
  <rect class="diagram__cell" x="362" y="296" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="282" y="296" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="202" y="296" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="122" y="296" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="42" y="296" width="66" height="52" rx="10"/>
  <polyline class="diagram__icon" points="385,322 392,329 406,315"/>
  <polyline class="diagram__icon" points="305,322 312,329 326,315"/>
  <polyline class="diagram__icon" points="145,322 152,329 166,315"/>
  <polyline class="diagram__icon" points="65,322 72,329 86,315"/>

  <text class="diagram__head" x="610" y="395" text-anchor="start">סרטון תדמית</text>
  <rect class="diagram__cell" x="362" y="362" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="282" y="362" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="202" y="362" width="66" height="52" rx="10"/>
  <rect class="diagram__cell diagram__cell--off" x="122" y="362" width="66" height="52" rx="10"/>
  <rect class="diagram__cell" x="42" y="362" width="66" height="52" rx="10"/>
  <polyline class="diagram__icon" points="385,388 392,395 406,381"/>
  <polyline class="diagram__icon" points="65,388 72,395 86,381"/>
</svg>`,
    },

    { type: 'heading', level: 2, text: 'מאיפה מביאים נושאים לסרטונים' },
    {
      type: 'richtext',
      html: '<p>הנושאים כבר אצלכם, בטלפון ובוואטסאפ. כל שאלה שחוזרת בשיחות עם לקוחות היא סרטון: כמה זה עולה, כמה זמן זה לוקח, מה קורה אם משהו משתבש, ולמה אתם ולא מישהו זול יותר.</p><p>פתחו קובץ, ובמשך שבועיים רשמו כל שאלה שלקוח שואל, במילים שלו ולא בניסוח שלכם. הניסוח של הלקוח הוא גם מה שהוא מקליד בחיפוש, ולכן הוא הכותרת של הסרטון.</p><p>השאלה שהכי לא נעים לכם לענות עליה, בדרך כלל המחיר, היא דווקא זו ששווה סרטון ראשון. מי שעונה עליה בגלוי מסנן מראש את מי שלא מתאים, וחוסך לעצמו שיחות שלא היו מגיעות לשום מקום.</p>',
    },

    { type: 'heading', level: 2, text: 'בוקר צילום אחד במקום סרטון כל יום' },
    {
      type: 'richtext',
      html: '<p>מה שהורג את רוב הניסיונות הוא הקצב: בעל עסק מחליט לצלם כל יום, מחזיק שבוע ונעלם. אני ממליץ על בוקר צילום אחד בחודש. מכינים מראש רשימת שאלות, מצלמים תשובה אחרי תשובה, ומפרסמים לאורך החודש.</p><p>הציוד פשוט: הטלפון שכבר יש לכם, מיקרופון קטן שמתחבר אליו, ואור מחלון שמולכם. צופה יסלח על תמונה בינונית אבל לא על סאונד שקשה לשמוע, ולכן אני תמיד משקיע קודם במיקרופון.</p><p>ואם המצלמה באמת לא בשבילכם, זה בסדר, כי לא כל בעל עסק צריך להיות הפנים של השיווק שלו. אפשר להתחיל מהצצה לעבודה, שבה הידיים והתוצאה מדברות, או מלקוח שמספר. גם חברת הפקה היא לגיטימית, אבל בשלב מאוחר יותר: כשיש לכם סרטונים שכבר עובדים ואתם רוצים לשים עליהם תקציב. לפני כן היא בעיקר מייקרת את הניסוי.</p>',
    },

    { type: 'heading', level: 2, text: 'איפה הסרטון עובד, חוץ מהפיד' },
    {
      type: 'richtext',
      html: '<p>רוב בעלי העסקים מעלים סרטון לרשתות ושוכחים אותו אחרי יומיים. סרטון תשובה טוב צריך לחיות בכמה מקומות במקביל:</p>',
    },
    {
      type: 'list',
      ordered: false,
      items: [
        'בעמוד השירות באתר, ליד השאלה שהוא עונה עליה. <a href="/בניית-אתרים/">אתר שבנוי סביב השירותים שלכם</a> נותן לכל סרטון בית קבוע.',
        'בתשובה הראשונה לפנייה בוואטסאפ, עוד לפני שיחת הטלפון.',
        'ביוטיוב, עם הכותרת שהלקוח היה מקליד בחיפוש.',
        'בפיד ובסטורי, כחלק מ<a href="/שיווק-באינסטגרם/">שיווק באינסטגרם</a> ובשאר הרשתות.',
        'במודעה, אחרי שהוא הוכיח את עצמו בלי תקציב. סרטון שעבד אורגנית הוא נקודת פתיחה טובה ל<a href="/שיווק-ממומן/">שיווק ממומן</a>.',
      ],
    },

    { type: 'heading', level: 2, text: 'מה מודדים במקום צפיות' },
    {
      type: 'richtext',
      html: '<p>צפיות הן המספר הכי קל לראות והכי פחות שימושי. סרטון עם מעט צפיות שהביא כמה פניות טובות עדיף על סרטון שהתפשט ולא הביא אף אחת.</p><p>אני בודק שני דברים, והראשון הוא כמה זמן אנשים נשארים בסרטון. אם רובם עוזבים בשניות הראשונות, הפתיחה לא עונה על מה שהכותרת הבטיחה. השני הוא אם מי שפונה מזכיר סרטון. שאלה אחת בשיחת ההיכרות, "איך הגעתם אליי?", מספיקה כדי לדעת אילו נושאים מביאים <a href="/לידים-לעסק/">לידים לעסק</a> ואילו מביאים רק צפיות.</p><p>אם לקוחות שואלים אתכם את אותן שאלות שוב ושוב בטלפון, יש לכם כבר רשימת סרטונים. מה שחסר הוא בוקר אחד שבו עונים עליהן מול מצלמה.</p>',
    },

    { type: 'heading', level: 2, text: 'שאלות ותשובות' },
    {
      type: 'faq',
      items: [
        {
          q: 'כמה ארוך צריך להיות סרטון שיווקי לעסק?',
          a: '<p>ארוך בדיוק כמו התשובה: שאלה פשוטה מקבלת תשובה קצרה, ושאלה כמו "איך מתמחרים שיפוץ" צריכה יותר זמן. מה שחשוב באמת הוא שהשניות הראשונות יענו על מה שהכותרת הבטיחה.</p>',
        },
        {
          q: 'צריך כתוביות לסרטונים?',
          a: '<p>כן, כי הרבה אנשים צופים בלי סאונד, באוטובוס או בעבודה. רוב אפליקציות העריכה בטלפון מייצרות כתוביות לבד, ונשאר רק לעבור עליהן ולתקן את הטעויות בעברית.</p>',
        },
        {
          q: 'אפשר להשתמש בבינה מלאכותית בסרטונים לעסק?',
          a: '<p>לרשימת השאלות, לכתוביות ולחיתוך, כן. אני לא ממליץ על אווטאר שמדבר במקומכם. כל הערך של סרטון תשובה הוא שהלקוח פוגש אתכם, ודמות שנוצרה במחשב מוותרת בדיוק על זה. היא גם עלולה להטעות את הלקוח לגבי מי עומד מולו.</p>',
        },
        {
          q: 'כל כמה זמן צריך לפרסם סרטון?',
          a: '<p>בקצב שתוכלו להחזיק שנה. סרטון בשבוע לאורך זמן עדיף על שבוע של סרטון כל יום ואחריו חודשיים של שקט. בוקר צילום חודשי הוא מה שמאפשר את הקצב הזה.</p>',
        },
        {
          q: 'וידאו מתאים גם לעסק שמוכר לעסקים אחרים?',
          a: '<p>כן, ואולי במיוחד. בעסקה בין עסקים יש בדרך כלל כמה אנשים שמחליטים, ולא כולם מגיעים לפגישה. סרטון קצר ששולחים אחרי הפגישה עונה גם לאלה שלא היו בחדר.</p>',
        },
      ],
    },
  ],
}
