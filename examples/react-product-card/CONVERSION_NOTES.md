# ProductCard 轉換筆記

## 轉換對照表

| React | Shopify Liquid | 說明 |
|-------|---------------|------|
| `product.id` | `{{ product.id }}` | 產品 ID |
| `product.title` | `{{ product.title }}` | 產品標題 |
| `product.price` | `{{ product.price \| money }}` | 價格（使用 money filter 格式化） |
| `product.compareAtPrice` | `{{ product.compare_at_price }}` | 原價 |
| `product.image` | `{{ product.featured_image \| image_url }}` | 主圖片 |
| `product.url` | `{{ product.url }}` | 產品 URL |
| `product.available` | `{{ product.available }}` | 是否有貨 |
| `onClick={handleAddToCart}` | `<form method="post" action="/cart/add">` | 加入購物車改用表單提交或 AJAX |

## 主要變更

### 1. Props → Liquid Variables
React 的 props 轉換為 Liquid snippet 的參數：
```liquid
{% render 'product-card', product: product, show_vendor: true %}
```

### 2. Event Handler → Form + AJAX
React 的 `onClick` 改為：
- **選項 1**: 傳統表單提交（頁面重載）
- **選項 2**: AJAX 提交（推薦，本範例使用此方式）

使用 Web Components 封裝 JavaScript 邏輯，避免全局污染。

### 3. 條件渲染
```jsx
// React
{discount && <span>-{discount}%</span>}
```

```liquid
{%- if discount_percent > 0 -%}
  <span>-{{ discount_percent }}%</span>
{%- endif -%}
```

### 4. 計算邏輯
React 的 JavaScript 計算移到 Liquid：
```liquid
{%- liquid
  assign discount = product.compare_at_price | minus: product.price
  assign discount_percent = discount | times: 100.0 | divided_by: product.compare_at_price | round
-%}
```

### 5. Accessibility 增強
- 添加 `role="article"` 和 `aria-labelledby`
- 圖片包含 `width` 和 `height` 屬性（防止 layout shift）
- 按鈕包含 `aria-label`

### 6. Edge Cases 處理
- **無圖片情況**: 顯示 placeholder icon
- **售罄產品**: 按鈕 disabled 並顯示 "Sold Out"
- **無折扣**: 不顯示折扣 badge
- **圖片 alt text**: 使用 `featured_image.alt` 或 fallback 到 `product.title`

## 測試清單

- [ ] 產品有圖片時正確顯示
- [ ] 產品無圖片時顯示 placeholder
- [ ] 折扣百分比計算正確
- [ ] 有貨產品可以加入購物車
- [ ] 售罄產品按鈕 disabled
- [ ] AJAX 加入購物車成功
- [ ] AJAX 失敗時顯示錯誤訊息
- [ ] 響應式設計在各裝置正常
- [ ] Keyboard navigation 可用
- [ ] Screen reader 可正確讀取

## 效能優化

1. **圖片優化**
   - 使用 `image_url` filter 指定尺寸
   - 添加 `loading="lazy"`
   - 包含 `width` 和 `height` 防止 CLS

2. **JavaScript 優化**
   - 使用 Web Components（只定義一次）
   - AJAX 請求使用 Fetch API
   - 錯誤處理完整

3. **Liquid 優化**
   - 使用 `{%- liquid -%}` tag 減少空白
   - 計算邏輯集中在頂部
   - 避免重複的 Liquid 邏輯

## 進階功能建議

如果需要更複雜的功能，可以考慮：

1. **Quick Add Modal**: 點擊按鈕彈出快速購買視窗
2. **Variant Selector**: 支援多變體產品選擇
3. **Wishlist Integration**: 加入願望清單功能
4. **Product Quick View**: 快速查看產品詳情
5. **Color Swatches**: 顯示產品顏色選項
