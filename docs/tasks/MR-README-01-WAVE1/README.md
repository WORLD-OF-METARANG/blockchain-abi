# MR-README-01-WAVE1 — Full-Depth 8-Section, 7-Language Documentation & Web3 Forensic Sync (`WORLD-OF-METARANG/blockchain-abi`)

## English Architecture & Handoff Summary

- **Task-UID:** `MR-README-01-WAVE1`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Parent Hub Issue:** `WORLD-OF-METARANG/task-hub#98`
- **Linked Sub-Issue:** `WORLD-OF-METARANG/blockchain-abi#14`
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Stage:** `stage8a-web3` (`37/40`) · **Baseline SHA:** `b0b6cb5dbc642be5fe6e8b746068f88ffb883533`

### Verified Deliverables (Zero Production Contract / CI Mutations)
1. **Canonical 7-Language `README.md` Bundle:** Authored complete un-summarized 8-section documentation in `README.md` (`en-US`) and `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa-IR` & `ar-SA`) with `Schema.org/SoftwareSourceCode` microdata, 3 live `audit-engine` SVG badges, Mermaid architecture/sequence diagrams, AST symbol tables, and 3-way Arbitrum One (`42161`) ABI/tokenomics parity matrices.
2. **Canonical `GEMINI.md` Agent Guide:** Synchronized verbatim with `WORLD-OF-METARANG/repo-topology/topology/agents-guides/blockchain-abi.GEMINI.md`.
3. **Commit-Attributed Smart-Contract & DeFi Forensics (`sharp-edges` + `insecure-defaults`):**
- `SEC-ABI-01` (**HIGH**): Semantic ABI mismatch vs live Solidity contracts (`PSCToken` = `StepVestingWallet`, `UniswapV3Liquidity` = `UniswapV2Factory`, `token-psd` absent) (`PSC_ABI.json.txt; LqABI.json.txt; dist/abis/PSCToken.abi.json; dist/abis/UniswapV3Liquidity.abi.json`)
- `SEC-ABI-02` (**HIGH**): Compact vs spaced JSON SHA-256 canonicalization drift (`19082e23...` vs `cf221a91...`) across 11/11 contracts (`scripts/build-abi-registry.mjs:46-47,76-78; dist/index.json:6 vs shared-contracts/abis/index.json:6`)
- `SEC-ABI-03` (**MEDIUM**): Downstream `shared-sdk` missing 3/11 ABIs, zero deployed Arbitrum addresses & 5 legacy CRLF `.txt` source files (`dist/index.json vs shared-sdk/src/contracts/abis.ts; Pele.jason.txt`)
- `SEC-ABI-04` (**MEDIUM**): `--check` mode skips per-file `dist/abis/*.abi.json` & `dist/index.{mjs,d.ts}` verification + CI queue drift (`scripts/build-abi-registry.mjs:96-109; .github/workflows/metarang-core.yml:34`)
4. **Synchronized 5-Vault Archive (`37/40`):** Cross-linked to `audit-engine#10`, `code-graph#8`, `repo-topology#7`, `executive-specs#6`, and `metarang-media#109`.

### Local Verification Commands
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

<div dir="rtl" lang="fa-IR">

## خلاصه معماری و تحویل تسک (فارسی)

- **شناسه تسک (`Task-UID`):** `MR-README-01-WAVE1`
- **شناسه شهروندی (`Citizen-ID`):** `HM-2000001` (`@hosseinqadiri`)
- **ایشوی والد:** `WORLD-OF-METARANG/task-hub#98`
- **زیر‌ایشوی مخزن:** `WORLD-OF-METARANG/blockchain-abi#14`
- **کامیت پایه:** `b0b6cb5dbc642be5fe6e8b746068f88ffb883533` (`AUDIT-v2026.12.19-R3` · مرحله `stage8a-web3`)

### اقلام تحویلی راستی‌آزمایی‌شده (بدون تغییر در کد قراردادهای تولیدی)
1. بازنویسی کامل و بدون خلاصه‌سازی ۸ بخش استاندارد در `README.md` و ۶ فایل `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` با هدر `Schema.org/SoftwareSourceCode`، جهت `dir="rtl"` برای فارسی و عربی و ۳ نشان زنده SVG.
2. همگام‌سازی کامل `GEMINI.md` با خزانه `repo-topology` و ثبت دقیق یافته‌های ممیزی قراردادهای هوشمند، توکنومیکس و تطبیق سه‌جانبه ABI شبکه Arbitrum One (`42161`).
3. حفظ کامل سلامت کدهای تولیدی و پایش `0 CRLF` روی تمامی فایل‌های مستندات جدید.

</div>
