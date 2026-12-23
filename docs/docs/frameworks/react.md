---
sidebar_position: 1
---

# React

## Install

```bash
npm install @deadlock-api/ui-react
```

## Usage

```tsx
import { DlProvider, DlItemCard, DlShopPanel } from '@deadlock-api/ui-react';

function App() {
  return (
    <DlProvider language="english" tooltipTrigger="hover">
      <DlItemCard itemClassName="upgrade_clip_size" hoverEffect="scale" />
      <DlShopPanel activeTab="spirit" />
    </DlProvider>
  );
}
```

All props are fully typed. Your editor will provide autocomplete for every attribute.
