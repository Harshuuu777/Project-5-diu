// Product data (in a real app this would come from an API).
export const products = [
  { id: 'aero-headphones', name: 'Aero Wireless Headphones', category: 'Audio', price: 4999, color: '#5b3df5', featured: true,
    blurb: 'Over-ear headphones with 30-hour battery life.', features: ['Active noise reduction', '30-hour battery', 'USB-C fast charge'] },
  { id: 'pocket-speaker', name: 'Pocket Bluetooth Speaker', category: 'Audio', price: 1899, color: '#0f9d8a', featured: true,
    blurb: 'Palm-sized speaker with surprisingly full sound.', features: ['IPX6 water resistant', '12-hour playback', 'Built-in microphone'] },
  { id: 'buds-lite', name: 'Buds Lite Earphones', category: 'Audio', price: 1299, color: '#e0663c', featured: false,
    blurb: 'Light true-wireless earbuds for everyday use.', features: ['5 hours per charge', 'Touch controls', 'Three ear-tip sizes'] },
  { id: 'studio-mic', name: 'Studio USB Microphone', category: 'Audio', price: 3499, color: '#2f6fed', featured: false,
    blurb: 'Plug-and-play microphone for calls and recording.', features: ['Cardioid pickup', 'Mute button', 'Desk stand included'] },

  { id: 'pulse-watch', name: 'Pulse Smartwatch', category: 'Wearables', price: 5999, color: '#d6336c', featured: true,
    blurb: 'Tracks steps, sleep and heart rate for a week per charge.', features: ['AMOLED display', '7-day battery', 'Sleep tracking'] },
  { id: 'band-fit', name: 'Band Fit Tracker', category: 'Wearables', price: 1999, color: '#37a169', featured: false,
    blurb: 'Slim fitness band with 14 workout modes.', features: ['14 sport modes', 'Water resistant', 'Phone notifications'] },
  { id: 'ring-light', name: 'Halo Ring Light', category: 'Wearables', price: 1599, color: '#a64ac9', featured: false,
    blurb: 'Clip-on ring light that makes video calls look better.', features: ['3 colour temperatures', 'Rechargeable', 'Clip fits phones and laptops'] },

  { id: 'steel-bottle', name: 'Steel Insulated Bottle', category: 'Home', price: 799, color: '#1c7ed6', featured: true,
    blurb: 'Keeps drinks cold for 24 hours or hot for 12.', features: ['750 ml', 'Leak-proof lid', 'BPA free'] },
  { id: 'desk-lamp', name: 'Arc LED Desk Lamp', category: 'Home', price: 1499, color: '#f08c00', featured: false,
    blurb: 'Dimmable lamp with a flexible arm.', features: ['5 brightness levels', 'Eye-care light', 'Touch control'] },
  { id: 'plant-pot', name: 'Ceramic Plant Pot', category: 'Home', price: 549, color: '#74a30a', featured: false,
    blurb: 'Glazed pot with drainage tray, sized for small plants.', features: ['15 cm wide', 'Drainage hole', 'Matching tray'] },

  { id: 'laptop-sleeve', name: 'Slim Laptop Sleeve', category: 'Accessories', price: 899, color: '#495b83', featured: false,
    blurb: 'Padded sleeve that fits 13 to 14 inch laptops.', features: ['Water-repellent fabric', 'Soft lining', 'Front pocket'] },
  { id: 'power-bank', name: 'Volt 10000 Power Bank', category: 'Accessories', price: 1399, color: '#c2255c', featured: true,
    blurb: 'Pocket power bank with fast charging.', features: ['10,000 mAh', '20 W USB-C', 'Charges two devices'] }
];

export const categories = [...new Set(products.map(p => p.category))];
export const getProduct = id => products.find(p => p.id === id);
