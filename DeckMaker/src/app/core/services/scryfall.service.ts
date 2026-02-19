import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
    ScryfallCard,
    ScryfallSet,
    ScryfallRuling,
    ScryfallList,
    ScryfallCatalog,
    ScryfallError,
    ScryfallSearchParams,
    ScryfallNamedParams,
} from '../models/scryfall.models';

/**
 * Angular service for consuming the Scryfall REST API.
 *
 * Docs: https://scryfall.com/docs/api
 * Base URL: https://api.scryfall.com
 *
 * Rate limit: ~10 requests/second. Cache responses for at least 24 h.
 */
@Injectable({ providedIn: 'root' })
export class ScryfallService {

    private readonly BASE_URL = 'https://api.scryfall.com';
    private readonly http = inject(HttpClient);

    // ── Cards ────────────────────────────────────────────────────

    /**
     * Search cards using Scryfall's fulltext syntax.
     * Returns a paginated List of Card objects.
     *
     * @see https://scryfall.com/docs/api/cards/search
     */
    searchCards(params: ScryfallSearchParams): Observable<ScryfallList<ScryfallCard>> {
        let httpParams = new HttpParams().set('q', params.q);
        if (params.unique) httpParams = httpParams.set('unique', params.unique);
        if (params.order) httpParams = httpParams.set('order', params.order);
        if (params.dir) httpParams = httpParams.set('dir', params.dir);
        if (params.include_extras != null) httpParams = httpParams.set('include_extras', String(params.include_extras));
        if (params.include_multilingual != null) httpParams = httpParams.set('include_multilingual', String(params.include_multilingual));
        if (params.include_variations != null) httpParams = httpParams.set('include_variations', String(params.include_variations));
        if (params.page) httpParams = httpParams.set('page', String(params.page));

        return this.http
            .get<ScryfallList<ScryfallCard>>(`${this.BASE_URL}/cards/search`, { params: httpParams })
            .pipe(catchError(this.handleError));
    }

    /**
     * Fetch the next page of a paginated search result using the
     * `next_page` URL returned by a previous call.
     */
    getNextPage(nextPageUrl: string): Observable<ScryfallList<ScryfallCard>> {
        return this.http
            .get<ScryfallList<ScryfallCard>>(nextPageUrl)
            .pipe(catchError(this.handleError));
    }

    /**
     * Find a card by exact or fuzzy name.
     *
     * @see https://scryfall.com/docs/api/cards/named
     */
    getCardByName(params: ScryfallNamedParams): Observable<ScryfallCard> {
        let httpParams = new HttpParams();
        if (params.exact) httpParams = httpParams.set('exact', params.exact);
        if (params.fuzzy) httpParams = httpParams.set('fuzzy', params.fuzzy);
        if (params.set) httpParams = httpParams.set('set', params.set);

        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/named`, { params: httpParams })
            .pipe(catchError(this.handleError));
    }

    /**
     * Autocomplete card names.
     * Returns a Catalog with up to 20 matching names.
     *
     * @see https://scryfall.com/docs/api/cards/autocomplete
     */
    autocompleteCardName(query: string, includeExtras = false): Observable<ScryfallCatalog> {
        const params = new HttpParams()
            .set('q', query)
            .set('include_extras', String(includeExtras));

        return this.http
            .get<ScryfallCatalog>(`${this.BASE_URL}/cards/autocomplete`, { params })
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a random card. Optionally filter with a search query.
     *
     * @see https://scryfall.com/docs/api/cards/random
     */
    getRandomCard(query?: string): Observable<ScryfallCard> {
        let params = new HttpParams();
        if (query) params = params.set('q', query);

        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/random`, { params })
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its Scryfall UUID.
     *
     * @see https://scryfall.com/docs/api/cards/id
     */
    getCardById(id: string): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by set code and collector number.
     * Optionally specify a language code (e.g. 'es', 'de').
     *
     * @see https://scryfall.com/docs/api/cards/collector
     */
    getCardByCollectorNumber(setCode: string, collectorNumber: string, lang?: string): Observable<ScryfallCard> {
        const path = lang
            ? `${this.BASE_URL}/cards/${setCode}/${collectorNumber}/${lang}`
            : `${this.BASE_URL}/cards/${setCode}/${collectorNumber}`;

        return this.http
            .get<ScryfallCard>(path)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its Multiverse ID.
     *
     * @see https://scryfall.com/docs/api/cards/multiverse
     */
    getCardByMultiverseId(id: number): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/multiverse/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its MTGO ID.
     *
     * @see https://scryfall.com/docs/api/cards/mtgo
     */
    getCardByMtgoId(id: number): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/mtgo/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its Arena ID.
     *
     * @see https://scryfall.com/docs/api/cards/arena
     */
    getCardByArenaId(id: number): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/arena/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its TCGplayer product ID.
     *
     * @see https://scryfall.com/docs/api/cards/tcgplayer
     */
    getCardByTcgplayerId(id: number): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/tcgplayer/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a card by its Cardmarket product ID.
     *
     * @see https://scryfall.com/docs/api/cards/cardmarket
     */
    getCardByCardmarketId(id: number): Observable<ScryfallCard> {
        return this.http
            .get<ScryfallCard>(`${this.BASE_URL}/cards/cardmarket/${id}`)
            .pipe(catchError(this.handleError));
    }

    // ── Rulings ──────────────────────────────────────────────────

    /**
     * Get rulings for a card by its Scryfall UUID.
     *
     * @see https://scryfall.com/docs/api/rulings
     */
    getRulingsByCardId(cardId: string): Observable<ScryfallList<ScryfallRuling>> {
        return this.http
            .get<ScryfallList<ScryfallRuling>>(`${this.BASE_URL}/cards/${cardId}/rulings`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get rulings for a card by its Oracle ID.
     */
    getRulingsByOracleId(oracleId: string): Observable<ScryfallList<ScryfallRuling>> {
        return this.http
            .get<ScryfallList<ScryfallRuling>>(`${this.BASE_URL}/rulings/oracle/${oracleId}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get rulings for a card by set code and collector number.
     */
    getRulingsByCollectorNumber(setCode: string, collectorNumber: string): Observable<ScryfallList<ScryfallRuling>> {
        return this.http
            .get<ScryfallList<ScryfallRuling>>(`${this.BASE_URL}/rulings/${setCode}/${collectorNumber}`)
            .pipe(catchError(this.handleError));
    }

    // ── Sets ─────────────────────────────────────────────────────

    /**
     * Get all Magic sets.
     *
     * @see https://scryfall.com/docs/api/sets
     */
    getAllSets(): Observable<ScryfallList<ScryfallSet>> {
        return this.http
            .get<ScryfallList<ScryfallSet>>(`${this.BASE_URL}/sets`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a set by its three-letter code (e.g. 'dmu', 'neo').
     *
     * @see https://scryfall.com/docs/api/sets/code
     */
    getSetByCode(code: string): Observable<ScryfallSet> {
        return this.http
            .get<ScryfallSet>(`${this.BASE_URL}/sets/${code}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a set by its Scryfall UUID.
     *
     * @see https://scryfall.com/docs/api/sets/id
     */
    getSetById(id: string): Observable<ScryfallSet> {
        return this.http
            .get<ScryfallSet>(`${this.BASE_URL}/sets/${id}`)
            .pipe(catchError(this.handleError));
    }

    /**
     * Get a set by its TCGplayer group ID.
     *
     * @see https://scryfall.com/docs/api/sets/tcgplayer
     */
    getSetByTcgplayerId(id: number): Observable<ScryfallSet> {
        return this.http
            .get<ScryfallSet>(`${this.BASE_URL}/sets/tcgplayer/${id}`)
            .pipe(catchError(this.handleError));
    }

    // ── Catalogs ─────────────────────────────────────────────────

    /**
     * Get a Scryfall catalog by name.
     * Available catalogs: card-names, artist-names, word-bank,
     * creature-types, planeswalker-types, land-types, artifact-types,
     * enchantment-types, spell-types, powers, toughnesses,
     * loyalties, watermarks, keyword-abilities, keyword-actions,
     * ability-words, supertypes.
     *
     * @see https://scryfall.com/docs/api/catalogs
     */
    getCatalog(catalogName: string): Observable<ScryfallCatalog> {
        return this.http
            .get<ScryfallCatalog>(`${this.BASE_URL}/catalog/${catalogName}`)
            .pipe(catchError(this.handleError));
    }

    /** Shorthand: get all Oracle card names. */
    getCardNames(): Observable<string[]> {
        return this.getCatalog('card-names').pipe(map(c => c.data));
    }

    /** Shorthand: get all creature types. */
    getCreatureTypes(): Observable<string[]> {
        return this.getCatalog('creature-types').pipe(map(c => c.data));
    }

    /** Shorthand: get all keyword abilities. */
    getKeywordAbilities(): Observable<string[]> {
        return this.getCatalog('keyword-abilities').pipe(map(c => c.data));
    }

    // ── Error handling ───────────────────────────────────────────

    private handleError(error: HttpErrorResponse): Observable<never> {
        const scryfallError: ScryfallError = error.error ?? {
            object: 'error',
            code: 'network_error',
            status: error.status,
            details: error.message,
        };
        console.error('[ScryfallService] API error:', scryfallError);
        return throwError(() => scryfallError);
    }
}
