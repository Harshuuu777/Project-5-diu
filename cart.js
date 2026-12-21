import { h, formatPrice, productImage } from '../ui.js';
import { getItems, getTotal, setQty, removeFromCart, subscribe } from '../store.js';

export function cartView() {
  const root = h('div', {});
  const status = h('p', { class: 'meta', role: 'status' });

  function render() {
    const lines = getItems();
    if (!lines.length) {
      root.replaceChildren(h('h1', {}, 'Your cart'),
        h('p', { class: 'empty' }, 'Your cart is empty.'),
        h('a', { class: 'btn', href: '#/products' }, 'Start shopping'));
      return;
    }
    root.replaceChildren(
      h('h1', {}, 'Your cart'),
      ...lines.map(({ product: p, qty }) =>
        h('div', { class: 'cart-line' },
          h('img', { src: productImage(p), alt: '', width: 72, height: 72 }),
          h('div', {},
            h('a', { href: `#/product/${p.id}` }, p.name),
            h('div', { class: 'qty' },
              h('button', { type: 'button', 'aria-label': `Decrease quantity of ${p.name}`, onclick: () => setQty(p.id, qty - 1) }, '\u2212'),
              h('span', {}, String(qty)),
              h('button', { type: 'button', 'aria-label': `Increase quantity of ${p.name}`, onclick: () => setQty(p.id, qty + 1) }, '+'),
              h('button', { class: 'link', type: 'button', onclick: () => removeFromCart(p.id) }, 'Remove'))),
          h('strong', {}, formatPrice(p.price * qty)))),
      h('div', { class: 'summary' }, h('span', {}, 'Total'), h('span', {}, formatPrice(getTotal()))),
      h('button', { class: 'btn', type: 'button',
        onclick: () => { status.textContent = 'This is a demo store, so checkout is not connected to payments.'; } }, 'Checkout'),
      status);
  }

  render();
  // Re-render on cart changes while this view is on screen.
  const unsubscribe = subscribe(() => {
    if (!root.isConnected) return unsubscribe();
    render();
  });
  return { title: 'Cart', node: root };
}
