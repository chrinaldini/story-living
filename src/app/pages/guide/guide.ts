import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  GUIDE_HOME,
  GUIDE_CATEGORIES,
  GUIDE_GRID_LABELS,
  GUIDE_HELP,
  GUIDE_CONTACT,
} from './guide-content';

// Guest Guide home page. Hero, quick links, search, and the category grid —
// each category is a real route (/guide/<slug>), the target for QR codes.
// General content recreated for Story Living; styled with the site tokens.
@Component({
  selector: 'sl-guide',
  imports: [RouterLink],
  templateUrl: './guide.html',
})
export class GuideComponent {
  readonly home = GUIDE_HOME;
  readonly contact = GUIDE_CONTACT;
  readonly query = signal('');

  readonly grid = GUIDE_HOME.order.map((slug) => ({
    slug,
    label: GUIDE_GRID_LABELS[slug],
    icon: GUIDE_CATEGORIES.find((c) => c.slug === slug)?.icon ?? 'chevron_right',
  }));

  readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (q.length < 2) return [];
    const topics = GUIDE_CATEGORIES.filter((c) =>
      (c.title + ' ' + c.tagline).toLowerCase().includes(q),
    ).map((c) => ({ type: 'Topic', text: c.title, slug: c.slug }));
    const faq = GUIDE_HELP.questions
      .filter((x) => x.toLowerCase().includes(q))
      .slice(0, 6)
      .map((x) => ({ type: 'Question', text: x, slug: 'help' }));
    return [...topics, ...faq].slice(0, 10);
  });

  onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
