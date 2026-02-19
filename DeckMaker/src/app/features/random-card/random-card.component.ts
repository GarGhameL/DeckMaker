import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScryfallService } from '../../core/services/scryfall.service';
import { ScryfallCard } from '../../core/models/scryfall.models';
import { ManaSymbolComponent } from '../shared/mana-symbol/mana-symbol.component';
import { OracleTextComponent } from '../shared/oracle-text/oracle-text.component';

@Component({
    selector: 'app-random-card',
    standalone: true,
    imports: [CommonModule, ManaSymbolComponent, OracleTextComponent],
    templateUrl: './random-card.component.html',
    styleUrl: './random-card.component.css',
})
export class RandomCardComponent implements OnInit {
    private scryfall = inject(ScryfallService);

    card = signal<ScryfallCard | null>(null);
    loading = signal(true);
    error = signal<string | null>(null);
    currentFaceIndex = signal(0);

    /** Check if the card is multi-faced and should have a flip indicator */
    isMultiFaced = computed(() => {
        const c = this.card();
        if (!c) return false;
        return !!(c.card_faces && c.card_faces.length > 1 && (c.layout === 'transform' || c.layout === 'modal_dfc' || c.layout === 'double_faced_token'));
    });

    /** Current active face data */
    activeFace = computed(() => {
        const c = this.card();
        if (!c) return null;
        if (this.isMultiFaced()) {
            return c.card_faces![this.currentFaceIndex()];
        }
        return null;
    });

    /** Image URL: handle single or double-faced cards */
    imageUrl = computed(() => {
        const c = this.card();
        if (!c) return null;

        if (this.isMultiFaced()) {
            return this.activeFace()?.image_uris?.normal ?? null;
        }

        return c.image_uris?.normal ?? null;
    });

    /** Mana cost: handle single or double-faced cards */
    manaCost = computed(() => {
        const c = this.card();
        if (!c) return '';
        if (this.isMultiFaced()) {
            return this.activeFace()?.mana_cost ?? '';
        }
        return c.mana_cost ?? '';
    });

    /** Oracle text: handle single or double-faced cards */
    oracleText = computed(() => {
        const c = this.card();
        if (!c) return '';
        if (this.isMultiFaced()) {
            return this.activeFace()?.oracle_text ?? '';
        }
        return c.oracle_text ?? '';
    });

    /** Name: handle single or double-faced cards */
    cardName = computed(() => {
        const c = this.card();
        if (!c) return '';
        return c.name;
    });

    /** Type line: handle single or double-faced cards */
    typeLine = computed(() => {
        const c = this.card();
        if (!c) return '';
        if (this.isMultiFaced()) {
            return this.activeFace()?.type_line ?? c.type_line;
        }
        return c.type_line;
    });

    ngOnInit(): void {
        this.loadRandom();
    }

    loadRandom(): void {
        this.loading.set(true);
        this.error.set(null);
        this.card.set(null);
        this.currentFaceIndex.set(0);

        this.scryfall.getRandomCard('(r:rare OR r:mythic)').subscribe({
            next: (card) => {
                this.card.set(card);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set(err?.details ?? 'Error al cargar la carta.');
                this.loading.set(false);
            },
        });
    }

    toggleFace(event?: Event): void {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        if (this.isMultiFaced()) {
            this.currentFaceIndex.update(idx => (idx === 0 ? 1 : 0));
        }
    }

    /** Parse mana cost string like {2}{W}{U} into symbol tokens */
    parseMana(mana: string): string[] {
        if (!mana) return [];
        return mana.match(/\{[^}]+\}/g) ?? [];
    }

    /** Map a mana symbol like {W} to a CSS class */
    manaClass(symbol: string): string {
        const map: Record<string, string> = {
            W: 'mana-w', U: 'mana-u', B: 'mana-b',
            R: 'mana-r', G: 'mana-g', C: 'mana-c',
        };
        const key = symbol.replace(/[{}]/g, '').toUpperCase();
        if (map[key]) return map[key];

        // Handle numbers and other symbols
        if (/^\d+$/.test(key)) return 'mana-generic';
        return 'mana-generic';
    }

    /** Display label for a mana symbol */
    manaLabel(symbol: string): string {
        return symbol.replace(/[{}]/g, '');
    }
}
