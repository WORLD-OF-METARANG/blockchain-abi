# MR-INFRA-07-CONTRACTS — Canonical ABI Normalization & SHA-256 Release Pipeline

## English Summary
- **Repository:** `WORLD-OF-METARANG/blockchain-abi`
- **Deliverables:** Zero-dependency ESM package `@world-of-metarang/blockchain-abi`, deterministic compiler `scripts/build-abi-registry.mjs`, normalized `dist/abis/*.abi.json` envelopes for all 11 Arbitrum One contracts (`chainId: 42161`), `dist/index.json` SHA-256 manifest, and automated `node:test` verification suite.
- **Downstream Handoff:** Consumed by `WORLD-OF-METARANG/shared-contracts` and `WORLD-OF-METARANG/shared-sdk`.

## خلاصه فارسی
پایپ‌لاین استانداردسازی و تولید خودکار مانیفست هش `SHA-256` برای هر ۱۱ قرارداد هوشمند متارنگ در شبکه Arbitrum One بدون وابستگی خارجی آسیب‌پذیر و همراه با تست‌های خودکار `npm test` پیاده‌سازی شد.
