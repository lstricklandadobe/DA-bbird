/* eslint-disable */
/* global WebImporter */
/**
 * Parser for teaser-announcement. Base: teaser.
 * Source: https://www.astellas.com/en - Financial Results card
 * Model fields: image (reference), text (richtext)
 * Selector: #card-fe7e6c4047
 * Title: .cmp-teaser__title p
 * Description: .cmp-teaser__description p
 */
export default function parse(element, { document }) {
  const img = element.querySelector('img');
  const titleEl = element.querySelector('.cmp-teaser__title p');
  const descEl = element.querySelector('.cmp-teaser__description p');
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

  const block = WebImporter.Blocks.createBlock(document, { name: 'teaser-announcement', cells });
  element.replaceWith(block);
}
