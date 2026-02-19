import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-mana-symbol',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './mana-symbol.component.html',
    styleUrl: './mana-symbol.component.css'
})
export class ManaSymbolComponent {
    @Input({ required: true }) manaCost: string = '';

    symbols = computed(() => {
        if (!this.manaCost) return [];

        // Scryfall mana cost is in the format {1}{W}{U}{B}{R}{G}
        // We want to extract what's inside the curly braces
        const matches = this.manaCost.match(/{([^}]+)}/g);
        if (!matches) return [];

        return matches.map(match => {
            const value = match.slice(1, -1); // Remove { and }
            return {
                value,
                displayValue: this.getDisplayValue(value),
                class: this.getSymbolClass(value)
            };
        });
    });

    private getDisplayValue(value: string): string {
        const v = value.toUpperCase();
        if (v === 'U') return 'B'; // User requested 'B' for Blue (Islands)
        if (v === 'T') return '↷'; // Tap symbol
        return v;
    }

    private getSymbolClass(value: string): string {
        const v = value.toUpperCase();
        if (v === 'W') return 'mana-white';
        if (v === 'U') return 'mana-blue';
        if (v === 'B') return 'mana-black';
        if (v === 'R') return 'mana-red';
        if (v === 'G') return 'mana-green';
        if (v === 'T') return 'mana-tap';

        // Hybrid mana: {R/G}, {2/W}, etc.
        if (v.includes('/')) {
            const parts = v.split('/').map(p => p.toLowerCase()).join('');
            return `mana-hybrid mana-${parts}`;
        }

        // Numbers or other generic mana
        if (!isNaN(Number(v)) || v === 'C' || v === 'X') return 'mana-generic';

        return 'mana-other';
    }
}
