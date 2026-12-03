// Usage: node scripts/check-launch.js
// Lists everything that still blocks a real launch. Exit code 1 if anything does.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(read('assets/js/config.js'), ctx); vm.runInContext(read('assets/js/menu-data.js'), ctx);
const S = ctx.window.SITE, M = ctx.window.MENU, b = [];
for (const f of ['index.html', 'sitemap.xml', 'robots.txt', 'assets/js/config.js']) if (read(f).includes('highway.example')) b.push(`Placeholder domain still in ${f} (run scripts/set-domain.js)`);
if (!S.address.confirmed) b.push('Address not confirmed with management (address.confirmed)');
if (!S.phone.confirmed) b.push('Telephone not confirmed (phone.confirmed)');
if (!S.whatsapp.confirmed) b.push('WhatsApp not confirmed (whatsapp.confirmed)');
if (!S.hours.confirmed) b.push('Opening hours not confirmed (hours.confirmed)');
if (M.isSample) b.push('Menu is sample data (menu-data.js isSample)');
if (!M.pricesConfirmed) b.push('Menu prices not confirmed (menu-data.js pricesConfirmed)');
for (const k of ['hero', 'story', 'atmos']) if (!S.images[k].src) b.push(`No photo for "${k}"`);
const empty = Object.entries(S.images).filter(([k, v]) => !v.src).length; if (empty) b.push(`${empty} photo slots still empty (see assets/img/README.md)`);
if (S.entertainment && S.entertainment.liveMusic) b.push('Live music is stated on the site (entertainment.liveMusic): confirm with management, or set it to false');
if (S.reservations && S.reservations.enabled) b.push('Reservation button is on (reservations.enabled): confirm how bookings are handled');
if (S.credit.show !== true) b.push('Nexora credit hidden (credit.show). Enable only if the client approves it');
console.log(b.length ? 'Launch blockers:\n - ' + b.join('\n - ') : 'No launch blockers found.'); process.exit(b.length ? 1 : 0);
