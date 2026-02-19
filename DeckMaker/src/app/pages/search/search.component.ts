import { Component } from '@angular/core';
import { CardSearchComponent } from '../../features/card-search/card-search.component';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [CardSearchComponent],
  template: `
    <div class="search-page-container">
      <app-card-search></app-card-search>
    </div>
  `,
  styles: [`
    .search-page-container {
      padding: 2rem;
      min-height: calc(100vh - 80px);
      background: #0f172a;
    }
  `]
})
export class SearchComponent { }
