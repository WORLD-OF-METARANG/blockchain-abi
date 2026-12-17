# `contracts/extensions/mr-infra-07-contracts` — مستندات ماژول مهندسی متارنگ | MetaRang Module Documentation

<!-- METARANG-TASK:MR-INFRA-07-CONTRACTS:START -->
## 📦 مشخصات معماری و اجرایی تسک `MR-INFRA-07-CONTRACTS` | Task Module Specification

- **عنوان تسک / Title:** [MR-INFRA-07-CONTRACTS] آماده‌سازی پایپ‌لاین انتشار خودکار ABI و همگام‌سازی کلیدهای ترجمه ۷ زبانه در مخازن مرجع | رزومه بین الملل متن باز
- **ایشوی مرجع در مرکز فرماندهی / Master Hub Issue:** [WORLD-OF-METARANG/task-hub#44](https://github.com/WORLD-OF-METARANG/task-hub/issues/44)
- **مخزن فعلی / Current Repository:** `WORLD-OF-METARANG/blockchain-abi`
- **مخازن همکار در این تسک / Participating Repositories:** `blockchain-abi`
- **مسیر ماژول / Target Directory:** `contracts/extensions/mr-infra-07-contracts/`
- **علت معماری ایجاد این دایرکتوری / Architectural Rationale:**  
  تفکیک ماژول قرارداد هوشمند برای ممیزی Slither، تست‌های Foundry و انتشار ABI استاندارد به `shared-contracts`.

### الزامات قطعی و معیارهای پذیرش (`Mandatory Spec`)
<!-- METARANG-HUB-META {"task_uid":"MR-INFRA-07-CONTRACTS","epic_uid":"EP-INFRA-00","target_repo":"blockchain-abi","shared_repos":"WORLD-OF-METARANG/i18n-engine, WORLD-OF-METARANG/shared-contracts, WORLD-OF-METARANG/shared-sdk","fanout_mode":"SPLIT_PER_REPO","domain":"blockchain","tier":"L3-advanced","base_score":875,"template_version":"v2.3.0","sla_due":"","depends_on":"MR-INFRA-02-TOPO, MR-INFRA-03-CI"} -->

| شناسه تسک | مخزن مقصد | سطح علمی | امتیاز پایه (`S_task`) | نسخه تمپلیت | مهلت SLA |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `MR-INFRA-07-CONTRACTS` | `blockchain-abi` | `L3-advanced` | **875** | `v2.3.0` | - |



### چک‌لیست مراحل اجرا و ارزیابی (`review:stage`)
- [ ] **Stage 1:** پیاده‌سازی اسکلت ماژول و اتصال به تایپ‌ها/قراردادهای استاندارد (`shared-contracts` / `shared-sdk`)
- [ ] **Stage 2:** تکمیل منطق اصلی، پوشش تست‌های خودکار و درخواست داوری میانی با برچسب `review:stage`
- [ ] **Stage 3:** پاس شدن ۱۰۰٪ گیت‌های امنیتی `ci-actions@v2` و تایید نهایی **Gemini 3.8 AI Spec Hard Gate**
<!-- METARANG-TASK:MR-INFRA-07-CONTRACTS:END -->
