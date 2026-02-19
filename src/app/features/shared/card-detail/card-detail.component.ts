import { Component, input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScryfallCard } from '../../../core/models/scryfall.models';
import { ManaSymbolComponent } from '../mana-symbol/mana-symbol.component';
import { OracleTextComponent } from '../oracle-text/oracle-text.component';

@Component({
    selector: 'app-card-detail',
    standalone: true,
    imports: [CommonModule, ManaSymbolComponent, OracleTextComponent],
    templateUrl: './card-detail.component.html',
    styleUrl: './card-detail.component.css'
})
export class CardDetailComponent {
    // Component for displaying MTG card details with support for double-faced cards.
    card = input.required<ScryfallCard>();
    currentFaceIndex = signal(0);

    isMultiFaced = computed(() => {
        const c = this.card();
        return !!(c.card_faces && c.card_faces.length > 1 && (c.layout === 'transform' || c.layout === 'modal_dfc' || c.layout === 'double_faced_token'));
    });

    activeFace = computed(() => {
        const c = this.card();
        if (this.isMultiFaced()) {
            return c.card_faces![this.currentFaceIndex()];
        }
        return null;
    });

    cardName = computed(() => {
        const c = this.card();
        return c.name;
    });

    typeLine = computed(() => {
        const c = this.card();
        return this.activeFace()?.type_line ?? c.type_line;
    });

    manaCost = computed(() => {
        const c = this.card();
        return this.activeFace()?.mana_cost ?? c.mana_cost ?? '';
    });

    imageUrl = computed(() => {
        const c = this.card();
        if (this.isMultiFaced()) {
            return this.activeFace()?.image_uris?.normal ?? null;
        }
        return c.image_uris?.normal ?? null;
    });

    oracleLines = computed(() => {
        const c = this.card();
        const text = this.activeFace()?.oracle_text ?? c.oracle_text ?? '';
        return text.split('\n');
    });

    toggleFace(event?: Event): void {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        if (this.isMultiFaced()) {
            this.currentFaceIndex.update(idx => (idx === 0 ? 1 : 0));
        }
    }
}
