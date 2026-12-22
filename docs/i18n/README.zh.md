<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | d92c47581f6c -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / blockchain-abi" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/blockchain-abi" />
  <meta itemprop="programmingLanguage" content="Node.js >=22 ESM (`scripts/build-abi-registry.mjs`, `dist/index.{json,mjs,d.ts}`, `node:test`), 11 Arbitrum One (`42161`) Contract ABIs" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言 (7/7)：** [English](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/docs/i18n/README.ja.md)
> **Governance Role (`blockchain-cryptography` · `REPO-036`):** **梅塔朗元宇宙世界 (MetaRang)** 的 Arbitrum One (`chainId: 42161`) 权威 ABI 注册表与确定性 SHA-256 构建管道 (`@world-of-metarang/blockchain-abi@1.1.0`，`REPO-036`)。通过 `scripts/build-abi-registry.mjs` 将 `11` 个遗留 `.abi`/`.json.txt` 文件规范化为 `dist/abis/*.abi.json`、强类型 ESM (`dist/index.mjs`、`dist/index.d.ts`) 及 `dist/index.json` (`bundle_sha256 = 19082e2373813c11...`，`2/2` 测试通过)。与 `shared-contracts`、`shared-sdk` 及真实 Solidity 仓库的三方核验确认 **2 项 HIGH 失配**：(1) `SEC-ABI-01` — `PSCToken.abi.json` 实为旧版 `StepVestingWallet` ABI（与真实 `PSCToken` 仅 `0/21` 匹配），`UniswapV3Liquidity.abi.json` 实为 Uniswap V2 Factory (`createPair`/`getPair`，与 V3 仅 `0/7` 匹配），且缺失 `PSCTreasury`、`SupplyChainModule`、`MerkleAirdrop` 及 `token-psd`；(2) `SEC-ABI-02` — 11 个 ABI 的 AST 与 `shared-contracts` 100% 相同，但因 JS 紧凑序列化与 Python 带空格序列化差异导致 0/11 SHA-256 一致 (`19082e23...` vs `cf221a91...`)，且 `shared-sdk` 缺少 3 个合约导出。
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / blockchain-abi` (Arbitrum One 11 合约标准 ABI 注册表与三方一致性审计)

**梅塔朗元宇宙世界 (MetaRang)** 的 Arbitrum One (`chainId: 42161`) 权威 ABI 注册表与确定性 SHA-256 构建管道 (`@world-of-metarang/blockchain-abi@1.1.0`，`REPO-036`)。通过 `scripts/build-abi-registry.mjs` 将 `11` 个遗留 `.abi`/`.json.txt` 文件规范化为 `dist/abis/*.abi.json`、强类型 ESM (`dist/index.mjs`、`dist/index.d.ts`) 及 `dist/index.json` (`bundle_sha256 = 19082e2373813c11...`，`2/2` 测试通过)。与 `shared-contracts`、`shared-sdk` 及真实 Solidity 仓库的三方核验确认 **2 项 HIGH 失配**：(1) `SEC-ABI-01` — `PSCToken.abi.json` 实为旧版 `StepVestingWallet` ABI（与真实 `PSCToken` 仅 `0/21` 匹配），`UniswapV3Liquidity.abi.json` 实为 Uniswap V2 Factory (`createPair`/`getPair`，与 V3 仅 `0/7` 匹配），且缺失 `PSCTreasury`、`SupplyChainModule`、`MerkleAirdrop` 及 `token-psd`；(2) `SEC-ABI-02` — 11 个 ABI 的 AST 与 `shared-contracts` 100% 相同，但因 JS 紧凑序列化与 Python 带空格序列化差异导致 0/11 SHA-256 一致 (`19082e23...` vs `cf221a91...`)，且 `shared-sdk` 缺少 3 个合约导出。

> **安全与公开仓库声明：** 严禁将私钥、助记词、生产 RPC 密钥、`.env` 机密或未加密凭证提交至公开分支、Issue 或 Pull Request。请严格按照 `SECURITY.md` 机密上报智能合约或 DeFi 漏洞。

---

## 1. 架构角色与四维治理分类法 (4D Taxonomy)

**梅塔朗元宇宙世界 (MetaRang)** 的 Arbitrum One (`chainId: 42161`) 权威 ABI 注册表与确定性 SHA-256 构建管道 (`@world-of-metarang/blockchain-abi@1.1.0`，`REPO-036`)。通过 `scripts/build-abi-registry.mjs` 将 `11` 个遗留 `.abi`/`.json.txt` 文件规范化为 `dist/abis/*.abi.json`、强类型 ESM (`dist/index.mjs`、`dist/index.d.ts`) 及 `dist/index.json` (`bundle_sha256 = 19082e2373813c11...`，`2/2` 测试通过)。与 `shared-contracts`、`shared-sdk` 及真实 Solidity 仓库的三方核验确认 **2 项 HIGH 失配**：(1) `SEC-ABI-01` — `PSCToken.abi.json` 实为旧版 `StepVestingWallet` ABI（与真实 `PSCToken` 仅 `0/21` 匹配），`UniswapV3Liquidity.abi.json` 实为 Uniswap V2 Factory (`createPair`/`getPair`，与 V3 仅 `0/7` 匹配），且缺失 `PSCTreasury`、`SupplyChainModule`、`MerkleAirdrop` 及 `token-psd`；(2) `SEC-ABI-02` — 11 个 ABI 的 AST 与 `shared-contracts` 100% 相同，但因 JS 紧凑序列化与 Python 带空格序列化差异导致 0/11 SHA-256 一致 (`19082e23...` vs `cf221a91...`)，且 `shared-sdk` 缺少 3 个合约导出。

| 治理维度 | 源码核验真值 | 权威参考 |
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

## 2. 跨仓库架构与 Arbitrum One (`42161`) 拓扑

### 2.1 跨仓库依赖与影响半径流程图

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

### 2.2 链上执行、多签托管与 ABI 核验时序图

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

## 3. 代码库解剖与完整导出符号矩阵

### 3.1 已核验仓库目录结构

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

### 3.2 完整导出合约、函数与符号表 (AST 事实基线)

完整的 `21` 条 AST 符号快照已归档于 `WORLD-OF-METARANG/code-graph/snapshots/repos/blockchain-abi.symbols.json`：

| 符号 / 合约 / 产物 | 类型 | 源文件与行号 |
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

## 4. 合约、代币经济学与三方 ABI 一致性核验

### 4.1 跨仓库合约、代币经济学与 ABI 核验矩阵

| 合约 / 关联仓库 | 接口 / 规范 | 审计核验状态 (`AUDIT-v2026.12.19-R3`) |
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

### 4.2 标准集成、核验与 ABI 调用示例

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

## 5. 精确安装、同步、构建与本地验证命令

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

## 6. 环境、网络 (`42161`) 与安全配置矩阵

| 配置键 / 参数 | 作用域 / 网络层 | 运维角色与安全边界 |
| :--- | :--- | :--- |
| `NODE_VERSION` | `package.json:29` (`>=22.0.0`) | Zero-dependency Node.js 22+ native ESM & `node:crypto` / `node:test` runtime. |
| `chainId` / `network` | `dist/index.json:4-5` (`42161` / `arbitrum-one`) | Canonical Arbitrum One registry; deployed contract addresses not yet embedded (`SEC-ABI-03`). |
| `bundle_sha256` | `dist/index.json:6` (`19082e23...`) | Compact JS `JSON.stringify` SHA-256; diverges from `shared-contracts` spaced Python hash `cf221a91...` (`SEC-ABI-02`). |
| `--check` CLI flag | `scripts/build-abi-registry.mjs:93-109` | Verifies `dist/index.json` `bundle_sha256`; extend in `MR-ABI-02` to verify all `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}`. |

---

## 7. 零绕过四道 `ci-actions@v2` 治理硬门禁与活跃审计发现

### 7.1 四道强制零绕过 CI/CD 硬门禁

| 硬门禁 | 可复用工作流 (`ci-actions@v2`) | 确定性强制检查范围 |
| :--- | :--- | :--- |
| 门禁 1：`governance` | `reusable-pr-governance.yml@v2` | 校验 Conventional Commit 标题、`Signed-off-by` DCO 签名、`Citizen-ID`、`Task-UID` 与 `Closes WORLD-OF-METARANG/<repo>#<num>` 关联。 |
| 门禁 2：`auto-ci` + `domain-pr-gates` | `reusable-auto-ci.yml@v2` 与 `reusable-domain-pr-gates.yml@v2` | 执行技术栈检测、Foundry/Solidity/Node/JSON 验证、ABI 规范校验与严格 LF 换行检查。 |
| 门禁 3：`security-gate` | `reusable-security-gate.yml@v2` | 在零绕过策略下运行 Gitleaks 密钥扫描、Semgrep SAST、Trivy 依赖漏洞扫描、40 位 Action SHA 锁定及 AI 红队审查。 |
| 门禁 4：`ai-spec-gate` | `reusable-ai-spec-gate.yml@v2` | 逐行核验 PR 变更是否符合 `task-hub` 强制规范及双语交付文档 `docs/tasks/<TASK-UID>/README.md`。 |

### 7.2 活跃智能合约、`sharp-edges`、`insecure-defaults` 与 CI 审计清单 (`AUDIT-v2026.12.19-R3`)

| 发现编号 | 严重等级 | 文件:行号锚点与提交归因 | 取证证据与安全影响 |
| :--- | :---: | :--- | :--- |
| `SEC-ABI-01` | **HIGH** | `PSC_ABI.json.txt; LqABI.json.txt; dist/abis/PSCToken.abi.json; dist/abis/UniswapV3Liquidity.abi.json` (`e46f869d | 2026-06-16 | Parsa.Rad | Add files via upload; b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13)`) | **Semantic ABI mismatch vs live Solidity contracts (`PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory`, `token-psd` absent)** — `dist/abis/PSCToken.abi.json` (`11` functions: `beneficiary`, `release`, `stepDuration`, `totalSteps`, `vestedAmount`, etc.) is a legacy `StepVestingWallet` ABI with `0/21` overlap against live `token-psc/src/ParadiseSupplyChain.sol` (`ERC20`/`ERC20Burnable`/`ERC20Permit`/`setTreasury`). `dist/abis/UniswapV3Liquidity.abi.json` (`createPair`, `getPair`) is a Uniswap V2 Factory ABI with `0/7` overlap against Uniswap V3 `defi-uniswap-liquidity`. `PSCTreasury`, `SupplyChainModule`, `MerkleAirdrop`, and `token-psd` are completely absent from the registry, and `CitizenLevelCore`/`CitizenLevelsPele` are 1-function stubs. |
| `SEC-ABI-02` | **HIGH** | `scripts/build-abi-registry.mjs:46-47,76-78; dist/index.json:6 vs shared-contracts/abis/index.json:6` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri | feat(abi): add canonical 11-contract SHA-256 ABI build pipeline (#13)`) | **Compact vs spaced JSON SHA-256 canonicalization drift (`19082e23...` vs `cf221a91...`) across 11/11 contracts** — All `11/11` ABI ASTs are 100% identical between `blockchain-abi/dist/abis/*.abi.json` and `shared-contracts/abis/*.abi.json`, yet `0/11` per-contract digests match (`bundle_sha256` = `19082e2373813c11d122093a71fabe70abaa42b3132d20bf883d9d459b62dbd4` vs `cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`). `build-abi-registry.mjs:46` hashes compact JS `JSON.stringify(abi)`, whereas `shared-contracts` hashed Python's default spaced `json.dumps(abi)`, breaking cross-repo cryptographic provenance verification. |
| `SEC-ABI-03` | **MEDIUM** | `dist/index.json vs shared-sdk/src/contracts/abis.ts; Pele.jason.txt` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); e46f869d | 2026-06-16 | Parsa.Rad`) | **Downstream `shared-sdk` missing 3/11 ABIs, zero deployed Arbitrum addresses & 5 legacy CRLF `.txt` source files** — `shared-sdk/src/contracts/abis.ts` exports only `8/11` contracts (omitting `CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`); `dist/index.json` carries no Arbitrum One (`42161`) / Arbitrum Sepolia (`421614`) deployment address map; and `5` root legacy ABI files (`LevelRewardNFT_ABI.json.txt`, `LqABI.json.txt`, `PSC_ABI.json.txt`, `Pele.jason.txt`, `levelABI.json.txt`) retain `CRLF` endings and typo extensions. |
| `SEC-ABI-04` | **MEDIUM** | `scripts/build-abi-registry.mjs:96-109; .github/workflows/metarang-core.yml:34` (`b0b6cb5d | 2026-12-18 | Hossein Ghadiri (#13); 49462f5c | 2026-12-17 | hosseinqadiri`) | **`--check` mode skips per-file `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}` verification + CI queue drift** — `scripts/build-abi-registry.mjs:96-109` checks only `dist/index.json`'s `bundle_sha256` without verifying individual `dist/abis/*.abi.json`, `dist/index.mjs`, or `dist/index.d.ts` byte-for-byte against regenerated output; `.github/workflows/metarang-core.yml:34` sets `ai-spec-gate.needs: [governance]` instead of `[governance, security-gate]`. |

---

## 8. `task-hub` Issue-First 工作流、XP 归属与五大治理金库

**梅塔朗元宇宙世界 (MetaRang)** 全部 40 个仓库中的所有智能合约、DeFi 脚本、ABI 及文档变更均严格遵循 `WORLD-OF-METARANG/task-hub` 单一入口治理流程，严禁直接推送 `main`。贡献者须先获取已批准的 `Task-UID`，在推送分支前通过 GitHub 原生 Sub-Issues API 绑定子 Issue，对每次提交附加 DCO 签名 (`git commit -s`)，编写双语交付文档 `docs/tasks/<TASK-UID>/README.md`，并按四段式双语模板提交 PR。

**同步五大治理金库归档 (`AUDIT-v2026.12.19-R3` · `37/40` 覆盖率)：**
- **Vault 1 (`audit-engine`):** `catalog/blockchain-cryptography/blockchain-abi/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`v2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/blockchain-abi.symbols.json` (`21` entries)
- **Vault 3 (`repo-topology`):** `topology/agents-guides/blockchain-abi.GEMINI.md` (mirrored to root `GEMINI.md`)
- **Vault 4 (`executive-specs`):** `architecture/dossiers/blockchain-cryptography/blockchain-abi-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/blockchain-abi.md` (`Schema.org/SoftwareSourceCode`)

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **规范角色与架构层:** `blockchain-abi` · `blockchain` / `blockchain-cryptography` (`ci_profile: abi-json`) — Canonical Arbitrum contract JSON ABIs (PSCToken, PSCVesting & sovereign assets) | مرجع رسمی فایل‌های ABI قراردادهای هوشمند آربیتروم متارنگ
- **GOV-STAGE-11 交付路径:** 标准受控 `PR -> main` 流程 (`dokploy_stage_enabled: false`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts)
- **下游消费方（`LOCKSTEP` 协同节点）:** [`contracts-citizen-levels`](https://github.com/WORLD-OF-METARANG/contracts-citizen-levels)
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-TOK-10`](https://github.com/WORLD-OF-METARANG/blockchain-abi/blob/main/scripts/build-abi-registry.mjs#L38-L91) (compileRegistry) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
