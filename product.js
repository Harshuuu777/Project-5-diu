import { h, formatPrice, productImage, toast } from '../ui.js';
import { getProduct } from '../data.js';
import { addToCart } from '../store.js';

export function productView({ params }) {
  const p = getProduct(params.id);
  if (!p) return null;                       // router falls back to the 404 view
  return {
    title: p.name,
    node: h('div', {},
      h('a', { class: 'crumb', href: '#/products' }, '\u2190 Back to shop'),
      h('div', { class: 'detail' },
        h('img', { src: productImage(p), alt: p.name, width: 400, height: 300, decoding: 'async' }),
        h('div', {},
          h('span', { class: 'meta' }, p.category),
          h('h1', {}, p.name),
          h('p', { class: 'lead' }, p.blurb),
          h('p', { class: 'price' }, formatPrice(p.price)),
          h('ul', {}, p.features.map(f => h('li', {}, f))),
          h('button', { class: 'btn', type: 'button',
            onclick: () => { addToCart(p.id); toast('Added to cart'); } }, 'Add to cart'))))
  };
}
