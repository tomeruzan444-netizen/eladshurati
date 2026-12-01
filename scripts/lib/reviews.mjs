/**
 * Google reviews on the home page: a rating badge in the hero, and a rail of
 * reviews right before the contact form, where a visitor decides whether to
 * write.
 *
 * Source: content/reviews.json, copied by Tomer from Elad's Google Business
 * Profile on 1.12.2026. Rules for that file, so it stays a record and not
 * marketing copy:
 *   - every review is quoted verbatim, name as it appears on Google;
 *   - only reviews Google showed in full. A review cut off at "… More" is not
 *     shown, because printing the visible half as if it were the whole is
 *     editing someone else's words;
 *   - no dates. Google shows "a year ago", which is relative to the day it was
 *     copied and would be wrong a month later;
 *   - rating and count are as of `capturedAt`. The count only grows, so a stale
 *     number understates rather than overstates. Update both together.
 *
 * Deliberately NO Review or AggregateRating schema. Google stopped showing
 * review stars for reviews a business publishes about itself on its own site
 * (LocalBusiness and Organization, September 2019), so the markup buys nothing
 * and reads as an attempt at stars. The reviews are for readers.
 *
 * The rail reuses the [data-rail] contract of the press strip and the
 * testimonial rail, so site.js drives it with no new code.
 */
import { esc } from './render.mjs'

const chev = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`

const star =
  '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"/></svg>'

/** Five stars, read once as text by a screen reader. */
const stars = (rating, cls = '') =>
  `<span class="stars${cls ? ` ${cls}` : ''}" role="img" aria-label="${esc(`דירוג ${rating} מתוך 5`)}">${star.repeat(5)}</span>`

/** The small proof line under the hero buttons. */
export function reviewBadge(data) {
  if (!data?.items?.length) return ''
  return `<a class="rbadge" href="#reviews">
                ${stars(data.rating)}
                <span class="rbadge__score">${esc(data.rating)}</span>
                <span class="rbadge__count">${esc(`${data.count} ביקורות בגוגל`)}</span>
              </a>`
}

export function reviews(data) {
  if (!data?.items?.length) return ''

  const cards = data.items
    .map(
      (r) => `<article class="rcard">
              <figure class="rcard__inner">
                ${stars(5, 'stars--sm')}
                <blockquote class="rcard__text"><p>${esc(r.text).replace(/\n/g, '<br>')}</p></blockquote>
                <figcaption class="rcard__by">
                  <span class="rcard__name">${esc(r.name)}</span>
                  <span class="rcard__src">ביקורת בגוגל</span>
                </figcaption>
              </figure>
            </article>`
    )
    .join('\n            ')

  return `
      <section class="section reviews" id="reviews" aria-labelledby="reviews-title">
        <div class="container">
          <div class="reviews__head reveal">
            <div class="sec-head">
              <span class="eyebrow">ביקורות בגוגל</span>
              <h2 id="reviews-title">מה לקוחות כתבו עליי בגוגל</h2>
              <p class="reviews__lead">${esc(
                'הביקורות מועתקות מילה במילה מהפרופיל העסקי שלי בגוגל, כמו שהלקוחות כתבו אותן.'
              )}</p>
            </div>
            <a class="rsum" href="${esc(data.profileUrl)}" target="_blank" rel="noopener">
              <span class="rsum__score">${esc(data.rating)}</span>
              ${stars(data.rating)}
              <span class="rsum__count">${esc(`${data.count} ביקורות בגוגל`)}</span>
              <span class="rsum__go">לכל הביקורות<span aria-hidden="true"> ←</span></span>
            </a>
          </div>

          <div class="trail reviews__rail" data-rail>
            <button type="button" class="trail__nav trail__nav--prev" data-rail-prev aria-label="הקודם" hidden>
              ${chev('m9 6 6 6-6 6')}
            </button>
            <div class="trail__track" data-rail-track tabindex="0" role="group" aria-label="ביקורות לקוחות מגוגל, ניתן לגלול לצדדים">
              ${cards}
            </div>
            <button type="button" class="trail__nav trail__nav--next" data-rail-next aria-label="הבא" hidden>
              ${chev('m15 6-6 6 6 6')}
            </button>
          </div>
        </div>
      </section>`
}
