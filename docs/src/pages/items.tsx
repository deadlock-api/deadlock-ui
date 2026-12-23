import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import type { Item } from '../../../packages/core/src/types';
import { fetchCatalog, type CatalogItem, type ItemCategory } from '../utils/items';
import { CatalogTabs, DataElement, OptionGroup, SelectionPanel, styles, useTabParam } from '../components/Catalog';

const TABS: { id: ItemCategory; label: string }[] = [
  { id: 'shop', label: 'Shop' },
  { id: 'brawl', label: 'Street Brawl' },
  { id: 'seasonal', label: 'Seasonal' },
];

const SLOTS = [
  { value: 'weapon', label: 'Weapon', color: '#d29e5a' },
  { value: 'vitality', label: 'Vitality', color: '#6fb05c' },
  { value: 'spirit', label: 'Spirit', color: '#b07fd6' },
];

const TYPES = [
  { value: 'active', label: 'Active' },
  { value: 'passive', label: 'Passive' },
  { value: 'imbue', label: 'Imbue' },
];

const NO_FILTERS = { search: '', slot: '', tier: '', type: '', stat: '' };
type Filters = typeof NO_FILTERS;

function matches({ item, stats }: CatalogItem, filters: Filters): boolean {
  const query = filters.search.trim().toLowerCase();
  if (query && !item.name.toLowerCase().includes(query) && !item.class_name.includes(query)) return false;
  if (filters.slot && item.item_slot_type !== filters.slot) return false;
  if (filters.tier && String(item.item_tier) !== filters.tier) return false;
  if (filters.type === 'active' && !item.is_active_item) return false;
  if (filters.type === 'passive' && item.is_active_item) return false;
  if (filters.type === 'imbue' && !item.imbue) return false;
  return !filters.stat || stats.includes(filters.stat);
}

function TabHint({ tab, derivedNames }: { tab: ItemCategory; derivedNames: boolean }) {
  if (tab === 'shop') {
    return <p className={styles.hint}>The regular shop, as listed by <Link to="/docs/components/dl-shop-panel">dl-shop-panel</Link>.</p>;
  }
  if (tab === 'brawl') {
    return <p className={styles.hint}>Items exclusive to Street Brawl. They are not listed by dl-shop-panel, and the 9999 price comes from the API as a placeholder.</p>;
  }
  return (
    <p className={styles.hint}>
      Temporary event items, hidden from the shop components unless{' '}
      <Link to="/docs/components/dl-provider">dl-provider</Link> sets <code>show-seasonal-items</code>.
      {derivedNames && ' The API has no official names for them yet, so the names here come from the class names.'}
    </p>
  );
}

function Items(): React.JSX.Element {
  const [catalog, setCatalog] = useState<CatalogItem[] | null>(null);
  const [error, setError] = useState(false);
  const [tab, setTab] = useTabParam(TABS);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [selected, setSelected] = useState<Item | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCatalog().then(
      (items) => !cancelled && setCatalog(items),
      () => !cancelled && setError(true),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  const tabItems = useMemo(() => (catalog ?? []).filter((i) => i.category === tab), [catalog, tab]);
  const visible = useMemo(() => tabItems.filter((i) => matches(i, filters)), [tabItems, filters]);
  const tiers = useMemo(() => [...new Set(tabItems.map((i) => i.item.item_tier))].sort(), [tabItems]);
  const stats = useMemo(() => [...new Set(tabItems.flatMap((i) => i.stats))].sort(), [tabItems]);
  const hasFilters = Object.values(filters).some(Boolean);

  const setFilter = (key: keyof Filters) => (value: string) => setFilters((current) => ({ ...current, [key]: value }));

  const selectTab = (id: ItemCategory) => {
    setTab(id);
    setSelected(null);
    // Tiers and stats differ between tabs, so keeping them could leave a filter with no control to undo it
    setFilters((current) => ({ ...current, tier: '', stat: '' }));
  };

  let status = `${visible.length} of ${tabItems.length} items`;
  if (error) status = 'Failed to load items from the Deadlock API. Try reloading the page.';
  else if (!catalog) status = 'Loading items from the Deadlock API...';
  else if (!tabItems.length) status = 'There are no items of this kind in the game right now.';
  else if (!visible.length) status = 'No items match these filters.';

  return (
    <Layout title="Items" description="Browse every Deadlock item and copy the code to show it">
      <main className={styles.page}>
        <h1>Items</h1>
        <p className={styles.muted}>Hover an item to see its tooltip. Click it to get the code.</p>

        <CatalogTabs
          label="Item categories"
          tabs={TABS.map((t) => ({ ...t, count: catalog?.filter((i) => i.category === t.id).length }))}
          active={tab}
          onSelect={selectTab}
        />

        <div role="tabpanel" id="catalog-panel" aria-labelledby={`tab-${tab}`}>
          <TabHint tab={tab} derivedNames={tabItems.some((i) => i.derivedName)} />

          <div className={styles.filters}>
            <input
              type="search"
              className={`${styles.field} ${styles.search}`}
              aria-label="Search items"
              placeholder="Search by name or class name..."
              value={filters.search}
              onChange={(e) => setFilter('search')(e.target.value)}
            />
            <OptionGroup label="Slot" options={SLOTS} value={filters.slot} onChange={setFilter('slot')} />
            {tiers.length > 1 && (
              <OptionGroup
                label="Tier"
                options={tiers.map((t) => ({ value: String(t), label: `T${t}` }))}
                value={filters.tier}
                onChange={setFilter('tier')}
              />
            )}
            <OptionGroup label="Type" options={TYPES} value={filters.type} onChange={setFilter('type')} />
            <select className={styles.field} aria-label="Stat" value={filters.stat} onChange={(e) => setFilter('stat')(e.target.value)}>
              <option value="">Any stat</option>
              {stats.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className={styles.status}>
            <span role="status">{status}</span>
            {hasFilters && (
              <button type="button" className={styles.clear} onClick={() => setFilters(NO_FILTERS)}>Clear filters</button>
            )}
          </div>

          {tiers.map((tier) => {
            const tierItems = visible.filter((i) => i.item.item_tier === tier);
            if (!tierItems.length) return null;
            const cost = tierItems[0].item.cost;
            return (
              <section key={tier} className={styles.section}>
                {tiers.length > 1 && (
                  <h2>
                    Tier {tier}
                    {cost != null && <span className={styles.sectionNote}>{cost.toLocaleString('en-US')} souls</span>}
                  </h2>
                )}
                <div className={styles.grid}>
                  {SLOTS.flatMap((slot) => tierItems.filter((i) => i.item.item_slot_type === slot.value)).map(({ item }) => (
                    <button
                      key={item.class_name}
                      type="button"
                      className={styles.card}
                      aria-label={item.name}
                      aria-pressed={selected?.class_name === item.class_name}
                      onClick={() => setSelected((current) => (current?.class_name === item.class_name ? null : item))}
                    >
                      <DataElement tag="dl-item-card" dataProp="itemData" data={item} attributes={{ 'hover-effect': 'scale' }} />
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {selected && (
          <SelectionPanel
            name={selected.name}
            details={selected.class_name}
            tag="dl-item-card"
            classNameProp="itemClassName"
            className={selected.class_name}
            onClose={() => setSelected(null)}
          />
        )}
      </main>
    </Layout>
  );
}

export default Items;
