import type { Item } from '../types';

/** Default of `show-seasonal-items` on `dl-provider`. Change it here to turn event items on or off everywhere. */
export const SHOW_SEASONAL_ITEMS = false;

const SEASONAL_IMAGE_PATH = '/items/seasonal/';

type ItemImages = Partial<Pick<Item, 'image' | 'image_webp' | 'shop_image' | 'shop_image_webp'>>;

/**
 * Whether an item belongs to a temporary event (e.g. Christmas). The API has no flag for these items and
 * reports them as regular shop items, so they are recognized by the folder their images live in.
 */
export function isSeasonalItem(item: ItemImages): boolean {
  return [item.shop_image_webp, item.shop_image, item.image_webp, item.image]
    .some(url => url?.includes(SEASONAL_IMAGE_PATH));
}

/** Whether an item should be listed, given the seasonal items setting. */
export function isItemVisible(item: ItemImages, showSeasonalItems: boolean = SHOW_SEASONAL_ITEMS): boolean {
  return showSeasonalItems || !isSeasonalItem(item);
}
