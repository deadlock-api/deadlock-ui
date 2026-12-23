import React, { useEffect, useMemo, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import type { Hero } from '../../../packages/core/src/types';
import { CatalogTabs, DataElement, OptionGroup, SelectionPanel, styles, useTabParam } from '../components/Catalog';

const HEROES_API_URL = 'https://api.deadlock-api.com/v1/assets/heroes?language=english&only_active=true';

/** The fields of the API entry this page uses on top of what the components consume. */
type HeroEntry = Hero & { hero_type?: string | null; complexity?: number | null; gun_tag?: string | null };

const TABS: { id: 'cards' | 'minimap'; label: string; tag: string }[] = [
  { id: 'cards', label: 'Cards', tag: 'dl-hero-card' },
  { id: 'minimap', label: 'Minimap Icons', tag: 'dl-hero-minimap-icon' },
];

const NO_FILTERS = { search: '', type: '', complexity: '', gun: '' };
type Filters = typeof NO_FILTERS;

function getType(hero: HeroEntry): string {
  return hero.hero_type || 'other';
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function matches(hero: HeroEntry, filters: Filters): boolean {
  const query = filters.search.trim().toLowerCase();
  if (query && !hero.name.toLowerCase().includes(query) && !hero.class_name.includes(query) && String(hero.id) !== query) return false;
  if (filters.type && getType(hero) !== filters.type) return false;
  if (filters.complexity && String(hero.complexity) !== filters.complexity) return false;
  return !filters.gun || hero.gun_tag === filters.gun;
}

function Heroes(): React.JSX.Element {
  const [heroes, setHeroes] = useState<HeroEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [tab, setTab] = useTabParam(TABS);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [selected, setSelected] = useState<HeroEntry | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(HEROES_API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load heroes: ${res.status}`);
        return res.json();
      })
      .then((data: HeroEntry[]) => {
        if (cancelled) return;
        setHeroes(
          data
            .filter((h) => h.player_selectable && !h.disabled && !h.in_development)
            .sort((a, b) => a.name.localeCompare(b.name)),
        );
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const all = heroes ?? [];
  const visible = useMemo(() => (heroes ?? []).filter((h) => matches(h, filters)), [heroes, filters]);
  const types = [...new Set(all.map(getType))].sort();
  const complexities = [...new Set(all.flatMap((h) => h.complexity ?? []))].sort();
  const guns = [...new Set(all.flatMap((h) => h.gun_tag || []))].sort();
  const hasFilters = Object.values(filters).some(Boolean);
  const { tag } = TABS.find((t) => t.id === tab)!;

  const setFilter = (key: keyof Filters) => (value: string) => setFilters((current) => ({ ...current, [key]: value }));

  let status = `${visible.length} of ${all.length} heroes`;
  if (error) status = 'Failed to load heroes from the Deadlock API. Try reloading the page.';
  else if (!heroes) status = 'Loading heroes from the Deadlock API...';
  else if (!visible.length) status = 'No heroes match these filters.';

  return (
    <Layout title="Heroes" description="Browse every Deadlock hero and copy the code to show it">
      <main className={`${styles.page} ${styles.heroPage}`}>
        <h1>Heroes</h1>
        <p className={styles.muted}>Click a hero to get the code.</p>

        <CatalogTabs label="Hero components" tabs={TABS} active={tab} onSelect={setTab} />

        <div role="tabpanel" id="catalog-panel" aria-labelledby={`tab-${tab}`}>
          <p className={styles.hint}>
            Playable heroes, rendered with <Link to={`/docs/components/${tag}`}>{tag}</Link>.
          </p>

          <div className={styles.filters}>
            <input
              type="search"
              className={`${styles.field} ${styles.search}`}
              aria-label="Search heroes"
              placeholder="Search by name, class name or ID..."
              value={filters.search}
              onChange={(e) => setFilter('search')(e.target.value)}
            />
            {!!all.length && (
              <>
                <OptionGroup
                  label="Type"
                  options={types.map((t) => ({ value: t, label: capitalize(t) }))}
                  value={filters.type}
                  onChange={setFilter('type')}
                />
                <select
                  className={styles.field}
                  aria-label="Complexity"
                  value={filters.complexity}
                  onChange={(e) => setFilter('complexity')(e.target.value)}
                >
                  <option value="">Any complexity</option>
                  {complexities.map((c) => <option key={c} value={c}>Complexity {c}</option>)}
                </select>
                <select className={styles.field} aria-label="Weapon" value={filters.gun} onChange={(e) => setFilter('gun')(e.target.value)}>
                  <option value="">Any weapon</option>
                  {guns.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </>
            )}
          </div>

          <div className={styles.status}>
            <span role="status">{status}</span>
            {hasFilters && (
              <button type="button" className={styles.clear} onClick={() => setFilters(NO_FILTERS)}>Clear filters</button>
            )}
          </div>

          {types.map((type) => {
            const typeHeroes = visible.filter((h) => getType(h) === type);
            if (!typeHeroes.length) return null;
            return (
              <section key={type} className={styles.section}>
                <h2>{capitalize(type)}</h2>
                <div className={`${styles.grid} ${styles.heroGrid}`}>
                  {typeHeroes.map((hero) => (
                    <button
                      key={hero.class_name}
                      type="button"
                      className={styles.card}
                      aria-pressed={selected?.id === hero.id}
                      onClick={() => setSelected((current) => (current?.id === hero.id ? null : hero))}
                    >
                      <DataElement key={tag} tag={tag} dataProp="heroData" data={hero} />
                      <span className={styles.caption}>{hero.name}</span>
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
            details={`${selected.class_name} · ID ${selected.id}`}
            tag={tag}
            classNameProp="heroClassName"
            className={selected.class_name}
            onClose={() => setSelected(null)}
          />
        )}
      </main>
    </Layout>
  );
}

export default Heroes;
