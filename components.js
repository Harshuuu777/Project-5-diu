import { h, formatPrice, productImage, toast } from '../ui.js';
import { addToCart } from '../store.js';

export function productCard(p) {
  return h('li', { class: 'card' },
    h('a', { href: `#/product/${p.id}`, 'aria-label': p.name },
      h('img', { src: productImage(p), alt: '', width: 400, height: 300, loading: 'lazy', decoding: 'async' })),
    h('div', { class: 'body' },
      h('span', { class: 'meta' }, p.category),
      h('h3', {}, h('a', { href: `#/product/${p.id}` }, p.name)),
      h('div', { class: 'actions' },
        h('span', { class: 'price' }, formatPrice(p.price)),
        h('button', { class: 'btn small', type: 'button', onclick: () => { addToCart(p.id); toast(`${p.name} added to cart`); } }, 'Add to cart'))));
}
