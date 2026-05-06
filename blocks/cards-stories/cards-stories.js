import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.querySelector('picture') || div.querySelector('img')) {
        div.className = 'cards-stories-card-image';
      } else {
        div.className = 'cards-stories-card-body';
      }
    });

    // Split comma-separated tags into individual pill spans
    // and move them out of body to sit below the image
    const body = li.querySelector('.cards-stories-card-body');
    if (body) {
      const tagP = body.querySelector(':scope > p:first-child');
      if (tagP && !tagP.querySelector('picture') && !tagP.querySelector('img')
        && !tagP.classList.contains('button-container')) {
        const text = tagP.textContent.trim();
        if (text) {
          const tagsContainer = document.createElement('div');
          tagsContainer.className = 'cards-stories-tags';
          const parts = text.includes(',') ? text.split(',') : [text];
          parts.forEach((tag) => {
            const trimmed = tag.trim();
            if (trimmed) {
              const span = document.createElement('span');
              span.className = 'cards-stories-tag';
              span.textContent = trimmed;
              tagsContainer.append(span);
            }
          });
          tagP.remove();
          // Insert tags after image div, before body
          const imageDiv = li.querySelector('.cards-stories-card-image');
          if (imageDiv) {
            imageDiv.after(tagsContainer);
          } else {
            li.prepend(tagsContainer);
          }
        }
      }
    }

    ul.append(li);
  });
  ul.querySelectorAll('img').forEach((img) => {
    if (img.closest('picture')) return;
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    img.replaceWith(optimizedPic);
  });
  block.textContent = '';
  block.append(ul);
}
