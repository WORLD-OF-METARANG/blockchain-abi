<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | d92c47581f6c -->
<div dir="rtl" lang="ar-SA" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / blockchain-abi" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/blockchain-abi" />
  <meta itemprop="programmingLanguage" content="Node.js >=22 ESM (`scripts/build-abi-registry.mjs`, `dist/index.{json,mjs,d.ts}`, `node:test`), 11 Arbitrum One (`42161`) Contract ABIs" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ar-SA" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**اللغات الرسمية (٧/٧):** [English](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-036`):** سجل ABI الرسمي لشبكة Arbitrum One (`chainId: 42161`) وخط بناء SHA-256 الحتمي (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) لمنظومة **عالم ميتارانغ**. يحوّل `11` ملف مصدر قديم عبر `scripts/build-abi-registry.mjs` إلى `dist/abis/*.abi.json` ووحدة ESM معرّفة الأنواع و`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`، نجاح `2/2` في `node --test`). أثبتت المطابقة الثلاثية مع `shared-contracts` و`shared-sdk` وعقود Solidity الحية وجود **ملاحظتين HIGH**: (١) `SEC-ABI-01` — ملف `PSCToken.abi.json` هو في الواقع عقد `StepVestingWallet` قديم (`0/21` تطابق مع `PSCToken` الحي) و`UniswapV3Liquidity.abi.json` هو مصنع Uniswap V2 (`createPair`/`getPair`، `0/7` تطابق مع V3) مع غياب `PSCTreasury` و`SupplyChainModule` و`MerkleAirdrop` و`token-psd`؛ (٢) `SEC-ABI-02` — تطابق `11/11` في AST مع `shared-contracts` مقابل `0/11` في SHA-256 (`19082e23...` مقابل `cf221a91...`) بسبب اختلاف تسلسل JSON المضغوط في JS مقابل المتباعد في Python، وغياب 3 عقود في `shared-sdk`.
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / blockchain-abi` (سجل ABI الرسمي لـ 11 عقداً على Arbitrum One وتدقيق التطابق الثلاثي)

سجل ABI الرسمي لشبكة Arbitrum One (`chainId: 42161`) وخط بناء SHA-256 الحتمي (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) لمنظومة **عالم ميتارانغ**. يحوّل `11` ملف مصدر قديم عبر `scripts/build-abi-registry.mjs` إلى `dist/abis/*.abi.json` ووحدة ESM معرّفة الأنواع و`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`، نجاح `2/2` في `node --test`). أثبتت المطابقة الثلاثية مع `shared-contracts` و`shared-sdk` وعقود Solidity الحية وجود **ملاحظتين HIGH**: (١) `SEC-ABI-01` — ملف `PSCToken.abi.json` هو في الواقع عقد `StepVestingWallet` قديم (`0/21` تطابق مع `PSCToken` الحي) و`UniswapV3Liquidity.abi.json` هو مصنع Uniswap V2 (`createPair`/`getPair`، `0/7` تطابق مع V3) مع غياب `PSCTreasury` و`SupplyChainModule` و`MerkleAirdrop` و`token-psd`؛ (٢) `SEC-ABI-02` — تطابق `11/11` في AST مع `shared-contracts` مقابل `0/11` في SHA-256 (`19082e23...` مقابل `cf221a91...`) بسبب اختلاف تسلسل JSON المضغوط في JS مقابل المتباعد في Python، وغياب 3 عقود في `shared-sdk`.

> **إشعار الأمان والمستودع العام:** لا تقم أبداً برفع المفاتيح الخاصة أو عبارات الاسترداد أو مفاتيح RPC الإنتاجية أو أسرار `.env` إلى الفروع العامة أو المشكلات أو طلبات الدمج. أبلغ عن ثغرات العقود الذكية وDeFi بسرية وفقاً لـ `SECURITY.md`.

---

## ١. الدور المعماري والتصنيف الحوكمي رباعي الأبعاد (4D Taxonomy)

سجل ABI الرسمي لشبكة Arbitrum One (`chainId: 42161`) وخط بناء SHA-256 الحتمي (`@world-of-metarang/blockchain-abi@1.1.0`، `REPO-036`) لمنظومة **عالم ميتارانغ**. يحوّل `11` ملف مصدر قديم عبر `scripts/build-abi-registry.mjs` إلى `dist/abis/*.abi.json` ووحدة ESM معرّفة الأنواع و`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`، نجاح `2/2` في `node --test`). أثبتت المطابقة الثلاثية مع `shared-contracts` و`shared-sdk` وعقود Solidity الحية وجود **ملاحظتين HIGH**: (١) `SEC-ABI-01` — ملف `PSCToken.abi.json` هو في الواقع عقد `StepVestingWallet` قديم (`0/21` تطابق مع `PSCToken` الحي) و`UniswapV3Liquidity.abi.json` هو مصنع Uniswap V2 (`createPair`/`getPair`، `0/7` تطابق مع V3) مع غياب `PSCTreasury` و`SupplyChainModule` و`MerkleAirdrop` و`token-psd`؛ (٢) `SEC-ABI-02` — تطابق `11/11` في AST مع `shared-contracts` مقابل `0/11` في SHA-256 (`19082e23...` مقابل `cf221a91...`) بسبب اختلاف تسلسل JSON المضغوط في JS مقابل المتباعد في Python، وغياب 3 عقود في `shared-sdk`.

| البُعد الحوكمي | القيمة المُتحقَّق منها من الشيفرة | المرجع الرسمي |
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

## ٢. المعمارية عابرة المستودعات وطوبولوجيا Arbitrum One (`42161`)

### ٢.١ مخطط تدفق الاعتماديات ونطاق التأثير عبر المستودعات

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

### ٢.٢ مخطط تسلسل التنفيذ على السلسلة والحفظ والتحقق من ABI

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

## ٣. تشريح قاعدة الشيفرة ومصفوفة الرموز المُصدَّرة الكاملة

### ٣.١ هيكل مجلدات المستودع المُتحقَّق منه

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

### ٣.٢ العقود والدوال والرموز المُصدَّرة الكاملة (حقيقة AST)

تُحفظ لقطة رموز AST الكاملة (`21` مدخل) في `WORLD-OF-METARANG/code-graph/snapshots/repos/blockchain-abi.symbols.json`:

| الرمز / العقد / الملف | النوع | الملف والسطر |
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

## ٤. التحقق من العقود واقتصاديات الرمز ومطابقة ABI الثلاثية

### ٤.١ مصفوفة مطابقة العقود واقتصاديات الرمز وABI عبر المستودعات

| العقد / السطح النظير | الواجهة / المواصفات | حالة التدقيق (`AUDIT-v2026.12.19-R3`) |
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

### ٤.٢ مقتطف التكامل الرسمي والتحقق واستخدام ABI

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

## ٥. أوامر التثبيت والمزامنة والبناء والتحقق المحلي الدقيقة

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

## ٦. مصفوفة إعدادات البيئة والشبكة (`42161`) وحدود الأمان

| مفتاح الإعداد / المعامل | النطاق / طبقة الشبكة | الدور التشغيلي والحد الأمني |
| :--- | :--- | :--- |
| `NODE_VERSION` | `package.json:29` (`>=22.0.0`) | Zero-dependency Node.js 22+ native ESM & `node:crypto` / `node:test` runtime. |
| `chainId` / `network` | `dist/index.json:4-5` (`42161` / `arbitrum-one`) | Canonical Arbitrum One registry; deployed contract addresses not yet embedded (`SEC-ABI-03`). |
| `bundle_sha256` | `dist/index.json:6` (`19082e23...`) | Compact JS `JSON.stringify` SHA-256; diverges from `shared-contracts` spaced Python hash `cf221a91...` (`SEC-ABI-02`). |
| `--check` CLI flag | `scripts/build-abi-registry.mjs:93-109` | Verifies `dist/index.json` `bundle_sha256`; extend in `MR-ABI-02` to verify all `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}`. |

---

## ٧. حوكمة البوابات الأربع الصارمة `ci-actions@v2` وملاحظات التدقيق النشطة

### ٧.١ البوابات الإلزامية الأربع بدون تجاوز (Zero-Override CI/CD)

| البوابة الإلزامية | سير العمل القابل لإعادة الاستخدام (`ci-actions@v2`) | نطاق التطبيق الحتمي |
| :--- | :--- | :--- |
| البوابة ١: `governance` | `reusable-pr-governance.yml@v2` | التحقق من عنوان Conventional Commit، وتوقيع DCO (`Signed-off-by`)، و`Citizen-ID`، و`Task-UID`، وربط `Closes WORLD-OF-METARANG/<repo>#<num>`. |
| البوابة ٢: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` و `reusable-domain-pr-gates.yml@v2` | كشف التقنيات تلقائياً، وتشغيل اختبارات Foundry/Solidity/Node/JSON، والتحقق من مخطط ABI وإنهاء الأسطر LF. |
| البوابة ٣: `security-gate` | `reusable-security-gate.yml@v2` | فحص الأسرار عبر Gitleaks، وتحليل Semgrep SAST، وفحص الثغرات عبر Trivy، وتثبيت SHA من 40 محرفاً، ومراجعة الفريق الأحمر بالذكاء الاصطناعي. |
| البوابة ٤: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | تدقيق سطر بسطر لتغييرات PR مقابل مواصفات `task-hub` وملف التسليم ثنائي اللغة `docs/tasks/<TASK-UID>/README.md`. |

### ٧.٢ قائمة ملاحظات العقود الذكية و`sharp-edges` و`insecure-defaults` وCI النشطة (`AUDIT-v2026.12.19-R3`)

| معرّف الملاحظة | الخطورة | مرجع الملف:السطر وإسناد الكوميت | الدليل الجنائي والأثر الأمني |
| :--- | :---: | :--- | :--- |
| `SEC-ABI-01` | **HIGH** | `PSC_ABI.json.txt; LqABI.json.txt; dist/abis/PSCToken.abi.json; dist/abis/UniswapV3Liquidity.abi.json` (`e46f869d | 2026-06-16 | Parsa.Rad | Add files via upload; b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13)`) | **Semantic ABI mismatch vs live Solidity contracts (`PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory`, `token-psd` absent)** — `dist/abis/PSCToken.abi.json` (`11` functions: `beneficiary`, `release`, `stepDuration`, `totalSteps`, `vestedAmount`, etc.) is a legacy `StepVestingWallet` ABI with `0/21` overlap against live `token-psc/src/ParadiseSupplyChain.sol` (`ERC20`/`ERC20Burnable`/`ERC20Permit`/`setTreasury`). `dist/abis/UniswapV3Liquidity.abi.json` (`createPair`, `getPair`) is a Uniswap V2 Factory ABI with `0/7` overlap against Uniswap V3 `defi-uniswap-liquidity`. `PSCTreasury`, `SupplyChainModule`, `MerkleAirdrop`, and `token-psd` are completely absent from the registry, and `CitizenLevelCore`/`CitizenLevelsPele` are 1-function stubs. |
| `SEC-ABI-02` | **HIGH** | `scripts/build-abi-registry.mjs:46-47,76-78; dist/index.json:6 vs shared-contracts/abis/index.json:6` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri | feat(abi): add canonical 11-contract SHA-256 ABI build pipeline (#13)`) | **Compact vs spaced JSON SHA-256 canonicalization drift (`19082e23...` vs `cf221a91...`) across 11/11 contracts** — All `11/11` ABI ASTs are 100% identical between `blockchain-abi/dist/abis/*.abi.json` and `shared-contracts/abis/*.abi.json`, yet `0/11` per-contract digests match (`bundle_sha256` = `19082e2373813c11d122093a71fabe70abaa42b3132d20bf883d9d459b62dbd4` vs `cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`). `build-abi-registry.mjs:46` hashes compact JS `JSON.stringify(abi)`, whereas `shared-contracts` hashed Python's default spaced `json.dumps(abi)`, breaking cross-repo cryptographic provenance verification. |
| `SEC-ABI-03` | **MEDIUM** | `dist/index.json vs shared-sdk/src/contracts/abis.ts; Pele.jason.txt` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); e46f869d | 2026-06-16 | Parsa.Rad`) | **Downstream `shared-sdk` missing 3/11 ABIs, zero deployed Arbitrum addresses & 5 legacy CRLF `.txt` source files** — `shared-sdk/src/contracts/abis.ts` exports only `8/11` contracts (omitting `CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`); `dist/index.json` carries no Arbitrum One (`42161`) / Arbitrum Sepolia (`421614`) deployment address map; and `5` root legacy ABI files (`LevelRewardNFT_ABI.json.txt`, `LqABI.json.txt`, `PSC_ABI.json.txt`, `Pele.jason.txt`, `levelABI.json.txt`) retain `CRLF` endings and typo extensions. |
| `SEC-ABI-04` | **MEDIUM** | `scripts/build-abi-registry.mjs:96-109; .github/workflows/metarang-core.yml:34` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); 49462f5c | 2026-12-17 | hosseinqadiri`) | **`--check` mode skips per-file `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}` verification + CI queue drift** — `scripts/build-abi-registry.mjs:96-109` checks only `dist/index.json`'s `bundle_sha256` without verifying individual `dist/abis/*.abi.json`, `dist/index.mjs`, or `dist/index.d.ts` byte-for-byte against regenerated output; `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## ٨. سير عمل `task-hub` (Issue-First) وإسناد نقاط XP والخزائن الحوكمية الخمس

يخضع كل تعديل على العقود الذكية أو نصوص DeFi أو ملفات ABI أو الوثائق عبر منظومة **عالم ميتارانغ** المكوّنة من 40 مستودعاً لدورة حياة نقطة دخول موحّدة يحكمها `WORLD-OF-METARANG/task-hub`. يُحظر الدفع المباشر إلى `main`. يقوم المساهمون بتحديد `Task-UID` معتمد في `task-hub`، وربط المهمة الفرعية عبر واجهة Sub-Issues API قبل الدفع، وتوقيع كل كوميت بـ DCO (`git commit -s`)، وتوثيق المخرجات في `docs/tasks/<TASK-UID>/README.md`، وتقديم طلب دمج وفق القالب ثنائي اللغة المكون من 4 أقسام.

**أرشيف الخزائن الحوكمية الخمس المتزامن (`AUDIT-v2026.12.19-R3` · تغطية `37/40`):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/blockchain-abi/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/blockchain-abi.symbols.json` (`21` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/blockchain-abi.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/blockchain-abi-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/blockchain-abi.md` (`Schema.org/SoftwareSourceCode`)

---

<!-- METARANG-GOV-GRAPH:START -->
## مخطط الحوكمة الحي وطوبولوجيا المستودعات وجدول البيانات المركزي

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **الدور المعماري والطبقة:** `blockchain-abi` · `blockchain` / `blockchain-cryptography` (`ci_profile: abi-json`) — Canonical Arbitrum contract JSON ABIs (PSCToken, PSCVesting & sovereign assets) | مرجع رسمی فایل‌های ABI قراردادهای هوشمند آربیتروم متارنگ
- **مسار التسليم GOV-STAGE-11:** مسار قياسي محكوم بالبوابات `PR -> main` (`dokploy_stage_enabled: false`)
- **مستودعات مستوى التحكم الحوكمي:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [الدستور الحي `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **المزودون الأعلى (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts)
- **المستهلكون الأدنى (أقران `LOCKSTEP`):** [`contracts-citizen-levels`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels)
- **الخوارزميات الأساسية المسجلة (`GOV-ALGO-10`):** [`ALG-TOK-10`](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/scripts/build-abi-registry.mjs#L38-L91) (compileRegistry) · [السجل المركزي](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **جدول Google المركزي ذو 10 علامات تبويب (روابط مباشرة للتعليق):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
