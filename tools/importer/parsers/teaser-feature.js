/* eslint-disable */
/* global WebImporter */
/**
 * Parser for teaser-feature. Base: teaser.
 * Source: https://www.astellas.com/en - Medicines/R&D feature cards
 * Model fields: image (reference), text (richtext)
 * Selector: .cmp-teaser-content-block
 */
export default function parse(element, { document }) {
  const parentCard = element.closest('.cmp-card-small') || element.parentElement;
  const img = parentCard ? parentCard.querySelector('img') : element.querySelector('img');
  const titleEl = element.querySelector('[class*="teaser-content--title"] p, [class*="title"] p');
  const descEl = element.querySelector('[class*="teaser-content--description"] p, [class*="description"] p');
  const ctaLink = element.querySelector('a[href]');

  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));

  if (titleEl) {
    const h2 = document.createElement('h2');
    h2.textContent = titleEl.textContent.trim();
    textFrag.appendChild(h2);
  }
  if (descEl) {
    const p = document.createElement('p');
    p.textContent = descEl.textContent.trim();
    textFrag.appendChild(p);
  }
  if (ctaLink) {
    const cleanLink = ctaLink.cloneNode(true);
    cleanLink.querySelectorAll('.material-symbols-rounded, .notranslate').forEach((s) => s.remove());
    cleanLink.textContent = cleanLink.textContent.trim();
    const p = document.createElement('p');
    p.appendChild(cleanLink);
    textFrag.appendChild(p);
  }

  const cells = [];
  if (img) {
    const imgFrag = document.createDocumentFragment();
    imgFrag.appendChild(document.createComment(' field:image '));
    imgFrag.appendChild(img.cloneNode(true));
    cells.push([imgFrag]);
  } else {
    cells.push(['']);
  }
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'teaser-feature', cells });
  element.replaceWith(block);
}
