const PARTS = [
  'hero-image',
  'hero-eyebrow',
  'hero-title',
  'hero-description',
  'hero-cta-primary',
  'hero-cta-secondary',
];

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  [...block.children].forEach((row, index) => {
    if (PARTS[index]) row.classList.add(PARTS[index]);
  });
}
