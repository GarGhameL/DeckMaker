// ============================================================
// Scryfall API – TypeScript Models
// Docs: https://scryfall.com/docs/api
// ============================================================

// ── Supporting types ──────────────────────────────────────────

export type ScryfallColor = 'W' | 'U' | 'B' | 'R' | 'G';

export type ScryfallLegality = 'legal' | 'not_legal' | 'restricted' | 'banned';

export type ScryfallRarity = 'common' | 'uncommon' | 'rare' | 'special' | 'mythic' | 'bonus';

export type ScryfallLayout =
    | 'normal' | 'split' | 'flip' | 'transform' | 'modal_dfc'
    | 'meld' | 'leveler' | 'class' | 'case' | 'saga' | 'adventure'
    | 'mutate' | 'prototype' | 'battle' | 'planar' | 'scheme'
    | 'vanguard' | 'token' | 'double_faced_token' | 'emblem'
    | 'augment' | 'host' | 'art_series' | 'reversible_card';

export type ScryfallBorderColor = 'black' | 'white' | 'borderless' | 'yellow' | 'silver' | 'gold';

export type ScryfallFinish = 'foil' | 'nonfoil' | 'etched';

export type ScryfallGame = 'paper' | 'arena' | 'mtgo' | 'astral' | 'sega';

export type ScryfallImageStatus = 'missing' | 'placeholder' | 'lowres' | 'highres_scan';

export type ScryfallSetType =
    | 'core' | 'expansion' | 'masters' | 'alchemy' | 'masterpiece'
    | 'arsenal' | 'from_the_vault' | 'spellbook' | 'premium_deck'
    | 'duel_deck' | 'draft_innovation' | 'treasure_chest' | 'commander'
    | 'planechase' | 'archenemy' | 'vanguard' | 'funny' | 'starter'
    | 'box' | 'promo' | 'token' | 'memorabilia' | 'minigame';

export type ScryfallUniqueMode = 'cards' | 'art' | 'prints';

export type ScryfallSortOrder =
    | 'name' | 'set' | 'released' | 'rarity' | 'color' | 'usd'
    | 'tix' | 'eur' | 'cmc' | 'power' | 'toughness' | 'edhrec'
    | 'penny' | 'artist' | 'review';

export type ScryfallSortDir = 'auto' | 'asc' | 'desc';

// ── Image URIs ─────────────────────────────────────────────────

export interface ScryfallImageUris {
    small?: string;
    normal?: string;
    large?: string;
    png?: string;
    art_crop?: string;
    border_crop?: string;
}

// ── Prices ─────────────────────────────────────────────────────

export interface ScryfallPrices {
    usd: string | null;
    usd_foil: string | null;
    usd_etched: string | null;
    eur: string | null;
    eur_foil: string | null;
    eur_etched: string | null;
    tix: string | null;
}

// ── Legalities ─────────────────────────────────────────────────

export interface ScryfallLegalities {
    standard: ScryfallLegality;
    future: ScryfallLegality;
    historic: ScryfallLegality;
    timeless: ScryfallLegality;
    gladiator: ScryfallLegality;
    pioneer: ScryfallLegality;
    explorer: ScryfallLegality;
    modern: ScryfallLegality;
    legacy: ScryfallLegality;
    pauper: ScryfallLegality;
    vintage: ScryfallLegality;
    penny: ScryfallLegality;
    commander: ScryfallLegality;
    oathbreaker: ScryfallLegality;
    standardbrawl: ScryfallLegality;
    brawl: ScryfallLegality;
    alchemy: ScryfallLegality;
    paupercommander: ScryfallLegality;
    duel: ScryfallLegality;
    oldschool: ScryfallLegality;
    premodern: ScryfallLegality;
    predh: ScryfallLegality;
}

// ── Related Card ───────────────────────────────────────────────

export interface ScryfallRelatedCard {
    id: string;
    object: 'related_card';
    component: 'token' | 'meld_part' | 'meld_result' | 'combo_piece';
    name: string;
    type_line: string;
    uri: string;
}

// ── Card Face ──────────────────────────────────────────────────

export interface ScryfallCardFace {
    object: 'card_face';
    artist?: string;
    artist_id?: string;
    cmc?: number;
    color_indicator?: ScryfallColor[];
    colors?: ScryfallColor[];
    defense?: string;
    flavor_text?: string;
    illustration_id?: string;
    image_uris?: ScryfallImageUris;
    layout?: string;
    loyalty?: string;
    mana_cost: string;
    name: string;
    oracle_id?: string;
    oracle_text?: string;
    power?: string;
    printed_name?: string;
    printed_text?: string;
    printed_type_line?: string;
    toughness?: string;
    type_line?: string;
    watermark?: string;
}

// ── Card ───────────────────────────────────────────────────────

export interface ScryfallCard {
    // Core fields
    id: string;
    object: 'card';
    oracle_id?: string;
    lang: string;
    arena_id?: number;
    mtgo_id?: number;
    mtgo_foil_id?: number;
    multiverse_ids?: number[];
    tcgplayer_id?: number;
    tcgplayer_etched_id?: number;
    cardmarket_id?: number;
    layout: ScryfallLayout;
    prints_search_uri: string;
    rulings_uri: string;
    scryfall_uri: string;
    uri: string;

    // Gameplay fields
    all_parts?: ScryfallRelatedCard[];
    card_faces?: ScryfallCardFace[];
    cmc: number;
    color_identity: ScryfallColor[];
    color_indicator?: ScryfallColor[];
    colors?: ScryfallColor[];
    defense?: string;
    edhrec_rank?: number;
    game_changer?: boolean;
    hand_modifier?: string;
    keywords: string[];
    legalities: ScryfallLegalities;
    life_modifier?: string;
    loyalty?: string;
    mana_cost?: string;
    name: string;
    oracle_text?: string;
    penny_rank?: number;
    power?: string;
    produced_mana?: ScryfallColor[];
    reserved: boolean;
    toughness?: string;
    type_line: string;

    // Print fields
    artist?: string;
    artist_ids?: string[];
    booster: boolean;
    border_color: ScryfallBorderColor;
    card_back_id?: string;
    collector_number: string;
    content_warning?: boolean;
    digital: boolean;
    finishes: ScryfallFinish[];
    flavor_name?: string;
    flavor_text?: string;
    frame_effects?: string[];
    frame: string;
    full_art: boolean;
    games: ScryfallGame[];
    highres_image: boolean;
    illustration_id?: string;
    image_status: ScryfallImageStatus;
    image_uris?: ScryfallImageUris;
    oversized: boolean;
    prices: ScryfallPrices;
    printed_name?: string;
    printed_text?: string;
    printed_type_line?: string;
    promo: boolean;
    promo_types?: string[];
    purchase_uris?: Record<string, string>;
    rarity: ScryfallRarity;
    related_uris?: Record<string, string>;
    released_at: string;
    reprint: boolean;
    scryfall_set_uri: string;
    set_name: string;
    set_search_uri: string;
    set_type: ScryfallSetType;
    set_uri: string;
    set: string;
    set_id: string;
    story_spotlight: boolean;
    textless: boolean;
    variation: boolean;
    variation_of?: string;
    security_stamp?: string;
    watermark?: string;
    preview?: {
        previewed_at?: string;
        source_uri?: string;
        source?: string;
    };
}

// ── Set ────────────────────────────────────────────────────────

export interface ScryfallSet {
    object: 'set';
    id: string;
    code: string;
    mtgo_code?: string;
    arena_code?: string;
    tcgplayer_id?: number;
    name: string;
    set_type: ScryfallSetType;
    released_at?: string;
    block_code?: string;
    block?: string;
    parent_set_code?: string;
    card_count: number;
    printed_size?: number;
    digital: boolean;
    foil_only: boolean;
    nonfoil_only: boolean;
    scryfall_uri: string;
    uri: string;
    icon_svg_uri: string;
    search_uri: string;
}

// ── Ruling ─────────────────────────────────────────────────────

export interface ScryfallRuling {
    object: 'ruling';
    oracle_id: string;
    source: 'wotc' | 'scryfall';
    published_at: string;
    comment: string;
}

// ── List (paginated response) ──────────────────────────────────

export interface ScryfallList<T> {
    object: 'list';
    total_cards?: number;
    has_more: boolean;
    next_page?: string;
    data: T[];
    warnings?: string[];
}

// ── Catalog ────────────────────────────────────────────────────

export interface ScryfallCatalog {
    object: 'catalog';
    uri: string;
    total_values: number;
    data: string[];
}

// ── Error ──────────────────────────────────────────────────────

export interface ScryfallError {
    object: 'error';
    code: string;
    status: number;
    details: string;
    type?: string;
    warnings?: string[];
}

// ── Search params ──────────────────────────────────────────────

export interface ScryfallSearchParams {
    q: string;
    unique?: ScryfallUniqueMode;
    order?: ScryfallSortOrder;
    dir?: ScryfallSortDir;
    include_extras?: boolean;
    include_multilingual?: boolean;
    include_variations?: boolean;
    page?: number;
}

export interface ScryfallNamedParams {
    /** Exact card name */
    exact?: string;
    /** Fuzzy card name */
    fuzzy?: string;
    /** Limit to a set code */
    set?: string;
}
