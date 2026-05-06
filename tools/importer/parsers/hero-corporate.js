/* eslint-disable */
/* global WebImporter */
/**
 * Parser for hero-corporate. Base: hero.
 * Source: https://www.astellas.com/en
 * Model fields: image (reference), imageAlt (collapsed), text (richtext)
 * The hero uses a Scene7 dynamic media video with a poster attribute as fallback image.
 */
export default function parse(element, { document }) {
  // Extract video poster image (Scene7 video player uses poster attribute)
  const video = element.querySelector('video[poster]');
  const posterUrl = video ? video.getAttribute('poster') : null;

  // Fallback: try any img in the hero
  const fallbackImg = element.querySelector('img');

  // Extract heading from first .cmp-text
  const heading = element.querySelector('h1');

  // Extract description - in a separate .cmp-text div from the heading
  const cmpTexts = element.querySelectorAll('.cmp-text');
  let description = null;
  cmpTexts.forEach((t) => {
    const p = t.querySelector('p');
    if (p && !t.querySelector('h1')) {
      description = p;
    }
  });

  // Extract CTA links - deduplicate by href
  const allLinks = Array.from(element.querySelectorAll('a[href]'));
  const seen = new Set();
  const uniqueLinks = allLinks.filter((a) => {
    const href = a.getAttribute('href');
    if (seen.has(href) || href === '#' || href.startsWith('javascript:')) return false;
    seen.add(href);
    return true;
  });

  // Build text content fragment with field hint
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  if (heading) textFrag.appendChild(heading.cloneNode(true));
  if (description) textFrag.appendChild(description.cloneNode(true));
  uniqueLinks.forEach((link) => {
    const cleanLink = link.cloneNode(true);
    cleanLink.querySelectorAll('.material-symbols-rounded, .notranslate').forEach((s) => s.remove());
    cleanLink.textContent = cleanLink.textContent.trim();
    const p = document.createElement('p');
    p.appendChild(cleanLink);
    textFrag.appendChild(p);
  });

  // Build cells: Row 1 = image, Row 2 = text
  const cells = [];

  // Row 1: image from video poster or fallback img
  const imgFrag = document.createDocumentFragment();
  imgFrag.appendChild(document.createComment(' field:image '));
  if (posterUrl) {
    const img = document.createElement('img');
    img.src = posterUrl;
    img.alt = 'Hero background';
    imgFrag.appendChild(img);
  } else if (fallbackImg) {
    imgFrag.appendChild(fallbackImg.cloneNode(true));
  }
  cells.push([imgFrag]);

  // Row 2: text content
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-corporate', cells });
  element.replaceWith(block);
}
