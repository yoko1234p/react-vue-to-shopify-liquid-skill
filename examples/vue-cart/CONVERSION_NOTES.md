# Vue CartContainer 轉換筆記

## Vuex State → Shopify Objects 對照

| Vuex State | Shopify Equivalent | 說明 |
|-----------|-------------------|------|
| `state.cart.items` | `{{ cart.items }}` | 購物車商品陣列 |
| `state.cart.isCheckingOut` | 前端狀態（不需後端） | 用 JS 變數管理 |
| `getters.itemCount` | `{{ cart.item_count }}` | 商品總數 |
| `getters.subtotal` | `{{ cart.total_price }}` | 小計（Shopify 已含稅） |
| `getters.shippingCost` | 結帳頁計算 | Shopify 在結帳頁處理運費 |
| `getters.total` | `{{ cart.total_price }}` | 總價 |
| `actions.updateQuantity` | `/cart/change.js` API | AJAX 更新數量 |
| `actions.removeItem` | `/cart/change.js` API | AJAX 移除商品（quantity: 0） |
| `actions.checkout` | `<form action="/cart" method="post">` | 原生表單提交到結帳 |

## 主要變更

### 1. 移除 Vuex Store
Vue 使用 Vuex 管理全局狀態，Shopify 使用內建物件：
- **Server-side**: `{{ cart }}` object（頁面載入時）
- **Client-side**: Ajax Cart API（動態更新）

### 2. Vue Router → 原生連結
```vue
<!-- Vue Router -->
<router-link to="/products">Continue Shopping</router-link>
```

```liquid
<!-- Shopify Liquid -->
<a href="{{ routes.all_products_collection_url }}">Continue Shopping</a>
```

### 3. 數量更新：Vuex Action → Ajax API
**Vue (Vuex):**
```javascript
this.updateQuantity(item.id, quantity)
  .then(() => {
    // Vuex 自動更新 state
  });
```

**Shopify (Ajax):**
```javascript
fetch('/cart/change.js', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ line, quantity })
})
.then(res => res.json())
.then(cart => {
  // 手動更新 UI
  this.updateCartUI(cart);
});
```

### 4. Web Components 封裝
使用 Web Components 替代 Vue 組件：
- **好處**: 原生支援，無需框架
- **結構**: 類似 Vue 的生命週期和方法
- **事件**: 使用 `addEventListener` 替代 `@click`

### 5. 表單處理
Vue 使用 methods，Shopify 使用原生表單或 AJAX：

**結帳流程:**
```html
<form action="/cart" method="post" novalidate>
  <button type="submit" name="checkout">
    Proceed to Checkout
  </button>
</form>
```

## 購物車 API 端點

| 端點 | 方法 | 用途 | 返回 |
|-----|------|------|------|
| `/cart.js` | GET | 獲取購物車數據 | JSON |
| `/cart/add.js` | POST | 添加商品 | JSON |
| `/cart/change.js` | POST | 更新數量 | JSON |
| `/cart/update.js` | POST | 批量更新或更新 note | JSON |
| `/cart/clear.js` | POST | 清空購物車 | JSON |

## Edge Cases 處理

### 1. 空購物車
```liquid
{%- if cart.item_count == 0 -%}
  <!-- 顯示空購物車訊息 -->
{%- else -%}
  <!-- 顯示購物車內容 -->
{%- endif -%}
```

### 2. 庫存限制
```liquid
<input
  type="number"
  max="{{ item.variant.inventory_quantity }}"
  ...
>
```

### 3. 單一變體產品
```liquid
{%- unless item.product.has_only_default_variant -%}
  <p>{{ item.variant.title }}</p>
{%- endunless -%}
```

### 4. 免運費門檻
```liquid
{%- if cart.total_price < 5000 -%}
  <span>Calculated at checkout</span>
{%- else -%}
  <span>FREE</span>
{%- endif -%}
```

## 測試清單

- [ ] 空購物車顯示正確訊息
- [ ] 商品列表正確渲染
- [ ] 數量更新立即反映在 UI
- [ ] 移除商品有確認提示
- [ ] 小計和總價計算正確
- [ ] 庫存限制正常運作
- [ ] 單一變體產品不顯示變體名稱
- [ ] 免運費門檻顯示正確
- [ ] 結帳按鈕導向正確頁面
- [ ] Order notes 保存成功
- [ ] 響應式設計在各裝置正常
- [ ] AJAX 錯誤時顯示訊息
- [ ] 購物車計數在頭部同步更新

## Vuex vs Shopify 架構比較

### Vuex 架構
```
Vue Component
    ↓
  Vuex Actions (API calls)
    ↓
  Vuex Mutations (update state)
    ↓
  Vuex State (single source of truth)
    ↓
  Vue Component (re-render)
```

### Shopify 架構
```
Liquid Template (server-rendered)
    ↓
  {{ cart }} object (initial state)
    ↓
  JavaScript (user interaction)
    ↓
  Ajax Cart API (POST /cart/change.js)
    ↓
  Manual UI update or reload
```

## 效能優化

1. **減少 API 調用**
   - 使用 debounce 延遲數量更新
   - 批量更新多個商品

2. **優化 UI 更新**
   - 只更新變更的部分，不重載整頁
   - 使用 loading 狀態提供反饋

3. **錯誤處理**
   - 網路錯誤時顯示友好訊息
   - 提供重試機制

## 進階功能建議

1. **Cart Drawer**: 側邊欄購物車（不離開當前頁面）
2. **Gift Wrapping**: 禮物包裝選項
3. **Cart Upsells**: 購物車內推薦商品
4. **Progress Bar**: 免運費進度條
5. **Bundled Products**: 套裝商品優惠
