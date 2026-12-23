import type { Item } from '../../../packages/core/src/types';
import { isSeasonalItem } from '../../../packages/core/src/utils/seasonal';

const ITEMS_API_URL = 'https://api.deadlock-api.com/v1/assets/items?language=english';

/** Tier of the items that only exist in Street Brawl. */
const STREET_BRAWL_TIER = 5;

/** Attributes worth filtering by, as labelled in the English tooltips. */
const STAT_LABELS = [
  'Weapon Damage', 'Fire Rate', 'Max Ammo', 'Bullet Velocity', 'Bullet Lifesteal', 'Melee Damage',
  'Bonus Health', 'Health Regen', 'Out of Combat Regen', 'Barrier', 'Incoming Healing',
  'Bullet Resist', 'Spirit Resist', 'Melee Resist', 'Debuff Resist', 'Slow Resist',
  'Move Speed', 'Sprint Speed', 'Stamina', 'Stamina Recovery', 'Dash Distance',
  'Spirit Power', 'Spirit Lifesteal', 'Ability Range', 'Ability Duration', 'Ability Cooldown Reduction',
];

export type ItemCategory = 'shop' | 'brawl' | 'seasonal';

export interface CatalogItem {
  item: Item;
  category: ItemCategory;
  stats: string[];
  /** The API has no official name yet, so the name comes from the class name. */
  derivedName: boolean;
}

function getStats(item: Item): string[] {
  const labels = new Set<string>();
  for (const section of item.tooltip_sections ?? []) {
    for (const attributes of section.section_attributes ?? []) {
      const keys = [
        ...(attributes.properties ?? []),
        ...(attributes.elevated_properties ?? []),
        ...(attributes.important_properties ?? []),
      ];
      for (const key of keys) {
        const property = item.properties?.[key];
        if (property?.label && parseFloat(String(property.value))) labels.add(property.label.trim());
      }
    }
  }
  return STAT_LABELS.filter((label) => labels.has(label));
}

function nameFromClassName(className: string): string {
  return className
    .replace(/^upgrade_/, '')
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function toCatalogItem(item: Item): CatalogItem {
  const derivedName = item.name === item.class_name;
  let category: ItemCategory = 'shop';
  if (isSeasonalItem(item)) category = 'seasonal';
  else if (item.item_tier === STREET_BRAWL_TIER) category = 'brawl';
  return {
    item: derivedName ? { ...item, name: nameFromClassName(item.class_name) } : item,
    category,
    stats: getStats(item),
    derivedName,
  };
}

/** Every item a player can get, sorted by name. */
export async function fetchCatalog(): Promise<CatalogItem[]> {
  const res = await fetch(ITEMS_API_URL);
  if (!res.ok) throw new Error(`Failed to load items: ${res.status}`);
  const items: Item[] = await res.json();
  return items
    .filter((i) => i.type === 'upgrade' && i.shopable && !i.disabled)
    .map(toCatalogItem)
    .sort((a, b) => a.item.name.localeCompare(b.item.name));
}
