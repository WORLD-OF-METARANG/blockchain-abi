<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | d92c47581f6c -->
<div dir="rtl" lang="fa-IR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / blockchain-abi" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/blockchain-abi" />
  <meta itemprop="programmingLanguage" content="Node.js >=22 ESM (`scripts/build-abi-registry.mjs`, `dist/index.{json,mjs,d.ts}`, `node:test`), 11 Arbitrum One (`42161`) Contract ABIs" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="fa-IR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**زبان‌های رسمی (۷/۷):** [English](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-036`):** رجیستری رسمی ABI شبکه Arbitrum One (`chainId: 42161`) و پایپ‌لاین بیلد قطعی SHA-256 (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) برای **متاورس رنگ (متارنگ)**. این مخزن ۱۱ فایل قدیمی `.abi`/`.json.txt` را از طریق `scripts/build-abi-registry.mjs` به خروجی استاندارد `dist/abis/*.abi.json`، ماژول تایپ‌دار ESM (`dist/index.mjs`، `dist/index.d.ts`) و `dist/index.json` (`bundle_sha256 = 19082e2373813c11...` با عبور ۲/۲ تست `node --test`) تبدیل می‌کند. تطبیق سه‌جانبه با `shared-contracts`، `shared-sdk` و قراردادهای زنده سالیدیتی مرحله `stage8a-web3` دو یافته `HIGH` را اثبات کرد: (۱) `SEC-ABI-01` — فایل `PSCToken.abi.json` در واقع ABI قدیمی `StepVestingWallet` است (`0/21` انطباق با `PSCToken` زنده)، `UniswapV3Liquidity.abi.json` مربوط به `UniswapV2Factory` (`createPair`/`getPair`، `0/7` انطباق با V3) است و `PSCTreasury`، `SupplyChainModule`، `MerkleAirdrop` و `token-psd` کاملاً غایب‌اند؛ (۲) `SEC-ABI-02` — هر ۱۱ AST با `shared-contracts` صددرصد برابرند اما به دلیل تفاوت سریال‌سازی فشرده JS در برابر فاصله‌دار Python هیچ‌یک از ۱۱ هش SHA-256 یکسان نیست (`19082e23...` در برابر `cf221a91...`) و `shared-sdk` سه قرارداد (`CitizenLevelsPele`، `LevelAssets1155`، `LevelRewardNFTLegacy`) را حذف کرده است.
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / blockchain-abi` (رجیستری رسمی ۱۱ قرارداد ABI شبکه Arbitrum One و ممیزی انطباق سه‌جانبه)

رجیستری رسمی ABI شبکه Arbitrum One (`chainId: 42161`) و پایپ‌لاین بیلد قطعی SHA-256 (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) برای **متاورس رنگ (متارنگ)**. این مخزن ۱۱ فایل قدیمی `.abi`/`.json.txt` را از طریق `scripts/build-abi-registry.mjs` به خروجی استاندارد `dist/abis/*.abi.json`، ماژول تایپ‌دار ESM (`dist/index.mjs`، `dist/index.d.ts`) و `dist/index.json` (`bundle_sha256 = 19082e2373813c11...` با عبور ۲/۲ تست `node --test`) تبدیل می‌کند. تطبیق سه‌جانبه با `shared-contracts`، `shared-sdk` و قراردادهای زنده سالیدیتی مرحله `stage8a-web3` دو یافته `HIGH` را اثبات کرد: (۱) `SEC-ABI-01` — فایل `PSCToken.abi.json` در واقع ABI قدیمی `StepVestingWallet` است (`0/21` انطباق با `PSCToken` زنده)، `UniswapV3Liquidity.abi.json` مربوط به `UniswapV2Factory` (`createPair`/`getPair`، `0/7` انطباق با V3) است و `PSCTreasury`، `SupplyChainModule`، `MerkleAirdrop` و `token-psd` کاملاً غایب‌اند؛ (۲) `SEC-ABI-02` — هر ۱۱ AST با `shared-contracts` صددرصد برابرند اما به دلیل تفاوت سریال‌سازی فشرده JS در برابر فاصله‌دار Python هیچ‌یک از ۱۱ هش SHA-256 یکسان نیست (`19082e23...` در برابر `cf221a91...`) و `shared-sdk` سه قرارداد (`CitizenLevelsPele`، `LevelAssets1155`، `LevelRewardNFTLegacy`) را حذف کرده است.

> **اعلان امنیتی و مخزن عمومی:** هرگز کلیدهای خصوصی (Private Key)، عبارت‌های بازیابی، کلیدهای RPC عملیاتی، فایل‌های `.env` محرمانه یا اعتبارنامه‌های رمزنگاری‌نشده را در شاخه‌ها، ایشوها یا Pull Requestهای عمومی ثبت نکنید. آسیب‌پذیری‌های قرارداد هوشمند و DeFi را صرفاً به‌صورت محرمانه مطابق `SECURITY.md` گزارش دهید.

---

## ۱. نقش معماری و طبقه‌بندی حاکمیتی چهاربعدی (4D Taxonomy)

رجیستری رسمی ABI شبکه Arbitrum One (`chainId: 42161`) و پایپ‌لاین بیلد قطعی SHA-256 (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) برای **متاورس رنگ (متارنگ)**. این مخزن ۱۱ فایل قدیمی `.abi`/`.json.txt` را از طریق `scripts/build-abi-registry.mjs` به خروجی استاندارد `dist/abis/*.abi.json`، ماژول تایپ‌دار ESM (`dist/index.mjs`، `dist/index.d.ts`) و `dist/index.json` (`bundle_sha256 = 19082e2373813c11...` با عبور ۲/۲ تست `node --test`) تبدیل می‌کند. تطبیق سه‌جانبه با `shared-contracts`، `shared-sdk` و قراردادهای زنده سالیدیتی مرحله `stage8a-web3` دو یافته `HIGH` را اثبات کرد: (۱) `SEC-ABI-01` — فایل `PSCToken.abi.json` در واقع ABI قدیمی `StepVestingWallet` است (`0/21` انطباق با `PSCToken` زنده)، `UniswapV3Liquidity.abi.json` مربوط به `UniswapV2Factory` (`createPair`/`getPair`، `0/7` انطباق با V3) است و `PSCTreasury`، `SupplyChainModule`، `MerkleAirdrop` و `token-psd` کاملاً غایب‌اند؛ (۲) `SEC-ABI-02` — هر ۱۱ AST با `shared-contracts` صددرصد برابرند اما به دلیل تفاوت سریال‌سازی فشرده JS در برابر فاصله‌دار Python هیچ‌یک از ۱۱ هش SHA-256 یکسان نیست (`19082e23...` در برابر `cf221a91...`) و `shared-sdk` سه قرارداد (`CitizenLevelsPele`، `LevelAssets1155`، `LevelRewardNFTLegacy`) را حذف کرده است.

| بُعد حاکمیتی | مقدار راستی‌آزمایی‌شده از کد منبع | مرجع رسمی |
| :--- | :--- | :--- |
| **Repository ID & Package** | `REPO-036` · `WORLD-OF-METARANG/blockchain-abi` · `@world-of-metarang/blockchain-abi` (v`1.1.0`) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 1 — Science Branch** | `blockchain-cryptography` (Web3, Tokenomics, DeFi & Arbitrum ABI) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 2 — Execution Plane** | OnChain-Web3-Arbitrum (`declarative-schema-or-ci`) | `repo-topology/topology/repos.json` |
| **Dimension 3 — Criticality Tier** | `Tier-1-Mission-Critical` | `executive-specs/architecture/org-40-taxonomy.json` |
| **Dimension 4 — Audit Version & Readiness** | `AUDIT-v2026.12.19-R3` · **`89%`** | `audit-engine` Forensic Vault |
| **Baseline Commit SHA (`origin/main`)** | `b0b6cb5dbc642be5fe6e8b746068f88ffb883533` | `git rev-parse origin/main` |
| **Codebase Footprint** | `38` tracked files (`11` legacy source ABIs + `11` `dist/abis/*.abi.json` + `dist/index.{json,mjs,d.ts}`) · `288` non-test code LOC · `1` test file (`2/2` PASS) · `21` indexed symbols | Direct AST & Git scan of `origin/main` |
| **Web3 & ABI Audit Posture** | `PIPELINE_GREEN_SEMANTIC_AND_SHA256_DRIFT` · `11/11` AST equal vs `shared-contracts`, `0/11` SHA-256 (`19082e23...` vs `cf221a91...`), `8/11` in `shared-sdk`, `PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory` | `audit-engine` Stage `stage8a-web3` |
| **License & Ownership** | `MIT` (`package.json`, `LICENSE`) · CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Atomic-Lock Peers** | `shared-contracts`, `shared-sdk`, `token-psc`, `token-psd`, `defi-uniswap-liquidity`, `contracts-citizen-levels`, `contracts-sovereign-assets`, `ci-actions` | Cross-repo dependency mesh |
| **Primary Domains & Bale Group** | `metarang.com`, `arbiscan.io (Arbitrum One 42161)` · `repo:blockchain-abi` (`team_chat_id: 4529250228`) | `github-bale-router/kv-seed.json` |

---

## ۲. معماری میان‌مخزنی و توپولوژی شبکه Arbitrum One (`42161`)

### ۲.۱ نمودار جریان وابستگی‌ها و شعاع اثر میان‌مخزنی

```mermaid
flowchart LR
    RAW["11 Legacy Root Files (*.abi, *.json.txt, Pele.jason.txt)"] --> BUILD["scripts/build-abi-registry.mjs (compact JSON.stringify SHA-256)"]
    BUILD --> DIST["dist/index.json (bundle: 19082e23...) + dist/index.{mjs,d.ts} + dist/abis/*.abi.json"]
    DIST -->|"11/11 AST Equal · 0/11 SHA-256 [SEC-ABI-02: spaced Python JSON]"| SC["shared-contracts/abis/index.json (bundle: cf221a91...)"]
    SC -->|"8/11 Exported [SEC-ABI-03: 3 Missing]"| SDK["shared-sdk/src/contracts/abis.ts (viem / wagmi)"]
    SOL1["token-psc (PSCToken 21 funcs)"] -.->|"0/21 Match [SEC-ABI-01: StepVestingWallet]"| DIST
    SOL2["defi-uniswap-liquidity (Uniswap V3 7 funcs)"] -.->|"0/7 Match [SEC-ABI-01: Uniswap V2 Factory]"| DIST
    SOL3["token-psd (PSD.sol 6 contracts)"] -.->|"ABSENT [SEC-ABI-01]"| DIST
```

### ۲.۲ نمودار توالی اجرا روی زنجیره، حضانت و راستی‌آزمایی ABI

```mermaid
sequenceDiagram
    participant Src as Legacy Root ABIs (11 files)
    participant Pipe as scripts/build-abi-registry.mjs
    participant Dist as dist/{index.json,index.mjs,abis/*}
    participant SC as shared-contracts/abis/
    participant SDK as shared-sdk/src/contracts/abis.ts
    Src->>Pipe: npm run build (parseRawAbi + compact JSON.stringify SHA-256)
    Pipe->>Dist: Emit 11 envelopes + bundle_sha256 (19082e23...)
    Pipe->>Dist: npm run lint (--check verifies bundle_sha256)
    Note over Dist,SC: 11/11 AST identical, 0/11 SHA-256 match (compact JS vs spaced Python -> SEC-ABI-02)
    SC->>SDK: Exports 8/11 ABIs (omits CitizenLevelsPele, LevelAssets1155, LevelRewardNFTLegacy)
```

---

## ۳. کالبدشکافی کد منبع و ماتریس کامل نمادهای استخراج‌شده

### ۳.۱ ساختار راستی‌آزمایی‌شده دایرکتوری‌های مخزن

```text
blockchain-abi/
├── .github/
│   ├── CODEOWNERS                      # Canonical @hosseinqadiri ownership
│   └── workflows/metarang-core.yml     # ci-actions@v2 caller (ai-spec-gate.needs drift -> SEC-ABI-04)
├── scripts/
│   └── build-abi-registry.mjs          # Deterministic 11-contract ABI normalizer & --check verifier (154 LOC)
├── dist/
│   ├── index.json                      # Canonical manifest (bundle_sha256: 19082e23..., chainId: 42161)
│   ├── index.mjs                       # ESM exports: ABI_MANIFEST, CONTRACT_NAMES, getContractManifestEntry
│   ├── index.d.ts                      # TypeScript declarations (AbiManifestEntry, AbiRegistryManifest)
│   └── abis/*.abi.json                 # 11 normalized Arbitrum One ABI envelopes
├── tests/
│   └── abi-pipeline.test.mjs           # node:test verification suite (36 LOC, 2/2 PASS)
├── *.abi & *.json.txt (11 legacy files)# Incl. PSC_ABI.json.txt (StepVestingWallet), LqABI.json.txt (V2), Pele.jason.txt (CRLF)
├── package.json                        # @world-of-metarang/blockchain-abi@1.1.0 (Node >=22 ESM)
├── GEMINI.md                           # Canonical AI context synchronized with repo-topology
├── LICENSE                             # MIT
└── README.md                           # 7-language synchronized documentation
```

### ۳.۲ فهرست کامل قراردادها، توابع و نمادهای اکسپورت‌شده (مبتنی بر AST)

تصویر کامل `21` نماد AST در `WORLD-OF-METARANG/code-graph/snapshots/repos/blockchain-abi.symbols.json` بایگانی شده است:

| نماد / قرارداد / فایل | نوع | مسیر فایل و شماره خط |
| :--- | :--- | :--- |
| `CONTRACT_SOURCES` | `constant` | `scripts/build-abi-registry.mjs:10` |
| `sha256Hex` | `function` | `scripts/build-abi-registry.mjs:24` |
| `parseRawAbi` | `function` | `scripts/build-abi-registry.mjs:28` |
| `compileRegistry` | `function` | `scripts/build-abi-registry.mjs:38` |
| `ABI_MANIFEST` | `constant` | `dist/index.mjs:2` |
| `CONTRACT_NAMES` | `constant` | `dist/index.mjs:122` |
| `getContractManifestEntry` | `function` | `dist/index.mjs:123` |
| `AbiManifestEntry` | `interface` | `dist/index.d.ts:1` |
| `AbiRegistryManifest` | `interface` | `dist/index.d.ts:10` |
| `ABI::BatchUserStorage (7f/3e/5err)` | `abi_contract` | `dist/abis/BatchUserStorage.abi.json:1` |
| `ABI::CitizenLevelCore (1f/0e/0err)` | `abi_contract` | `dist/abis/CitizenLevelCore.abi.json:1` |
| `ABI::CitizenLevelsPele (1f/0e/0err)` | `abi_contract` | `dist/abis/CitizenLevelsPele.abi.json:1` |
| `ABI::LevelAssets1155 (23f/9e/15err)` | `abi_contract` | `dist/abis/LevelAssets1155.abi.json:1` |
| `ABI::LevelKeyNFT (24f/7e/14err)` | `abi_contract` | `dist/abis/LevelKeyNFT.abi.json:1` |
| `ABI::LevelRewardNFT (24f/7e/13err)` | `abi_contract` | `dist/abis/LevelRewardNFT.abi.json:1` |
| `ABI::LevelRewardNFTLegacy (22f/6e/12err)` | `abi_contract` | `dist/abis/LevelRewardNFTLegacy.abi.json:1` |
| `ABI::PSCToken [DRIFT: StepVestingWallet] (11f/2e/3err)` | `abi_contract` | `dist/abis/PSCToken.abi.json:1` |
| `ABI::UniswapV3Liquidity [DRIFT: UniswapV2Factory] (2f/0e/0err)` | `abi_contract` | `dist/abis/UniswapV3Liquidity.abi.json:1` |
| `ABI::UserStorage (8f/4e/5err)` | `abi_contract` | `dist/abis/UserStorage.abi.json:1` |
| `ABI::WhitelistWithLevelsAdvanced (13f/4e/8err)` | `abi_contract` | `dist/abis/WhitelistWithLevelsAdvanced.abi.json:1` |
| `MetaRang Unified Governance & CI` | `workflow` | `.github/workflows/metarang-core.yml:5` |

---

## ۴. راستی‌آزمایی قراردادها، توکنومیکس و انطباق سه‌جانبه ABI

### ۴.۱ ماتریس انطباق میان‌مخزنی قرارداد، توکنومیکس و ABI

| قرارداد / سطح همسایه | رابط / مشخصات فنی | وضعیت ممیزی (`AUDIT-v2026.12.19-R3`) |
| :--- | :--- | :--- |
| `BatchUserStorage` (`BatchUserStorage.abi`) | `7f / 3e / 5err` · `blockchain-abi: 4d1521a4` vs `shared-contracts: 95a73c6a` | AST EQUAL · SHA-256 DRIFT (`SEC-ABI-02`) · `shared-sdk`: YES |
| `CitizenLevelCore` (`levelABI.json.txt`) | `1f / 0e / 0err` (`mintLevelReward`) · `044538cc` vs `f8a5eebf` | AST EQUAL · 1-FUNC STUB · SHA-256 DRIFT · `shared-sdk`: YES |
| `CitizenLevelsPele` (`Pele.jason.txt`) | `1f / 0e / 0err` (`mintLevelKey`) · `7a04420e` vs `67af8d1e` | AST EQUAL · TYPO FILENAME & STUB · `shared-sdk`: MISSING (`SEC-ABI-03`) |
| `LevelAssets1155` (`LevelAssets1155.abi`) | `23f / 9e / 15err` · `5dffc3cb` vs `b4bf5788` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: MISSING (`SEC-ABI-03`) |
| `LevelKeyNFT` (`LevelKeyNFT.abi`) | `24f / 7e / 14err` · `bca177d8` vs `693388a7` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: YES |
| `LevelRewardNFT` (`LevelRewardNFT.abi`) | `24f / 7e / 13err` · `8b392e4d` vs `59d1254b` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: YES |
| `LevelRewardNFTLegacy` (`LevelRewardNFT_ABI.json.txt`) | `22f / 6e / 12err` · `6c463027` vs `82822768` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: MISSING (`SEC-ABI-03`) |
| `PSCToken` (`PSC_ABI.json.txt`) | `11f / 2e / 3err` (`beneficiary`, `release`, `vestedAmount`) · `37eb121d` vs `f528788c` | HIGH DRIFT (`SEC-ABI-01`: `StepVestingWallet`, `0/21` match with `token-psc`!) · `shared-sdk`: YES |
| `UniswapV3Liquidity` (`LqABI.json.txt`) | `2f / 0e / 0err` (`createPair`, `getPair`) · `f2b6f942` vs `14636cf5` | HIGH DRIFT (`SEC-ABI-01`: Uniswap V2 Factory, `0/7` match with `defi-uniswap-liquidity`!) · `shared-sdk`: YES |
| `UserStorage` (`UserStorage.abi`) | `8f / 4e / 5err` · `e310627b` vs `74d04ad2` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: YES |
| `WhitelistWithLevelsAdvanced` (`WhitelistWithLevelsAdvanced.abi`) | `13f / 4e / 8err` · `3014b460` vs `a2a6caee` | AST EQUAL · SHA-256 DRIFT · `shared-sdk`: YES |
| `PSCTreasury` / `SupplyChainModule` / `MerkleAirdrop` / `token-psd` | Live Stage-8a Solidity contracts | ABSENT (`0%` published in `blockchain-abi`, `shared-contracts`, `shared-sdk` -> `MR-ABI-01-CANONICAL-SYNC`) |

### ۴.۲ قطعه کد رسمی یکپارچه‌سازی، راستی‌آزمایی و استفاده از ABI

```javascript
import { ABI_MANIFEST, CONTRACT_NAMES, getContractManifestEntry } from "@world-of-metarang/blockchain-abi";

// Verify Arbitrum One (42161) bundle integrity
console.log({
  network: ABI_MANIFEST.network,            // "arbitrum-one"
  chainId: ABI_MANIFEST.chainId,            // 42161
  total: CONTRACT_NAMES.length,             // 11
  bundleSha256: ABI_MANIFEST.bundle_sha256, // "19082e2373813c11d122093a71fabe70abaa42b3132d20bf883d9d459b62dbd4"
  levelKey: getContractManifestEntry("LevelKeyNFT")?.sha256,
});
// NOTE (SEC-ABI-01): Do NOT bind PSCToken or UniswapV3Liquidity from v1.1.0 to live token-psc / Uniswap V3
// until MR-ABI-01-CANONICAL-SYNC replaces legacy StepVestingWallet & UniswapV2Factory artifacts.
```

---

## ۵. دستورات دقیق نصب، همگام‌سازی، بیلد و اعتبارسنجی محلی

```bash
# 1. Verify zero drift between legacy sources and dist/index.json
npm run lint
# -> [ABI-CHECK-PASS] 11/11 contracts verified (bundle_sha256=19082e2373813c11...)

# 2. Rebuild normalized ABIs and execute node:test suite (2/2 PASS)
npm test

# 3. Inspect bundle digest & contract count programmatically
node -e "import('./dist/index.mjs').then(m => console.log(m.ABI_MANIFEST.total_contracts, m.ABI_MANIFEST.bundle_sha256))"
```

---

## ۶. ماتریس پیکربندی محیط، شبکه (`42161`) و مرزهای امنیتی

| کلید پیکربندی / پارامتر | حوزه / لایه شبکه | نقش عملیاتی و مرز امنیتی |
| :--- | :--- | :--- |
| `NODE_VERSION` | `package.json:29` (`>=22.0.0`) | Zero-dependency Node.js 22+ native ESM & `node:crypto` / `node:test` runtime. |
| `chainId` / `network` | `dist/index.json:4-5` (`42161` / `arbitrum-one`) | Canonical Arbitrum One registry; deployed contract addresses not yet embedded (`SEC-ABI-03`). |
| `bundle_sha256` | `dist/index.json:6` (`19082e23...`) | Compact JS `JSON.stringify` SHA-256; diverges from `shared-contracts` spaced Python hash `cf221a91...` (`SEC-ABI-02`). |
| `--check` CLI flag | `scripts/build-abi-registry.mjs:93-109` | Verifies `dist/index.json` `bundle_sha256`; extend in `MR-ABI-02` to verify all `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}`. |

---

## ۷. حاکمیت ۴ دروازه سخت‌گیرانه `ci-actions@v2` و یافته‌های فعال ممیزی

### ۷.۱ چهار دروازه اجباری بدون استثنا (Zero-Override CI/CD)

| دروازه سخت‌گیرانه | ورک‌فلو قابل استفاده مجدد (`ci-actions@v2`) | دامنه اعمال قطعی |
| :--- | :--- | :--- |
| دروازه ۱: `governance` | `reusable-pr-governance.yml@v2` | راستی‌آزمایی عنوان استاندارد Conventional Commit، امضای DCO (`Signed-off-by`)، شناسه شهروندی (`Citizen-ID`)، `Task-UID` و اتصال `Closes WORLD-OF-METARANG/<repo>#<num>`. |
| دروازه ۲: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` و `reusable-domain-pr-gates.yml@v2` | تشخیص خودکار استک، اجرای تست‌های Foundry/Solidity/Node/JSON، بررسی اسکیمای ABI و الزام پایان خط LF. |
| دروازه ۳: `security-gate` | `reusable-security-gate.yml@v2` | اسکن سکرت Gitleaks، تحلیل ایستا Semgrep SAST، اسکن وابستگی Trivy، پین‌کردن ۴۰ کاراکتری Commit SHA اکشن‌ها و ممیزی تیم قرمز هوش مصنوعی تحت سیاست Zero-Override. |
| دروازه ۴: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | ممیزی خط‌به‌خط دیف PR در برابر مشخصات اجباری تسک در `task-hub` و سند دوزبانه تحویل در `docs/tasks/<TASK-UID>/README.md`. |

### ۷.۲ فهرست یافته‌های فعال قرارداد هوشمند، `sharp-edges`، `insecure-defaults` و CI (`AUDIT-v2026.12.19-R3`)

| شناسه یافته | شدت | مسیر فایل:خط و انتساب کامیت | شواهد کالبدشکافی و اثر امنیتی |
| :--- | :---: | :--- | :--- |
| `SEC-ABI-01` | **HIGH** | `PSC_ABI.json.txt; LqABI.json.txt; dist/abis/PSCToken.abi.json; dist/abis/UniswapV3Liquidity.abi.json` (`e46f869d | 2026-06-16 | Parsa.Rad | Add files via upload; b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13)`) | **Semantic ABI mismatch vs live Solidity contracts (`PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory`, `token-psd` absent)** — `dist/abis/PSCToken.abi.json` (`11` functions: `beneficiary`, `release`, `stepDuration`, `totalSteps`, `vestedAmount`, etc.) is a legacy `StepVestingWallet` ABI with `0/21` overlap against live `token-psc/src/ParadiseSupplyChain.sol` (`ERC20`/`ERC20Burnable`/`ERC20Permit`/`setTreasury`). `dist/abis/UniswapV3Liquidity.abi.json` (`createPair`, `getPair`) is a Uniswap V2 Factory ABI with `0/7` overlap against Uniswap V3 `defi-uniswap-liquidity`. `PSCTreasury`, `SupplyChainModule`, `MerkleAirdrop`, and `token-psd` are completely absent from the registry, and `CitizenLevelCore`/`CitizenLevelsPele` are 1-function stubs. |
| `SEC-ABI-02` | **HIGH** | `scripts/build-abi-registry.mjs:46-47,76-78; dist/index.json:6 vs shared-contracts/abis/index.json:6` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri | feat(abi): add canonical 11-contract SHA-256 ABI build pipeline (#13)`) | **Compact vs spaced JSON SHA-256 canonicalization drift (`19082e23...` vs `cf221a91...`) across 11/11 contracts** — All `11/11` ABI ASTs are 100% identical between `blockchain-abi/dist/abis/*.abi.json` and `shared-contracts/abis/*.abi.json`, yet `0/11` per-contract digests match (`bundle_sha256` = `19082e2373813c11d122093a71fabe70abaa42b3132d20bf883d9d459b62dbd4` vs `cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`). `build-abi-registry.mjs:46` hashes compact JS `JSON.stringify(abi)`, whereas `shared-contracts` hashed Python's default spaced `json.dumps(abi)`, breaking cross-repo cryptographic provenance verification. |
| `SEC-ABI-03` | **MEDIUM** | `dist/index.json vs shared-sdk/src/contracts/abis.ts; Pele.jason.txt` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); e46f869d | 2026-06-16 | Parsa.Rad`) | **Downstream `shared-sdk` missing 3/11 ABIs, zero deployed Arbitrum addresses & 5 legacy CRLF `.txt` source files** — `shared-sdk/src/contracts/abis.ts` exports only `8/11` contracts (omitting `CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`); `dist/index.json` carries no Arbitrum One (`42161`) / Arbitrum Sepolia (`421614`) deployment address map; and `5` root legacy ABI files (`LevelRewardNFT_ABI.json.txt`, `LqABI.json.txt`, `PSC_ABI.json.txt`, `Pele.jason.txt`, `levelABI.json.txt`) retain `CRLF` endings and typo extensions. |
| `SEC-ABI-04` | **MEDIUM** | `scripts/build-abi-registry.mjs:96-109; .github/workflows/metarang-core.yml:34` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); 49462f5c | 2026-12-17 | hosseinqadiri`) | **`--check` mode skips per-file `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}` verification + CI queue drift** — `scripts/build-abi-registry.mjs:96-109` checks only `dist/index.json`'s `bundle_sha256` without verifying individual `dist/abis/*.abi.json`, `dist/index.mjs`, or `dist/index.d.ts` byte-for-byte against regenerated output; `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## ۸. جریان کاری Issue-First در `task-hub`، ثبت امتیاز XP و ۵ خزانه حاکمیتی

هرگونه تغییر در قراردادهای هوشمند، اسکریپت‌های DeFi، فایل‌های ABI یا مستندات در اکوسیستم ۴۰ مخزنی **متاورس رنگ (متارنگ)** تابع چرخه حاکمیتی تک‌نقطه ورود `WORLD-OF-METARANG/task-hub` است. پوش مستقیم روی شاخه `main` مطلقاً ممنوع است. مشارکت‌کنندگان ابتدا شناسه تاییدشده `Task-UID` را از `task-hub` دریافت کرده، زیر‌ایشوی مخزن مقصد را پیش از پوش از طریق Sub-Issues API متصل می‌کنند، تمامی کامیت‌ها را با DCO (`git commit -s`) امضا کرده، خروجی را در `docs/tasks/<TASK-UID>/README.md` مستند می‌کنند و PR را با قالب دوزبانه ۴ بخشی ثبت می‌نمایند. پس از ادغام، `task-hub` امتیاز XP مهندسی را محاسبه، رزومه بین‌المللی متن‌باز مشارکت‌کننده را به‌روزرسانی و رسید ۱۱ فیلدی امضاشده را به گروه بله مخزن ارسال می‌کند.

**آرشیو همگام ۵ خزانه حاکمیتی (`AUDIT-v2026.12.19-R3` · پوشش `۳۷/۴۰`):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/blockchain-abi/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/blockchain-abi.symbols.json` (`21` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/blockchain-abi.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/blockchain-abi-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/blockchain-abi.md` (`Schema.org/SoftwareSourceCode`)

---

<!-- METARANG-GOV-GRAPH:START -->
## گراف زندهٔ حاکمیت، توپولوژی میان‌مخزنی و گوگل‌شیت مرکزی

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **نقش رسمی و لایهٔ معماری:** `blockchain-abi` · `blockchain` / `blockchain-cryptography` (`ci_profile: abi-json`) — Canonical Arbitrum contract JSON ABIs (PSCToken, PSCVesting & sovereign assets) | مرجع رسمی فایل‌های ABI قراردادهای هوشمند آربیتروم متارنگ
- **مسیر تحویل GOV-STAGE-11:** مسیر استاندارد `PR -> main` با گیت‌های حاکمیتی (`dokploy_stage_enabled: false`)
- **مخزن‌های صفحهٔ کنترل حاکمیت:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [قانون اساسی زنده `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **تأمین‌کنندگان بالادستی:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts)
- **مصرف‌کنندگان پایین‌دستی (همتایان `LOCKSTEP`):** [`contracts-citizen-levels`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels)
- **الگوریتم‌های ثبت‌شدهٔ هسته (`GOV-ALGO-10`):** [`ALG-TOK-10`](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/scripts/build-abi-registry.mjs#L38-L91) (compileRegistry) · [رجیستری مرکزی](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **گوگل‌شیت مرکزی ۱۰ تبه (لینک‌های مستقیم عمومی با سطح Commenter):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
