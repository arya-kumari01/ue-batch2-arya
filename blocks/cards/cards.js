import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    // Expand the grouped title/description cell to retain the existing card layout.
    if (li.children.length === 4
      && (li.lastElementChild.querySelector('a') || !li.lastElementChild.textContent.trim())) {
      const copy = li.children[2];
      const description = document.createElement('div');
      if (copy.children.length > 1) description.append(copy.lastElementChild);
      copy.after(description);
    }
    const linkCell = li.children[4];
    const labelCell = li.children[5];
    const featureLink = linkCell?.querySelector('a');
    const label = labelCell?.textContent.trim();
    if (featureLink && label) featureLink.textContent = label;
    if (labelCell) {
      if (featureLink) moveInstrumentation(labelCell, featureLink);
      labelCell.remove();
    }
    const bodyClasses = ['eyebrow', 'title', 'description'];
    let bodyIndex = 0;
    [...li.children].forEach((div, index) => {
      if (index === 4) {
        div.className = 'cards-card-body cards-card-link';
        div.querySelectorAll('a.button').forEach((link) => {
          link.classList.remove('button', 'primary', 'secondary', 'accent');
        });
      } else if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else {
        div.className = `cards-card-body cards-card-${bodyClasses[bodyIndex] || 'extra'}`;
        bodyIndex += 1;
      }
    });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
