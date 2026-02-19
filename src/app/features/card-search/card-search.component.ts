import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScryfallService } from '../../core/services/scryfall.service';
import { ScryfallCard } from '../../core/models/scryfall.models';
import { CardListComponent } from '../shared/card-list/card-list.component';

@Component({
    selector: 'app-card-search',
    standalone: true,
    imports: [CommonModule, FormsModule, CardListComponent],
    templateUrl: './card-search.component.html',
    styleUrl: './card-search.component.css'
})
export class CardSearchComponent {
    private scryfall = inject(ScryfallService);

    // Form fields
    searchName = signal('');
    searchColor = signal<{ [key: string]: boolean }>({
        W: false, B: false, N: false, R: false, G: false, C: false
    });
    searchCmc = signal<number | null>(null);
    searchRarity = signal('');
    searchType = signal('');

    // Results state
    results = signal<ScryfallCard[]>([]);
    searching = signal(false);
    error = signal<string | null>(null);

    // Pagination state
    totalCards = signal(0);
    currentPage = signal(1);
    hasMore = signal(false);

    rarities = ['common', 'uncommon', 'rare', 'mythic'];
    colors = [
        { code: 'W', name: 'Blanco' },
        { code: 'B', name: 'Azul' },  // Changed from U to B
        { code: 'N', name: 'Negro' }, // Changed from B to N
        { code: 'R', name: 'Rojo' },
        { code: 'G', name: 'Verde' },
        { code: 'C', name: 'Incoloro' }
    ];

    onSearch(page: number = 1) {
        this.searching.set(true);
        if (page === 1) {
            this.error.set(null);
            this.results.set([]);
        }

        const query = this.buildQuery();

        this.scryfall.searchCards({ q: query, page }).subscribe({
            next: (response) => {
                this.results.set(response.data);
                this.totalCards.set(response.total_cards ?? 0);
                this.hasMore.set(response.has_more);
                this.currentPage.set(page);
                this.searching.set(false);
            },
            error: (err) => {
                this.error.set(err?.details ?? 'No se encontraron cartas con esos criterios.');
                this.searching.set(false);
                this.results.set([]);
                this.totalCards.set(0);
                this.hasMore.set(false);
            }
        });
    }

    private buildQuery(): string {
        const parts: string[] = [];

        if (this.searchName()) {
            parts.push(`name:"${this.searchName()}"`);
        }

        const selected = Object.entries(this.searchColor())
            .filter(([_, active]) => active)
            .map(([code]) => code);

        // Map UI codes back to Scryfall codes (B->U, N->B)
        const scryfallColors = selected
            .filter(c => c !== 'C') // Handle C separately
            .map(c => {
                if (c === 'B') return 'u';
                if (c === 'N') return 'b';
                return c.toLowerCase();
            })
            .join('');

        if (scryfallColors) {
            parts.push(`c:${scryfallColors}`);
        }

        if (selected.includes('C')) {
            parts.push('c:c');
        }

        if (this.searchCmc() !== null) {
            parts.push(`cmc=${this.searchCmc()}`);
        }

        if (this.searchRarity()) {
            parts.push(`r:${this.searchRarity()}`);
        }

        if (this.searchType()) {
            parts.push(`t:${this.searchType()}`);
        }

        return parts.join(' ') || 'is:random'; // Default to something if empty
    }

    toggleColor(code: string) {
        const current = this.searchColor();
        this.searchColor.set({
            ...current,
            [code]: !current[code]
        });
    }
}
