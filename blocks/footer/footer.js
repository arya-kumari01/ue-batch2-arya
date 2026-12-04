import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // content is flat: [title, text] pairs followed by a copyright line
  const content = footer.querySelector('.default-content-wrapper') || footer.firstElementChild;
  const items = [...(content?.children || [])];
  if (items.length >= 3) {
    const copyright = items[items.length - 1].tagName === 'P' ? items.pop() : null;
    const columns = document.createElement('div');
    columns.className = 'footer-columns';
    for (let i = 0; i < items.length; i += 2) {
      const col = document.createElement('div');
      col.className = i === 0 ? 'footer-col footer-brand' : 'footer-col footer-links';
      const [title, text] = [items[i], items[i + 1]];
      col.append(title);
      if (text && i > 0 && text.querySelector('br')) {
        const ul = document.createElement('ul');
        text.innerHTML.split(/<br\s*\/?>/i).forEach((html) => {
          const li = document.createElement('li');
          li.innerHTML = html.trim();
          ul.append(li);
        });
        col.append(ul);
      } else if (text) col.append(text);
      columns.append(col);
    }
    content.replaceChildren(columns);
    if (copyright) {
      copyright.className = 'footer-copyright';
      content.append(copyright);
    }
  }

  block.append(footer);
}
