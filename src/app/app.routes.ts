import { Routes } from '@angular/router';

const home = () => import('./pages/home/home').then((m) => m.HomeComponent);
const corporate = () => import('./pages/corporate/corporate').then((m) => m.CorporateComponent);
const guide = () => import('./pages/guide/guide').then((m) => m.GuideComponent);

// Guest Guide sections. Each is deep-linkable as a real path (/guide/<id>);
// the guide page scrolls to the matching section — the target for per-section
// QR codes. General across all Story Living addresses for now.
export const GUIDE_SECTIONS = [
  { id: 'welcome', title: 'Welcome', sub: 'Your arrival', desc: 'Checking in, keys and the first things to know when you arrive.' },
  { id: 'wifi', title: 'Wi-Fi', sub: 'Stay connected', desc: 'Network name, password and how to get online in seconds.' },
  { id: 'breakfast', title: 'Breakfast & dining', sub: 'Eat & drink', desc: 'Where and when to find breakfast, and good food close by.' },
  { id: 'apartment', title: 'Your apartment', sub: 'Your space', desc: 'Kitchen, climate, laundry and how everything in your apartment works.' },
  { id: 'neighborhood', title: 'Neighborhood', sub: 'Explore', desc: 'Our favourite local spots, shops and ways to get around.' },
  { id: 'checkout', title: 'Check-out', sub: 'Before you leave', desc: 'Check-out times, luggage storage and how to settle up.' },
  { id: 'contact', title: 'Contact', sub: 'Reception & help', desc: 'How to reach us any time during your stay.' },
];

// Home-page sections that are deep-linkable as real paths (no hash).
// Each renders its page; the page scrolls to the matching section.
export const HOME_SECTIONS = [
  'apartments',
  'amenities',
  'neighborhood',
  'location',
  'contact',
  'instagram',
];

export const routes: Routes = [
  // Family / vacation variant (default) at the root.
  { path: '', loadComponent: home },
  ...HOME_SECTIONS.map((path) => ({ path, loadComponent: home })),

  // Corporate variant under /corporate with the same section sub-paths.
  { path: 'corporate', loadComponent: corporate },
  ...HOME_SECTIONS.map((path) => ({ path: `corporate/${path}`, loadComponent: corporate })),

  {
    path: 'booking',
    loadComponent: () => import('./pages/booking/booking').then((m) => m.BookingComponent),
  },

  // Guest Guide (general) + its deep-linkable sections at /guide/<id>.
  { path: 'guide', loadComponent: guide },
  ...GUIDE_SECTIONS.map((s) => ({ path: `guide/${s.id}`, loadComponent: guide })),

  {
    path: '**',
    redirectTo: '',
  },
];
