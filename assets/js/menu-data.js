/* ===== Menu data. SAMPLE ONLY: nothing here comes from Highway. Replace with the real menu, then set isSample:false.
   Prices are in UGX (whole numbers) and are NOT shown until pricesConfirmed:true.
   id: letters, numbers, - or _ . cat must match a category id. featured:true puts an item in "Made to Be Savoured" (first 4 are used).
   available:false shows "Unavailable today". Invalid or duplicate items are skipped (see the browser console). ===== */
window.MENU = {
  isSample: true,
  pricesConfirmed: false,
  categories: [
    { id: 'breakfast', name: 'Breakfast' }, { id: 'local', name: 'Local Cuisine' }, { id: 'grills', name: 'Grills & Muchomo' },
    { id: 'chicken', name: 'Chicken' }, { id: 'fish', name: 'Fish & Seafood' }, { id: 'pizza', name: 'Pizza & Burgers' },
    { id: 'snacks', name: 'Snacks' }, { id: 'drinks', name: 'Drinks' }
  ],
  items: [
    { id: 'br1', cat: 'breakfast', name: 'Breakfast plate', desc: 'Sample item.', price: 18000, image: 'assets/img/5.jpg' },
    { id: 'br2', cat: 'breakfast', name: 'Rolex', desc: 'Sample item.', price: 6000, image: 'assets/img/7.jpg' },
    { id: 'lc1', cat: 'local', name: 'Matoke with groundnut sauce', desc: 'Sample item.', price: 15000 },
    { id: 'lc2', cat: 'local', name: 'Posho and beans', desc: 'Sample item.', price: 10000 },
    { id: 'gr1', cat: 'grills', name: 'Beef muchomo', desc: 'Sample item. Flame-grilled skewers.', price: 20000, featured: true },
    { id: 'gr2', cat: 'grills', name: 'Goat muchomo', desc: 'Sample item.', price: 22000 },
    { id: 'gr3', cat: 'grills', name: 'Mixed grill platter', desc: 'Sample item.', price: 45000, featured: true },
    { id: 'ch1', cat: 'chicken', name: 'Grilled chicken', desc: 'Sample item. Served with a side.', price: 28000, featured: true },
    { id: 'ch2', cat: 'chicken', name: 'Chicken wings', desc: 'Sample item.', price: 18000 },
    { id: 'fs1', cat: 'fish', name: 'Grilled tilapia', desc: 'Sample item. Served with a side.', price: 30000, featured: true },
    { id: 'fs2', cat: 'fish', name: 'Fish fillet', desc: 'Sample item.', price: 26000 },
    { id: 'pb1', cat: 'pizza', name: 'Beef burger', desc: 'Sample item.', price: 20000 },
    { id: 'pb2', cat: 'pizza', name: 'Margherita pizza', desc: 'Sample item.', price: 32000, available: false },
    { id: 'sn1', cat: 'snacks', name: 'Chips', desc: 'Sample item.', price: 8000 },
    { id: 'sn2', cat: 'snacks', name: 'Samosas', desc: 'Sample item. Set of three.', price: 6000 },
    { id: 'dr1', cat: 'drinks', name: 'Fresh juice', desc: 'Sample item. Fruit of the day.', price: 7000 },
    { id: 'dr2', cat: 'drinks', name: 'Soda', desc: 'Sample item.', price: 3000 },
    { id: 'dr3', cat: 'drinks', name: 'Bottled water', desc: 'Sample item.', price: 2000 }
  ]
};
