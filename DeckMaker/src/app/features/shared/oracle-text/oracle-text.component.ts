import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManaSymbolComponent } from '../mana-symbol/mana-symbol.component';

@Component({
    selector: 'app-oracle-text',
    standalone: true,
    imports: [CommonModule, ManaSymbolComponent],
    template: `
    <div class="oracle-paragraph">
        @for (token of tokens(); track $index) {
            @if (token.type === 'symbol') {
                <app-mana-symbol [manaCost]="token.value" class="inline-symbol"></app-mana-symbol>
            } @else {
                <span class="text-segment">{{ token.value }}</span>
            }
        }
    </div>
    `,
    styles: [`
        .oracle-paragraph {
            display: inline;
            line-height: 1.6;
        }
        .inline-symbol {
            display: inline-flex;
            margin: 0 2px;
            transform: translateY(2px);
        }
        .text-segment {
            white-space: pre-wrap;
        }
    `]
})
export class OracleTextComponent {
    text = input.required<string>();

    tokens = computed(() => {
        const content = this.text();
        if (!content) return [];

        // Split by symbols while keeping the delimiters: {T}, {U}, etc.
        const parts = content.split(/({[^}]+})/g);

        return parts.map(part => {
            if (part.startsWith('{') && part.endsWith('}')) {
                return { type: 'symbol', value: part };
            }
            return { type: 'text', value: part };
        }).filter(token => token.value !== '');
    });
}
