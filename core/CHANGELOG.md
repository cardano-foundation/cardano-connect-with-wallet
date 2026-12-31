# Changelog

## [0.2.14](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.13...cardano-connect-with-wallet-core-v0.2.14) (2026-12-31)


### Features

* expose signTx, submitTx and the full CIP-30 API ([30e8579](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/30e8579cbaf2983d4f44d55d3ed1f4d543d626ef))


### Bug Fixes

* commit wallet session before notifying observers ([d4e7ef6](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/d4e7ef603622444155458d84410e7793c1e81446))
* encode messages as UTF-8 before signing ([b95cfd2](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/b95cfd208d0b680f4d577767ad37ff01f77b0fda))
* remove the closed wallets from the library ([cbc6720](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/cbc672032a6f63a32459374c272e39bdeebff65e))
* stop offering closed wallets that are not installed ([2940c8d](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/2940c8dbe1e9dfae78f0d9e586cb93d44adcdbdd))

## [0.2.13](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.12...cardano-connect-with-wallet-core-v0.2.13) (2026-10-22)


### Features

* add 1AM wallet to the wallet registry ([9a4f532](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/9a4f5320956ec6659a3aadd78ea4a37c4b8369aa))

## [0.2.12](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.11...cardano-connect-with-wallet-core-v0.2.12) (2026-05-16)


### Features

* enhance wallet configuration improve experience for potential contributions ([ee92a8e](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/ee92a8ea38ab182f129b3f1ef6c31dac3af83cc9))
* implement playwright test suite to cover critical paths ([a4b6741](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/a4b6741e602d1cf84fb0ccaba3a3599178207cf8))

## [0.2.11](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.10...cardano-connect-with-wallet-core-v0.2.11) (2026-05-05)


### Features

* use peerjs instead of meerkat for cip45 ([e4d8a4e](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/e4d8a4eab2409c95d591415979c61aa975bdfbd8))

## [0.2.10](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.9...cardano-connect-with-wallet-core-v0.2.10) (2026-03-24)


### Features

* add extensions to connect function to ensure cip30 extensions can be added based on user requirements ([77127f6](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/77127f64cea217a1234e47697d046ea4aa53f11d))

## [0.2.9](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.8...cardano-connect-with-wallet-core-v0.2.9) (2026-02-26)


### Bug Fixes

* typhon wallet does now show up correctly if available ([008ee7a](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/008ee7a7f722823db68020e1aaba3a3a68a77ea1))

## [0.2.8](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.7...cardano-connect-with-wallet-core-v0.2.8) (2025-04-24)


### Bug Fixes

* fix eternl url ([9ad902e](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/9ad902eb374f57347bd138d25ae22a307767e663))

## [0.2.7](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.6...cardano-connect-with-wallet-core-v0.2.7) (2025-04-24)


### Features

* add new wallets and mobile wallets ([932685d](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/932685deb4af6d8bf86649d57148a798fc771365))

## [0.2.6](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.5...cardano-connect-with-wallet-core-v0.2.6) (2025-03-14)


### Bug Fixes

* update dependencies ([ab0bac0](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/ab0bac0acc162540f444f262311adc77cac718e0))

## [0.2.5](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.4...cardano-connect-with-wallet-core-v0.2.5) (2024-03-13)


### Bug Fixes

* upgrade the versions and re-configure storybook ([19558fd](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/19558fd43acb53d4781419005d5aeca962c0a805))

## [0.2.4](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.3...cardano-connect-with-wallet-core-v0.2.4) (2023-11-22)


### Bug Fixes

* trigger new version to include a buxfix that was not aligned with conventional commits ([1bd758a](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/1bd758aa91e93431bde0b68372602947d6a31274))

## [0.2.3](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.2...cardano-connect-with-wallet-core-v0.2.3) (2023-08-10)


### Bug Fixes

* getRewardAddresses is not part of wallet object. Therefore checking the enable function ([8751130](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/875113097c374b7403fd3a6d31774a132cd282b5))

## [0.2.2](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.1...cardano-connect-with-wallet-core-v0.2.2) (2023-08-09)


### Bug Fixes

* remove unused check for isEnabled function and replace it for a check of getRewardAddresses ([156e720](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/156e720c06e56f9cf697a49f3c4175bf9590cbda))

## [0.2.1](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.2.0...cardano-connect-with-wallet-core-v0.2.1) (2023-07-11)


### Features

* add a pure js, html and css connect wallet button using the connect-with-wallet-core lib ([b257884](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/b25788439346076c7b86dafe14a93a5117da6519))
* upload core lib with version and with tag latest to GitHub pages ([213e924](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/213e9243e34b61f63f13296abd06cadefc77776b))

## [0.2.0](https://github.com/cardano-foundation/cardano-connect-with-wallet/compare/cardano-connect-with-wallet-core-v0.1.1...cardano-connect-with-wallet-core-v0.2.0) (2023-07-08)


### ⚠ BREAKING CHANGES

* refactor the libs into two modules which are both available as npm modules

### Features

* refactor the libs into two modules which are both available as npm modules ([008d523](https://github.com/cardano-foundation/cardano-connect-with-wallet/commit/008d52320f511aa85929cac31f2b5c7f21b140a2))
