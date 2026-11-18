import { Component } from '@angular/core';
import { HomeInstagramComponent } from '../home/sections/home-instagram';
import { PageShellBase } from '../page-shell-base';
import { CorpAmenitiesComponent } from './sections/corp-amenities';
import { CorpApartmentsComponent } from './sections/corp-apartments';
import { CorpAudienceComponent } from './sections/corp-audience';
import { CorpContactComponent } from './sections/corp-contact';
import { CorpHeroComponent } from './sections/corp-hero';
import { CorpIntroComponent } from './sections/corp-intro';
import { CorpIslandComponent } from './sections/corp-island';
import { CorpLocationComponent } from './sections/corp-location';
import { CorpNeighborhoodComponent } from './sections/corp-neighborhood';

// Corporate landing page. Fully separate from the family page — its own section
// components with copy hardcoded inside each for easy editing.
@Component({
  selector: 'sl-corporate',
  imports: [
    CorpHeroComponent,
    CorpIntroComponent,
    CorpAudienceComponent,
    CorpIslandComponent,
    CorpApartmentsComponent,
    CorpAmenitiesComponent,
    CorpNeighborhoodComponent,
    CorpLocationComponent,
    CorpContactComponent,
    HomeInstagramComponent,
  ],
  template: `
    <sl-corp-hero [offset]="heroOffset()" />
    <sl-corp-intro />
    <sl-corp-audience />
    <sl-corp-apartments />
    <sl-corp-island />
    <sl-corp-amenities />
    <sl-corp-neighborhood />
    <sl-corp-location />
    <sl-corp-contact />
    <sl-home-instagram />
  `,
})
export class CorporateComponent extends PageShellBase {}
