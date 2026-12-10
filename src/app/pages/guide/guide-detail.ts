import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  GUIDE_CATEGORIES,
  GUIDE_GRID_LABELS,
  GUIDE_CONTACT,
  findCategory,
} from './guide-content';

// A single guide topic at /guide/<slug>. Renders the topic's content blocks,
// a Guest Services card and related links. Unknown slugs redirect home.
@Component({
  selector: 'sl-guide-detail',
  imports: [RouterLink],
  templateUrl: './guide-detail.html',
})
export class GuideDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly contact = GUIDE_CONTACT;

  private readonly params = toSignal(this.route.paramMap);

  readonly cat = computed(() => {
    const slug = this.params()?.get('slug') ?? '';
    return findCategory(slug);
  });

  readonly related = computed(() =>
    (this.cat()?.related ?? [])
      .map((s) => ({
        slug: s,
        label: s === 'help' ? 'Something not working?' : GUIDE_GRID_LABELS[s],
      }))
      .filter((r) => r.label),
  );

  constructor() {
    effect(() => {
      // Redirect unknown topics home; reset scroll when the topic changes.
      if (this.params() && !this.cat()) {
        this.router.navigateByUrl('/guide');
        return;
      }
      if (this.cat() && typeof window !== 'undefined') window.scrollTo({ top: 0 });
    });
  }

  isExternal(href: string): boolean {
    return /^https?:/.test(href);
  }

  async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard unavailable — ignore */
    }
  }
}
