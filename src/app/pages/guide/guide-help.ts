import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDE_HELP, GUIDE_CONTACT } from './guide-content';

// "Something not working?" — the quick-question index at /guide/help.
@Component({
  selector: 'sl-guide-help',
  imports: [RouterLink],
  templateUrl: './guide-help.html',
})
export class GuideHelpComponent {
  readonly help = GUIDE_HELP;
  readonly contact = GUIDE_CONTACT;
}
