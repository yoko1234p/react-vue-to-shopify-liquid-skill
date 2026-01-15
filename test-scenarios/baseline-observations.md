# Baseline 測試觀察結果

## 測試日期
2025-01-15

## 場景
基本 React Component (ProductCard) 轉換為 Shopify Liquid

## Agent 的表現

### ✅ 做得好的地方

1. **正確的檔案結構**
   - 創建了 snippets/product-card.liquid
   - 創建了 assets/product-card.css
   - 創建了 sections/featured-products.liquid

2. **基本 Liquid 語法正確**
   - 使用了 `{{ product.title }}`
   - 使用了 Liquid filters: `| money`, `| image_url`
   - 使用了 `{% render %}` 來引用 snippet

3. **考慮了響應式設計**
   - CSS 包含 mobile/tablet/desktop breakpoints
   - 圖片使用 responsive 處理

4. **提供了文檔**
   - 創建了使用說明
   - 提供了 React vs Liquid 對照表
   - 包含多種使用範例

### ❌ 關鍵遺漏和問題

#### 1. **沒有提及 Shopify 2.0 架構**
   - 沒有創建 `.json` template 檔案
   - 沒有使用 `{% schema %}` 區塊定義 settings
   - 缺少 theme blocks 和 presets 概念

   **Rationalization**: Agent 直接使用傳統 .liquid 檔案，可能因為這是「更簡單」的做法

#### 2. **缺少完整的工作流程規劃**
   - 沒有先分析整體 React app 架構
   - 直接跳到單個 component 轉換
   - 缺少「評估 → 規劃 → 執行 → 測試」循環

   **Rationalization**: "用戶只要求轉換這個 component"，忽略了實際項目需要整體規劃

#### 3. **沒有提供測試步驟**
   - 沒有提及 Shopify CLI: `shopify theme dev`
   - 沒有提及 Theme Check 驗證
   - 沒有說明如何在本地測試
   - 沒有 debugging 策略

   **Rationalization**: 可能認為「檔案創建好就算完成」

#### 4. **Props 對應策略不完整**
   - React props: `{ title, price, image, url }`
   - 直接假設對應到 Shopify `product` object
   - 沒有處理自訂 props 的情況
   - 沒有說明如果 props 結構不同怎麼辦

   **Rationalization**: "標準產品資料都是這樣"，缺少靈活性

#### 5. **缺少邊緣案例處理**
   - 產品沒有圖片時？
   - 價格為 0 或未設置？
   - URL 不存在？
   - 多個變體的產品？

   **Rationalization**: "基本案例夠用了"，忽略實際商店的複雜性

#### 6. **CSS 整合策略欠考量**
   - 直接創建獨立 CSS 檔案
   - 沒有考慮與現有 theme styles 衝突
   - 沒有提及 CSS variables
   - 沒有使用 theme settings 來控制樣式

   **Rationalization**: 可能認為「獨立 CSS 更容易管理」

#### 7. **缺少 Accessibility 完整考量**
   - 有 alt text，但沒有詳細說明
   - 沒有 ARIA labels
   - 沒有 keyboard navigation
   - 沒有 focus states 說明

   **Rationalization**: "基本 accessibility 夠用"

#### 8. **沒有迭代驗證循環**
   - 創建完檔案就結束
   - 沒有「測試 → 發現問題 → 修正」的流程
   - 沒有提及如何收集用戶反饋

   **Rationalization**: "一次做對就好"，忽略實際開發需要迭代

## 關鍵 Rationalizations 模式

以下是 agent 可能使用的 rationalization，需要在 skill 中明確反駁：

| Rationalization | 實際問題 | 應有做法 |
|----------------|---------|---------|
| "這只是簡單轉換，直接做就好" | 缺少規劃導致返工 | 先分析整體架構再開始轉換 |
| "用戶只要求轉這個 component" | 孤立轉換無法整合 | 理解完整 app 脈絡 |
| "Shopify 2.0 太複雜，用傳統方式就好" | 無法利用現代功能 | 優先使用 2.0 JSON schema |
| "測試可以之後再做" | 問題累積到部署時才發現 | 每個轉換都要立即測試 |
| "基本案例夠用了" | 實際使用時缺少容錯 | 必須處理邊緣案例 |
| "檔案創建好就算完成" | 未驗證實際運作 | 完成 = 測試通過 + 可部署 |

## Skill 需要解決的核心問題

基於以上觀察，skill 必須包含：

1. **強制性工作流程**
   - 分析 → 規劃 → 轉換 → 測試 → 迭代
   - 每個步驟都有檢查點

2. **架構優先原則**
   - 優先使用 Shopify 2.0
   - 理解完整 app 架構才開始轉換
   - 規劃整體 template/section 結構

3. **測試驅動轉換**
   - 轉換一個 component → 立即測試
   - 使用 Shopify CLI 本地驗證
   - Theme Check 必須通過

4. **完整性檢查清單**
   - Props 對應策略
   - 邊緣案例處理
   - Accessibility
   - 樣式整合
   - 效能考量

5. **明確的 Red Flags**
   - "我只轉換這個部分" → STOP
   - "測試之後再做" → STOP
   - "這樣應該夠用了" → STOP
   - "直接用傳統方式比較簡單" → STOP

## 下一步

使用這些觀察結果撰寫 skill，確保明確處理每個識別出的問題和 rationalization。
