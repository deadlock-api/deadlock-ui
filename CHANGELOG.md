# Changelog

## [1.8.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.7.0...deadlock-ui-v1.8.0) (2026-12-23)


### Features

* support seasonal items and improve the docs catalog ([#38](https://github.com/deadlock-api/deadlock-ui/issues/38)) ([d64526e](https://github.com/deadlock-api/deadlock-ui/commit/d64526e13a9fc720c0bd25e5cc03ae18dbe5dbb1))

## [1.7.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.6.0...deadlock-ui-v1.7.0) (2026-10-12)


### Features

* **dl-item-card:** support corrupted items ([#36](https://github.com/deadlock-api/deadlock-ui/issues/36)) ([2b61543](https://github.com/deadlock-api/deadlock-ui/commit/2b615434958b5018c4f2e2e02c8368747ecc6681))

## [1.6.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.5.0...deadlock-ui-v1.6.0) (2026-10-03)


### Features

* **dl-item-card:** remove the Active tag ([b3d37a3](https://github.com/deadlock-api/deadlock-ui/commit/b3d37a38116ade22c48e89924d90b6bfbec4a31c))
* **dl-item-card:** render active item icons as circles ([8f218b2](https://github.com/deadlock-api/deadlock-ui/commit/8f218b2b52cd0b8cf74e42165f3046bc339010d5))
* **dl-item-card:** shape active card top around the round icon ([0b13e7f](https://github.com/deadlock-api/deadlock-ui/commit/0b13e7fe37c95171c122929c2d5a17a756671396))
* **dl-item-tooltip:** use the in-game backer art for the tooltip body ([45f0dca](https://github.com/deadlock-api/deadlock-ui/commit/45f0dcadd1af0efafdff3603d01b7e85a491f666))
* **dl-shop-panel:** add a loading slot to replace the loading text ([7a78f1d](https://github.com/deadlock-api/deadlock-ui/commit/7a78f1db6499df89ad5df8ddeec7c114f933dbd3))
* **dl-shop-panel:** center tier prices on the background plates ([e788c42](https://github.com/deadlock-api/deadlock-ui/commit/e788c42b5024acc76db0dc4201a6bd0518fb3052))
* **dl-shop-panel:** drop the thousands separator from tier prices ([87b54ae](https://github.com/deadlock-api/deadlock-ui/commit/87b54ae4de3fea32cd070853d169ff10be6d1b9c))


### Bug Fixes

* **dl-item-card:** discard stale tooltip position results ([4b06988](https://github.com/deadlock-api/deadlock-ui/commit/4b0698859b7aa2f9063cfad44757b865fd06a64a))
* **dl-item-card:** stop tooltip open/close loop on hover ([a639dc4](https://github.com/deadlock-api/deadlock-ui/commit/a639dc4d3e6aaa20993f54eeb3749895fa54a833))

## [1.5.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.4.1...deadlock-ui-v1.5.0) (2026-07-24)


### Features

* add dl-hero-card and dl-hero-minimap-icon components ([#31](https://github.com/deadlock-api/deadlock-ui/issues/31)) ([84d2921](https://github.com/deadlock-api/deadlock-ui/commit/84d292177369caf82ff20caaaf7a3aa384de7407))

## [1.4.1](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.4.0...deadlock-ui-v1.4.1) (2026-07-20)


### Bug Fixes

* **dl-item-card:** derive item name from language map to avoid stale names ([#29](https://github.com/deadlock-api/deadlock-ui/issues/29)) ([d41067f](https://github.com/deadlock-api/deadlock-ui/commit/d41067f3f40f52856344f965f6d07012ceef1012))

## [1.4.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.3.2...deadlock-ui-v1.4.0) (2026-06-02)


### Features

* **dl-item-tooltip:** restore in-game tooltip styling ([6e369f5](https://github.com/deadlock-api/deadlock-ui/commit/6e369f5cc111559e0c09520e317d46180d837842))

## [1.3.2](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.3.1...deadlock-ui-v1.3.2) (2026-05-24)


### Bug Fixes

* **api:** update API base URLs to v1 for consistency and accuracy ([98b2f03](https://github.com/deadlock-api/deadlock-ui/commit/98b2f03b34830604f751f001a8f5ad56e9c49f5e))

## [1.3.1](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.3.0...deadlock-ui-v1.3.1) (2026-05-21)


### Bug Fixes

* **dl-item-card:** correct shop proportions and add font local() fallbacks ([5808eb6](https://github.com/deadlock-api/deadlock-ui/commit/5808eb60b5f978d64be3f3bc7425e4d9cb639350)), closes [#18](https://github.com/deadlock-api/deadlock-ui/issues/18)

## [1.3.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.2.3...deadlock-ui-v1.3.0) (2026-05-16)


### Features

* **dl-item-card:** add icon variant for compact item rendering ([46ac370](https://github.com/deadlock-api/deadlock-ui/commit/46ac370d76e1b08725265620ad047c58383538ac))

## [1.2.3](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.2.2...deadlock-ui-v1.2.3) (2026-05-02)


### Bug Fixes

* **dl-shop-panel:** adjust weapon grid to match new background ([#13](https://github.com/deadlock-api/deadlock-ui/issues/13)) ([a37f31a](https://github.com/deadlock-api/deadlock-ui/commit/a37f31a6d864941bf9357a8da274de7a5893898c))

## [1.2.2](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.2.1...deadlock-ui-v1.2.2) (2026-04-21)


### Bug Fixes

* **core:** fix broken dist/esm/index.js entry refs + add Next.js debug app ([3275125](https://github.com/deadlock-api/deadlock-ui/commit/3275125a24657f301180d467f7be13218bddd126))
* **dl-item-tooltip:** always spread important stat boxes full-width equally ([6524f49](https://github.com/deadlock-api/deadlock-ui/commit/6524f49a7a8d390e393c7b612b05cb5e4dd9f69f))
* **dl-item-tooltip:** capitalize section type labels for consistency ([e7decdf](https://github.com/deadlock-api/deadlock-ui/commit/e7decdff6116061b50f7c7287c45e023efd09123))
* **dl-item-tooltip:** preserve API section order instead of forcing innates first ([d067078](https://github.com/deadlock-api/deadlock-ui/commit/d0670781872ff4e4344a820d00791474917c968b))
* **dl-item-tooltip:** update component label texts for clarity ([79bba95](https://github.com/deadlock-api/deadlock-ui/commit/79bba956abda5573b3250ba8f2b4c35e7f7e1bfa))

## [1.2.1](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.2.0...deadlock-ui-v1.2.1) (2026-04-20)


### Bug Fixes

* **core:** strip stencil lazy-load dynamic import from custom-elements build ([307e5eb](https://github.com/deadlock-api/deadlock-ui/commit/307e5eb73f41643c2a870bb93af60ad99e1713b4))

## [1.2.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.1.0...deadlock-ui-v1.2.0) (2026-04-10)


### Features

* **dl-item-card:** add slot support and per-card tooltip-trigger prop ([#6](https://github.com/deadlock-api/deadlock-ui/issues/6)) ([6a83257](https://github.com/deadlock-api/deadlock-ui/commit/6a83257843ea225305586f3022ad6bf272551150))

## [1.1.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.0.1...deadlock-ui-v1.1.0) (2026-04-10)


### Features

* **dl-item-tooltip:** add standalone item fetching support ([ca16285](https://github.com/deadlock-api/deadlock-ui/commit/ca1628503ad326f4e23a5058499f12de08ea6550))

## [1.0.1](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v1.0.0...deadlock-ui-v1.0.1) (2026-04-07)


### Bug Fixes

* prevent duplicate unit suffix in item tooltip property values ([0324733](https://github.com/deadlock-api/deadlock-ui/commit/03247338be4c2a21b30bae6e73c38402ffa93be9))

## [1.0.0](https://github.com/deadlock-api/deadlock-ui/compare/deadlock-ui-v0.1.0...deadlock-ui-v1.0.0) (2026-04-06)


### ⚠ BREAKING CHANGES

* `tooltip-behavior` is now `tooltip-trigger` with values `"hover"` | `"click"` | `"none"` (previously `"tooltip"` | `"popover"` | `"none"`).

### Features

* add item-name-language prop for independent name localization ([347dc68](https://github.com/deadlock-api/deadlock-ui/commit/347dc682dbebea7a56640ba857f39a389e634c95))
* add ItemClassName type with codegen and class names catalog page ([d9e61db](https://github.com/deadlock-api/deadlock-ui/commit/d9e61db7c8ea32bfaf46422e60d52bad5411be45))
* add tier price labels and runtime font injection for Shadow DOM ([d7b6c0e](https://github.com/deadlock-api/deadlock-ui/commit/d7b6c0e1a937173c281be23bbc947f162f5d865f))
* add upgrade chain highlight and component info in tooltips ([1231090](https://github.com/deadlock-api/deadlock-ui/commit/12310909300856fa18831b77e919b74aabbf151a))
* display cooldown in ability section header of item tooltip ([2682a33](https://github.com/deadlock-api/deadlock-ui/commit/2682a3374c62934861689307d977b74d82dbb9a4))
* highlight upgrade chain on item hover in shop panel ([31bdb18](https://github.com/deadlock-api/deadlock-ui/commit/31bdb1899b372b1f3af4702e79b67a3adb3bad51))
* show parent items in tooltip and improve component items layout ([9277790](https://github.com/deadlock-api/deadlock-ui/commit/9277790be7208ab48f8d98f31328f5d77726678c))


### Bug Fixes

* add repository field to package.json for npm publish ([2d34843](https://github.com/deadlock-api/deadlock-ui/commit/2d348434276896bc281c9c67cfcc639bb9ac681d))
* **core:** expose dist/components in package exports ([e15c227](https://github.com/deadlock-api/deadlock-ui/commit/e15c2273510376e72be6757f845a726d62351345))
* ensure open tooltip renders above related highlighted cards ([5ccfe99](https://github.com/deadlock-api/deadlock-ui/commit/5ccfe997450d4a2720a53698d3a96be724acb613))
* export DlItemCardCustomEvent type from core package ([8e78825](https://github.com/deadlock-api/deadlock-ui/commit/8e7882507d4f276ae2d22ee465b135f31816ffbe))
* group regular properties inside important stats block in tooltip ([12f7562](https://github.com/deadlock-api/deadlock-ui/commit/12f756232d0a0c6c76be4f73a5d967c4bd1d1abb))
* include repo.config.mjs in Docker build context ([4d43f0b](https://github.com/deadlock-api/deadlock-ui/commit/4d43f0b7b2d81e28abbe395e9954a842025e06d8))
* inject fonts from dl-item-card so fonts load without dl-provider ([10d58d5](https://github.com/deadlock-api/deadlock-ui/commit/10d58d5054dd8fccd4238392c1839515a819a0cd))
* match tier price font sizes to prevent shop layout overflow ([021f32f](https://github.com/deadlock-api/deadlock-ui/commit/021f32f4d5ecaecbe2284da86f5f736297c3e1fd))
* prevent tier-price text from flashing over item tooltips ([ab031bb](https://github.com/deadlock-api/deadlock-ui/commit/ab031bb2b056940a1361c3b294a1a3c7589cd851))
* react to language changes instantly in shop panel and item grid ([3affcd5](https://github.com/deadlock-api/deadlock-ui/commit/3affcd5ead648c17ee9ff794e9753b4edacb4756))
* remove stale assets copy from docs build after CDN migration ([919033b](https://github.com/deadlock-api/deadlock-ui/commit/919033b6c06ce6725976672909b3b4039930eba1))
* render status effects and conditional flags in tooltip important stats ([a7e2aaf](https://github.com/deadlock-api/deadlock-ui/commit/a7e2aaf8a73bbc22a601328fe285b973648de56b))
* resolve parent items and text alignment for standalone usage ([a6491fe](https://github.com/deadlock-api/deadlock-ui/commit/a6491fe63ab4b5f72018388252a28400c35d1ed1))
* sort items by display name to match in-game ordering ([25a8658](https://github.com/deadlock-api/deadlock-ui/commit/25a8658e43b93e96ccad44c0c8123cc2c2cf83ac))
* use 2-column grid for important stats to match in-game layout ([6187c9b](https://github.com/deadlock-api/deadlock-ui/commit/6187c9b8ec889ad781b1ba3f48b8c3199f843b72))
* **vue:** add .js extensions to ESM imports for Node.js resolution ([9d6652c](https://github.com/deadlock-api/deadlock-ui/commit/9d6652cd4ff468892f0b13c1a3bd1dbc8620fd98))
* **vue:** auto-register custom elements on component import ([ddbc3d8](https://github.com/deadlock-api/deadlock-ui/commit/ddbc3d84476dc79fe41602cc98989ff5d3f4fc88))


### Code Refactoring

* rename tooltip-behavior to tooltip-trigger and add tooltip-follow-cursor ([57be002](https://github.com/deadlock-api/deadlock-ui/commit/57be00235b40c0a0338d4b43a043fae09b199fd5))

## Changelog
