import { Component, afterNextRender, inject } from '@angular/core';
import { Location } from '@angular/common';
import { GUIDE_SECTIONS } from '../../app.routes';

// Guest Guide landing page. General across all Story Living addresses (no
// property-specific copy yet). Sections are placeholder "coming soon" blocks
// with stable ids, so each point is deep-linkable at /guide/<section> — the
// anchor a per-section QR code can point to.
@Component({
  selector: 'sl-guide',
  templateUrl: './guide.html',
  styleUrl: './guide.scss',
})
export class GuideComponent {
  private readonly location = inject(Location);
  readonly sections = GUIDE_SECTIONS;

  constructor() {
    // Deep-link scroll on first load (what a QR code hitting /guide/<id> does).
    afterNextRender(() => {
      const parts = this.location.path().split(/[?#]/)[0].split('/').filter(Boolean);
      const initial = parts[0] === 'guide' ? (parts[1] ?? '') : '';
      if (initial && GUIDE_SECTIONS.some((s) => s.id === initial)) this.deepLinkScroll(initial);
    });
  }

  // Images and web fonts load after first render and shift layout, so re-run
  // the scroll as the page settles (mirrors the home page's deep-link logic).
  private deepLinkScroll(id: string): void {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const scroll = () => document.getElementById(id)?.scrollIntoView();
    scroll();
    requestAnimationFrame(scroll);
    setTimeout(scroll, 250);
    setTimeout(scroll, 800);
    (document as { fonts?: { ready?: Promise<unknown> } }).fonts?.ready?.then(() => scroll());
  }

  // In-page jump from the index; keeps the URL at /guide/<id> without a router nav.
  onJump(event: MouseEvent, id: string): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.location.replaceState('/guide/' + id);
  }

  num(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
