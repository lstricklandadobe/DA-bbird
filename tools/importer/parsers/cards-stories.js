/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-stories. Base: cards (container block).
 * Source: https://www.astellas.com/en - Our Stories article cards
 * Model: card items with image (reference) + text (richtext)
 * Selectors: .cmp-teaser[id^="card-"]
 * Title: .cmp-teaser__title p (NOT [class*="title"] which matches image captions)
 * Description: .cmp-teaser__description p
 * Link: a[href] with .material-symbols-rounded spans stripped
 */
export default function parse(element, { document }) {
  const img = element.querySelector('img');
  const tags = Array.from(element.querySelectorAll('[class*="tag"] li, [class*="tag"] span'));
  const titleEl = element.querySelector('.cmp-teaser__title p');
  const ctaLink = element.querySelector('a[href]');

  // Build image cell with field hint
  const imgFrag = document.createDocumentFragment();
  imgFrag.appendChild(document.createComment(' field:image '));
  if (img) {
    imgFrag.appendChild(img.cloneNode(true));
  }

  // Build text cell with field hint
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));

  if (tags.length > 0) {
    const tagP = document.createElement('p');
    tagP.textContent = tags.map((t) => t.textContent.trim()).filter(Boolean).join(', ');
    textFrag.appendChild(tagP);
  }

  if (titleEl) {
    const h3 = document.createElement('h3');
    h3.textContent = titleEl.textContent.trim();
    textFrag.appendChild(h3);
  }

  if (ctaLink) {
    const cleanLink = ctaLink.cloneNode(true);
    cleanLink.querySelectorAll('.material-symbols-rounded, .notranslate').forEach((s) => s.remove());
    cleanLink.textContent = cleanLink.textContent.trim();
    const p = document.createElement('p');
    p.appendChild(cleanLink);
    textFrag.appendChild(p);
  }

  const cells = [[imgFrag, textFrag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-stories', cells });
  element.replaceWith(block);
}
