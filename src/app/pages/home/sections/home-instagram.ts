import { afterNextRender, Component, ElementRef, signal, viewChild } from '@angular/core';

interface InstagramPost {
  src: string;
  alt: string;
  // Link to the individual post; falls back to the profile when omitted.
  href?: string;
}

// Subset of a Behold (behold.so) JSON feed post that we use.
interface BeholdPost {
  permalink: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  sizes?: { medium?: { mediaUrl?: string } };
  altText?: string;
  prunedCaption?: string;
}

const PROFILE_URL = 'https://www.instagram.com/storylivingapartments';

// Behold feed URL (https://feeds.behold.so/<feed-id>). Until it's set, or if the
// fetch fails, the section shows FALLBACK_POSTS instead.
const FEED_URL = 'https://feeds.behold.so/p1lOyy9OzZ93XCuMIYSz';

const MAX_POSTS = 12;

const FALLBACK_POSTS: InstagramPost[] = [
  { src: '/images/misc/emil-lif-0289.jpg', alt: 'Story Living on Lidingö' },
  { src: '/images/misc/booboo-2024-emil-lif-50.jpg', alt: 'Apartment interior at Story Living' },
  { src: '/images/misc/emil-lif-9939.jpg', alt: 'Lidingö surroundings' },
  { src: '/images/misc/booboo-2024-emil-lif-lif1-47.jpg', alt: 'Living room at Story Living' },
  {
    src: '/images/misc/boo-boo-living-2021-johan-nilsson-dsc08972-hdr.jpg',
    alt: 'Story Living apartment',
  },
  { src: '/images/misc/booboo-2024-emil-lif-lif1-51.jpg', alt: 'Kitchen at Story Living' },
  { src: '/images/misc/booboo-petter-buling-4-juli-img-5837.jpg', alt: 'Summer at Story Living' },
];

// Swipeable strip of the latest Instagram posts with a link to the profile.
// Posts come from a Behold feed, which keeps itself in sync with the account.
@Component({
  selector: 'sl-home-instagram',
  template: `
    <section class="instagram" id="instagram">
      <div class="inner">
        <div class="insta-head">
          <div>
            <div class="eyebrow">Instagram</div>
            <h2>Life at Story Living</h2>
            <a
              class="insta-handle"
              [href]="profileUrl"
              target="_blank"
              rel="noopener"
              data-ga="instagram_profile"
            >
              @storylivingapartments
            </a>
          </div>
          <div class="insta-controls">
            <button
              type="button"
              class="insta-nav"
              aria-label="Previous photos"
              (click)="scroll(-1)"
            >
              ‹
            </button>
            <button type="button" class="insta-nav" aria-label="Next photos" (click)="scroll(1)">
              ›
            </button>
          </div>
        </div>

        <div class="insta-track" #track>
          @for (post of posts(); track post.src) {
            <a
              class="insta-item"
              [href]="post.href ?? profileUrl"
              target="_blank"
              rel="noopener"
              data-ga="instagram_post"
            >
              <img [src]="post.src" [alt]="post.alt" loading="lazy" draggable="false" />
            </a>
          }
        </div>

        <div class="insta-cta">
          <a
            class="book-btn"
            [href]="profileUrl"
            target="_blank"
            rel="noopener"
            data-ga="instagram_follow"
            >Follow us on Instagram</a
          >
        </div>
      </div>
    </section>
  `,
})
export class HomeInstagramComponent {
  readonly profileUrl = PROFILE_URL;

  readonly posts = signal<InstagramPost[]>(FALLBACK_POSTS);

  constructor() {
    afterNextRender(() => this.loadFeed());
  }

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  scroll(direction: 1 | -1): void {
    const el = this.track().nativeElement;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  }

  private async loadFeed(): Promise<void> {
    if (!FEED_URL) return;
    try {
      const res = await fetch(FEED_URL);
      if (!res.ok) return;
      const feed: { posts?: BeholdPost[] } = await res.json();
      const posts = (feed.posts ?? [])
        .map((p) => ({
          // Videos/reels have no image mediaUrl; the sized versions and thumbnail are stills
          src: p.sizes?.medium?.mediaUrl ?? p.thumbnailUrl ?? p.mediaUrl ?? '',
          alt: p.altText || p.prunedCaption || 'Instagram post from Story Living',
          href: p.permalink,
        }))
        .filter((p) => p.src)
        .slice(0, MAX_POSTS);
      if (posts.length) this.posts.set(posts);
    } catch {
      // Keep the fallback photos
    }
  }
}
