<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | d92c47581f6c -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / blockchain-abi" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/blockchain-abi" />
  <meta itemprop="programmingLanguage" content="Node.js >=22 ESM (`scripts/build-abi-registry.mjs`, `dist/index.{json,mjs,d.ts}`, `node:test`), 11 Arbitrum One (`42161`) Contract ABIs" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**公式言語 (7/7):** [English](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-036`):** **メタラング・メタバース (MetaRang)** の Arbitrum One (`chainId: 42161`) 正規 ABI レジストリ兼決定論的 SHA-256 ビルドパイプライン (`@world-of-metarang/blockchain-abi@1.1.0`、`REPO-036`)。`scripts/build-abi-registry.mjs` により 11 個のレガシー `.abi`/`.json.txt` を `dist/abis/*.abi.json`、型付き ESM (`dist/index.mjs`、`dist/index.d.ts`)、`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`、`2/2` テスト合格) へ正規化します。`shared-contracts`・`shared-sdk`・実 Solidity リポジトリとの 3 者間照合により **2 件の HIGH 不整合** を実証: (1) `SEC-ABI-01` — `PSCToken.abi.json` は実態が旧 `StepVestingWallet` ABI (`PSCToken` との一致 `0/21`)、`UniswapV3Liquidity.abi.json` は Uniswap V2 Factory (`createPair`/`getPair`、V3 との一致 `0/7`) であり、`PSCTreasury`/`SupplyChainModule`/`MerkleAirdrop`/`token-psd` が完全欠落、(2) `SEC-ABI-02` — 全 11 件の AST は `shared-contracts` と完全一致するもののコンパクト JS と空白入り Python JSON の差異で SHA-256 は `0/11` 一致 (`19082e23...` 対 `cf221a91...`) であり、`shared-sdk` は 3 コントラクト未出力です。
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / blockchain-abi` (正規11コントラクト Arbitrum One ABI レジストリおよび3者間整合性監査)

**メタラング・メタバース (MetaRang)** の Arbitrum One (`chainId: 42161`) 正規 ABI レジストリ兼決定論的 SHA-256 ビルドパイプライン (`@world-of-metarang/blockchain-abi@1.1.0`、`REPO-036`)。`scripts/build-abi-registry.mjs` により 11 個のレガシー `.abi`/`.json.txt` を `dist/abis/*.abi.json`、型付き ESM (`dist/index.mjs`、`dist/index.d.ts`)、`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`、`2/2` テスト合格) へ正規化します。`shared-contracts`・`shared-sdk`・実 Solidity リポジトリとの 3 者間照合により **2 件の HIGH 不整合** を実証: (1) `SEC-ABI-01` — `PSCToken.abi.json` は実態が旧 `StepVestingWallet` ABI (`PSCToken` との一致 `0/21`)、`UniswapV3Liquidity.abi.json` は Uniswap V2 Factory (`createPair`/`getPair`、V3 との一致 `0/7`) であり、`PSCTreasury`/`SupplyChainModule`/`MerkleAirdrop`/`token-psd` が完全欠落、(2) `SEC-ABI-02` — 全 11 件の AST は `shared-contracts` と完全一致するもののコンパクト JS と空白入り Python JSON の差異で SHA-256 は `0/11` 一致 (`19082e23...` 対 `cf221a91...`) であり、`shared-sdk` は 3 コントラクト未出力です。

> **セキュリティおよび公開リポジトリに関する注意:** 秘密鍵、シードフレーズ、本番RPCキー、`.env` シークレット、未暗号化の認証情報を公開ブランチ・Issue・Pull Requestにコミットしないでください。スマートコントラクトやDeFiの脆弱性は `SECURITY.md` に従い非公開で報告してください。

---

## 1. アーキテクチャ上の役割と4次元ガバナンス分類 (4D Taxonomy)

**メタラング・メタバース (MetaRang)** の Arbitrum One (`chainId: 42161`) 正規 ABI レジストリ兼決定論的 SHA-256 ビルドパイプライン (`@world-of-metarang/blockchain-abi@1.1.0`、`REPO-036`)。`scripts/build-abi-registry.mjs` により 11 個のレガシー `.abi`/`.json.txt` を `dist/abis/*.abi.json`、型付き ESM (`dist/index.mjs`、`dist/index.d.ts`)、`dist/index.json` (`bundle_sha256 = 19082e2373813c11...`、`2/2` テスト合格) へ正規化します。`shared-contracts`・`shared-sdk`・実 Solidity リポジトリとの 3 者間照合により **2 件の HIGH 不整合** を実証: (1) `SEC-ABI-01` — `PSCToken.abi.json` は実態が旧 `StepVestingWallet` ABI (`PSCToken` との一致 `0/21`)、`UniswapV3Liquidity.abi.json` は Uniswap V2 Factory (`createPair`/`getPair`、V3 との一致 `0/7`) であり、`PSCTreasury`/`SupplyChainModule`/`MerkleAirdrop`/`token-psd` が完全欠落、(2) `SEC-ABI-02` — 全 11 件の AST は `shared-contracts` と完全一致するもののコンパクト JS と空白入り Python JSON の差異で SHA-256 は `0/11` 一致 (`19082e23...` 対 `cf221a91...`) であり、`shared-sdk` は 3 コントラクト未出力です。

| ガバナンス次元 | コード検証済み事実値 | 正規リファレンス |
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

## 2. クロスリポジトリ構成と Arbitrum One (`42161`) トポロジ

### 2.1 リポジトリ間依存関係および影響範囲フローチャート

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

### 2.2 オンチェーン実行・カストディ・ABI検証シーケンス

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

## 3. コードベース解剖と完全エクスポートシンボル一覧

### 3.1 検証済みリポジトリディレクトリ構造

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

### 3.2 エクスポート済みコントラクト・関数・シンボル完全表 (AST実測)

全 `21` エントリのASTシンボル・スナップショットは `WORLD-OF-METARANG/code-graph/snapshots/repos/blockchain-abi.symbols.json` にアーカイブされています:

| シンボル / コントラクト / 成果物 | 種別 | ソースファイル・行番号 |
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

## 4. コントラクト・トケノミクス・3者間ABI整合性検証

### 4.1 クロスリポジトリ契約・トケノミクス・ABI整合性マトリクス

| コントラクト / 連携対象 | インターフェース / 仕様 | 監査検証ステータス (`AUDIT-v2026.12.19-R3`) |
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

### 4.2 標準統合・検証およびABI利用スニペット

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

## 5. 正確なインストール・同期・ビルド・ローカル検証コマンド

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

## 6. 環境・ネットワーク (`42161`)・セキュリティ設定マトリクス

| 設定キー / パラメータ | スコープ / ネットワーク層 | 運用上の役割とセキュリティ境界 |
| :--- | :--- | :--- |
| `NODE_VERSION` | `package.json:29` (`>=22.0.0`) | Zero-dependency Node.js 22+ native ESM & `node:crypto` / `node:test` runtime. |
| `chainId` / `network` | `dist/index.json:4-5` (`42161` / `arbitrum-one`) | Canonical Arbitrum One registry; deployed contract addresses not yet embedded (`SEC-ABI-03`). |
| `bundle_sha256` | `dist/index.json:6` (`19082e23...`) | Compact JS `JSON.stringify` SHA-256; diverges from `shared-contracts` spaced Python hash `cf221a91...` (`SEC-ABI-02`). |
| `--check` CLI flag | `scripts/build-abi-registry.mjs:93-109` | Verifies `dist/index.json` `bundle_sha256`; extend in `MR-ABI-02` to verify all `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}`. |

---

## 7. ゼロオーバーライド4ゲート `ci-actions@v2` ガバナンスと検出済み監査項目

### 7.1 必須の4つのゼロオーバーライド CI/CD ハードゲート

| ハードゲート | 再利用ワークフロー (`ci-actions@v2`) | 決定論的強制チェック範囲 |
| :--- | :--- | :--- |
| ゲート 1: `governance` | `reusable-pr-governance.yml@v2` | Conventional Commitタイトル、DCO署名 (`Signed-off-by`)、`Citizen-ID`、`Task-UID`、`Closes WORLD-OF-METARANG/<repo>#<num>` 連携を検証。 |
| ゲート 2: `auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` および `reusable-domain-pr-gates.yml@v2` | スタック自動検出、Foundry/Solidity/Node/JSON 検証、ABIスキーマ検証、厳格なLF改行チェックを実施。 |
| ゲート 3: `security-gate` | `reusable-security-gate.yml@v2` | ゼロオーバーライド方針下でGitleaks機密スキャン、Semgrep SAST、Trivy依存関係スキャン、40文字Action SHA固定、AIレッドチーム監査を実行。 |
| ゲート 4: `ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | 連携した `task-hub` 必須仕様およびバイリンガル引継ぎ文書 `docs/tasks/<TASK-UID>/README.md` に対するPR差分の行単位監査を実行。 |

### 7.2 アクティブなスマートコントラクト・`sharp-edges`・`insecure-defaults`・CI 監視項目 (`AUDIT-v2026.12.19-R3`)

| 検出ID | 重要度 | ファイル:行アンカーとコミット帰属 | 検証済みフォレンジック証拠と影響 |
| :--- | :---: | :--- | :--- |
| `SEC-ABI-01` | **HIGH** | `PSC_ABI.json.txt; LqABI.json.txt; dist/abis/PSCToken.abi.json; dist/abis/UniswapV3Liquidity.abi.json` (`e46f869d | 2026-06-16 | Parsa.Rad | Add files via upload; b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13)`) | **Semantic ABI mismatch vs live Solidity contracts (`PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory`, `token-psd` absent)** — `dist/abis/PSCToken.abi.json` (`11` functions: `beneficiary`, `release`, `stepDuration`, `totalSteps`, `vestedAmount`, etc.) is a legacy `StepVestingWallet` ABI with `0/21` overlap against live `token-psc/src/ParadiseSupplyChain.sol` (`ERC20`/`ERC20Burnable`/`ERC20Permit`/`setTreasury`). `dist/abis/UniswapV3Liquidity.abi.json` (`createPair`, `getPair`) is a Uniswap V2 Factory ABI with `0/7` overlap against Uniswap V3 `defi-uniswap-liquidity`. `PSCTreasury`, `SupplyChainModule`, `MerkleAirdrop`, and `token-psd` are completely absent from the registry, and `CitizenLevelCore`/`CitizenLevelsPele` are 1-function stubs. |
| `SEC-ABI-02` | **HIGH** | `scripts/build-abi-registry.mjs:46-47,76-78; dist/index.json:6 vs shared-contracts/abis/index.json:6` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri | feat(abi): add canonical 11-contract SHA-256 ABI build pipeline (#13)`) | **Compact vs spaced JSON SHA-256 canonicalization drift (`19082e23...` vs `cf221a91...`) across 11/11 contracts** — All `11/11` ABI ASTs are 100% identical between `blockchain-abi/dist/abis/*.abi.json` and `shared-contracts/abis/*.abi.json`, yet `0/11` per-contract digests match (`bundle_sha256` = `19082e2373813c11d122093a71fabe70abaa42b3132d20bf883d9d459b62dbd4` vs `cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`). `build-abi-registry.mjs:46` hashes compact JS `JSON.stringify(abi)`, whereas `shared-contracts` hashed Python's default spaced `json.dumps(abi)`, breaking cross-repo cryptographic provenance verification. |
| `SEC-ABI-03` | **MEDIUM** | `dist/index.json vs shared-sdk/src/contracts/abis.ts; Pele.jason.txt` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); e46f869d | 2026-06-16 | Parsa.Rad`) | **Downstream `shared-sdk` missing 3/11 ABIs, zero deployed Arbitrum addresses & 5 legacy CRLF `.txt` source files** — `shared-sdk/src/contracts/abis.ts` exports only `8/11` contracts (omitting `CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`); `dist/index.json` carries no Arbitrum One (`42161`) / Arbitrum Sepolia (`421614`) deployment address map; and `5` root legacy ABI files (`LevelRewardNFT_ABI.json.txt`, `LqABI.json.txt`, `PSC_ABI.json.txt`, `Pele.jason.txt`, `levelABI.json.txt`) retain `CRLF` endings and typo extensions. |
| `SEC-ABI-04` | **MEDIUM** | `scripts/build-abi-registry.mjs:96-109; .github/workflows/metarang-core.yml:34` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); 49462f5c | 2026-12-17 | hosseinqadiri`) | **`--check` mode skips per-file `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}` verification + CI queue drift** — `scripts/build-abi-registry.mjs:96-109` checks only `dist/index.json`'s `bundle_sha256` without verifying individual `dist/abis/*.abi.json`, `dist/index.mjs`, or `dist/index.d.ts` byte-for-byte against regenerated output; `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue-First ワークフロー・XP帰属・5大ガバナンス金庫

40リポジトリで構成される **メタラング・メタバース (MetaRang)** エコシステムにおけるすべてのスマートコントラクト、DeFiスクリプト、ABI、ドキュメント変更は `WORLD-OF-METARANG/task-hub` の単一窓口ライフサイクルに従います。`main` への直接プッシュは厳禁です。コントリビュータは承認済み `Task-UID` を取得し、ブランチプッシュ前に GitHub Sub-Issues API でサブIssueを紐づけ、全コミットに DCO (`git commit -s`) 署名を付し、`docs/tasks/<TASK-UID>/README.md` と4セクションのバイリンガルPRテンプレートで提出します。

**同期済み5大ガバナンス金庫アーカイブ (`AUDIT-v2026.12.19-R3` · `37/40` カバレッジ):**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/blockchain-abi/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/blockchain-abi.symbols.json` (`21` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/blockchain-abi.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/blockchain-abi-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/blockchain-abi.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **標準ロールとアーキテクチャ層:** `blockchain-abi` · `blockchain` / `blockchain-cryptography` (`ci_profile: abi-json`) — Canonical Arbitrum contract JSON ABIs (PSCToken, PSCVesting & sovereign assets) | مرجع رسمی فایل‌های ABI قراردادهای هوشمند آربیتروم متارنگ
- **GOV-STAGE-11 デリバリー経路:** 標準ガバナンス保護 `PR -> main` (`dokploy_stage_enabled: false`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts)
- **下流コンシューマー（`LOCKSTEP` ピア）:** [`contracts-citizen-levels`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels)
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-TOK-10`](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/scripts/build-abi-registry.mjs#L38-L91) (compileRegistry) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
