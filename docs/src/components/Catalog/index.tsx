import React, { useEffect, useRef, useState } from 'react';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

export { styles };

const FRAMEWORKS = [
  { value: 'html', label: 'HTML' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
];

export interface Tab<T extends string> {
  id: T;
  label: string;
  count?: number;
}

/** Tab state kept in the `tab` query param, so a tab can be linked to. The first tab is the default. */
export function useTabParam<T extends string>(tabs: Tab<T>[]): [T, (id: T) => void] {
  const [tab, setTab] = useState(tabs[0].id);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('tab');
    const match = tabs.find((t) => t.id === requested);
    if (match) setTab(match.id);
  }, []);

  const selectTab = (id: T) => {
    setTab(id);
    const url = new URL(window.location.href);
    if (id === tabs[0].id) url.searchParams.delete('tab');
    else url.searchParams.set('tab', id);
    window.history.replaceState(window.history.state, '', url);
  };

  return [tab, selectTab];
}

interface CatalogTabsProps<T extends string> {
  label: string;
  tabs: Tab<T>[];
  active: T;
  onSelect: (id: T) => void;
}

/** Tab list for a panel with the id `catalog-panel`. */
export function CatalogTabs<T extends string>({ label, tabs, active, onSelect }: CatalogTabsProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    onSelect(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className={styles.tabs} role="tablist" aria-label={label}>
      {tabs.map((tab, index) => (
        <button
          key={tab.id}
          ref={(el) => {
            refs.current[index] = el;
          }}
          type="button"
          role="tab"
          id={`tab-${tab.id}`}
          aria-selected={active === tab.id}
          aria-controls="catalog-panel"
          tabIndex={active === tab.id ? 0 : -1}
          className={styles.tab}
          onClick={() => onSelect(tab.id)}
          onKeyDown={(event) => onKeyDown(event, index)}
        >
          {tab.label}
          {tab.count != null && <span className={styles.count}>{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

interface OptionGroupProps {
  label: string;
  options: { value: string; label: string; color?: string }[];
  value: string;
  onChange: (value: string) => void;
  /** Clicking the pressed option again turns it off. */
  clearable?: boolean;
}

export function OptionGroup({ label, options, value, onChange, clearable = true }: OptionGroupProps) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.option}
          style={{ '--option-color': option.color } as React.CSSProperties}
          aria-pressed={value === option.value}
          onClick={() => onChange(clearable && value === option.value ? '' : option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

interface DataElementProps {
  tag: string;
  dataProp: string;
  data: unknown;
  attributes?: Record<string, string>;
}

/** Renders a web component that takes its data as an object. */
export function DataElement({ tag, dataProp, data, attributes }: DataElementProps) {
  const ref = useRef<HTMLElement>(null);
  // Objects only reach a web component as a property, not as an attribute
  useEffect(() => {
    if (ref.current) Object.assign(ref.current, { [dataProp]: data });
  }, [dataProp, data]);
  return React.createElement(tag, { ref, ...attributes });
}

interface SelectionPanelProps {
  name: string;
  details: string;
  tag: string;
  /** Name of the `class-name` prop in the React and Vue wrappers. */
  classNameProp: string;
  className: string;
  onClose: () => void;
}

/** Bar pinned to the bottom of the page with the code that renders the selected entry. */
export function SelectionPanel({ name, details, tag, classNameProp, className, onClose }: SelectionPanelProps) {
  const [framework, setFramework] = useState('html');

  const wrapper = tag.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join('');
  let code = `<${tag} class-name="${className}"></${tag}>`;
  if (framework === 'react') code = `<${wrapper} ${classNameProp}="${className}" />`;
  if (framework === 'vue') code = `<${wrapper} ${classNameProp.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}="${className}" />`;

  return (
    <aside className={styles.selection} aria-label="Selection">
      <div className={styles.selectionHeader}>
        <div className={styles.selectionTitle}>
          <strong>{name}</strong>
          <span>{details}</span>
        </div>
        <OptionGroup label="Framework" options={FRAMEWORKS} value={framework} onChange={setFramework} clearable={false} />
        <button type="button" className={styles.clear} onClick={onClose}>Close</button>
      </div>
      <CodeBlock language={framework === 'react' ? 'jsx' : 'html'}>{code}</CodeBlock>
    </aside>
  );
}
