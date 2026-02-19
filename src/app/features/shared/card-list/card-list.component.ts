import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScryfallCard, ScryfallColor } from '../../../core/models/scryfall.models';
import { CardDetailComponent } from '../card-detail/card-detail.component';
import { ManaSymbolComponent } from '../mana-symbol/mana-symbol.component';

@Component({
    selector: 'app-card-list',
    standalone: true,
    imports: [CommonModule, CardDetailComponent, ManaSymbolComponent],
    templateUrl: './card-list.component.html',
    styleUrl: './card-list.component.css'
})
export class CardListComponent {
    @Input({ required: true }) cards: ScryfallCard[] = [];
    @Input() title: string = 'Lista de Cartas';
    @Input() totalCards: number = 0;
    @Input() currentPage: number = 1;
    @Input() hasMore: boolean = false;
    @Output() pageChange = new EventEmitter<number>();

    selectedCard = signal<ScryfallCard | null>(null);

    // Scryfall returns up to 175 cards per page
    readonly CARDS_PER_PAGE = 175;

    totalPages = computed(() => Math.ceil(this.totalCards / this.CARDS_PER_PAGE));

    get pageNumbers(): (number | string)[] {
        const total = this.totalPages();
        const current = this.currentPage;
        const pages: (number | string)[] = [];

        if (total <= 7) {
            for (let i = 1; i <= total; i++) pages.push(i);
        } else {
            // Always show first page
            pages.push(1);

            if (current > 3) {
                pages.push('...');
            }

            // Show pages around current
            const start = Math.max(2, current - 1);
            const end = Math.min(total - 1, current + 1);

            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) pages.push(i);
            }

            if (current < total - 2) {
                pages.push('...');
            }

            // Always show last page
            if (!pages.includes(total)) pages.push(total);
        }
        return pages;
    }

    onPageChange(page: number | string): void {
        const pageNum = typeof page === 'string' ? parseInt(page, 10) : page;
        if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= this.totalPages() && pageNum !== this.currentPage) {
            this.pageChange.emit(pageNum);
            // Scroll list to top
            const container = document.querySelector('.list-scroll-container');
            if (container) container.scrollTop = 0;
        }
    }

    getCardColorClass(card: ScryfallCard): string {
        if (!card.colors || card.colors.length === 0) {
            return 'color-colorless';
        }
        if (card.colors.length > 1) {
            return 'color-multicolor';
        }

        const colorMap: Record<string, string> = {
            'W': 'color-white',
            'U': 'color-blue',
            'B': 'color-black',
            'R': 'color-red',
            'G': 'color-green'
        };

        return colorMap[card.colors[0]] || 'color-colorless';
    }

    getCardImage(card: ScryfallCard): string | null {
        return card.image_uris?.small ??
            card.card_faces?.[0]?.image_uris?.small ??
            card.image_uris?.art_crop ??
            null;
    }

    selectCard(card: ScryfallCard): void {
        this.selectedCard.set(card);
    }

    getManaCost(card: ScryfallCard): string {
        if (card.mana_cost) return card.mana_cost;
        if (card.card_faces && card.card_faces[0]?.mana_cost) {
            return card.card_faces[0].mana_cost;
        }
        return '';
    }

    splitCardName(name: string): string[] {
        if (!name) return [];
        return name.split(' // ');
    }
}
