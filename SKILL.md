---
name: converting-react-vue-to-shopify-liquid
description: Use when converting React, Vue, Next.js, Nuxt.js, or Webflow applications to Shopify Liquid themes, or when migrating SPA/SSR architectures to Shopify's server-rendered platform
---

# Converting React/Vue to Shopify Liquid

## Overview

**Systematic conversion of modern JavaScript frameworks to Shopify Liquid using architecture-first planning and test-driven iteration.**

Core principle: Understand the entire application architecture before converting any single component. Each conversion must be immediately tested and validated.

## When to Use

Use this skill when encountering these specific situations:

**Conversion triggers:**
- "Convert this React app to Shopify"
- "Migrate Webflow site to Shopify"
- "Port Vue SPA to Shopify theme"
- "Transform Next.js to Shopify Liquid"
- Client requests SPA → Shopify migration
- Need to integrate modern framework code into Shopify

**Symptoms requiring this approach:**
- Existing SPA with complex state management (Redux, Vuex, Context API)
- Dynamic routing (React Router, Vue Router, Next.js routing)
- Client-side API calls that need server-side conversion
- Component hierarchy that maps to Shopify sections/snippets
- Heavy JavaScript interactivity needing Liquid alternatives

**When NOT to use:**
- Simple HTML/CSS conversion (use basic Liquid templating)
- Adding small components to existing Shopify theme (direct integration)
- Shopify app development (different architecture)
- Headless Shopify (keep React/Vue, use Storefront API)

## Mandatory Workflow

```dot
digraph conversion_flow {
    "Conversion request" [shape=doublecircle];
    "STOP: Analyze entire app architecture" [shape=box, style=filled, fillcolor=red, fontcolor=white];
    "Map architecture to Shopify" [shape=box];
    "Create conversion plan" [shape=box];
    "Convert ONE component/route" [shape=box];
    "Test immediately with CLI" [shape=box];
    "Tests pass?" [shape=diamond];
    "Fix issues" [shape=box];
    "More to convert?" [shape=diamond];
    "Final validation" [shape=box];
    "Deploy" [shape=doublecircle];

    "Conversion request" -> "STOP: Analyze entire app architecture";
    "STOP: Analyze entire app architecture" -> "Map architecture to Shopify";
    "Map architecture to Shopify" -> "Create conversion plan";
    "Create conversion plan" -> "Convert ONE component/route";
    "Convert ONE component/route" -> "Test immediately with CLI";
    "Test immediately with CLI" -> "Tests pass?";
    "Tests pass?" -> "More to convert?" [label="yes"];
    "Tests pass?" -> "Fix issues" [label="no"];
    "Fix issues" -> "Test immediately with CLI";
    "More to convert?" -> "Convert ONE component/route" [label="yes"];
    "More to convert?" -> "Final validation" [label="no"];
    "Final validation" -> "Deploy";
}
```

**Critical: Never skip the architecture analysis step.**

## Sequential Conversion Order

**Follow this order for systematic conversion:**

```dot
digraph sequential_order {
    "Architecture Analysis" [shape=box, style=filled, fillcolor=lightblue];
    "1. Layout (theme.liquid)" [shape=box];
    "2. Templates (.json/.liquid)" [shape=box];
    "3. Sections (.liquid + schema)" [shape=box];
    "4. Snippets (.liquid)" [shape=box];
    "5. Assets (CSS/JS)" [shape=box];
    "Test & Validate" [shape=box, style=filled, fillcolor=lightgreen];

    "Architecture Analysis" -> "1. Layout (theme.liquid)" [label="Base layer"];
    "1. Layout (theme.liquid)" -> "2. Templates (.json/.liquid)" [label="Page structure"];
    "2. Templates (.json/.liquid)" -> "3. Sections (.liquid + schema)" [label="Configurable modules"];
    "3. Sections (.liquid + schema)" -> "4. Snippets (.liquid)" [label="Reusable code"];
    "4. Snippets (.liquid)" -> "5. Assets (CSS/JS)" [label="Styles & Scripts"];
    "5. Assets (CSS/JS)" -> "Test & Validate";
}
```

**Why this order:**
1. **Layout first** - Contains header/footer shared across all pages
2. **Templates second** - Defines page structure (homepage/product/collection)
3. **Sections third** - Configurable content blocks within templates
4. **Snippets fourth** - Small reusable components (icons, buttons)
5. **Assets last** - Styles and scripts that reference above components

**IMPORTANT: Test after EACH conversion step, not at the end.**

## Required File Structure

```
theme/
├── layout/
│   └── theme.liquid          ← REQUIRED (only mandatory file)
├── templates/
│   ├── index.json            ← Homepage (Shopify 2.0)
│   ├── product.json          ← Product page
│   ├── collection.json       ← Collection page
│   └── cart.json             ← Cart page
├── sections/
│   ├── header.liquid         ← Header section (with {% schema %})
│   ├── footer.liquid         ← Footer section
│   └── product-card.liquid   ← Reusable sections
├── snippets/
│   ├── icon.liquid           ← Small reusable components
│   └── button.liquid         ← NOT editable in theme editor
├── assets/
│   ├── style.css             ← Stylesheets
│   ├── style.css.liquid      ← CSS with Liquid variables
│   ├── theme.js              ← JavaScript
│   └── images/               ← Images
└── config/
    └── settings_schema.json  ← Theme settings
```

**Critical Rules:**
- ❌ NEVER create sections outside `sections/` directory
- ❌ NEVER create snippets outside `snippets/` directory
- ✅ Use JSON templates (`.json`) for Shopify 2.0 when possible
- ✅ Assets can use `.liquid` extension for dynamic values

## Quick Reference: Framework to Shopify Mapping

| Source | Shopify Equivalent | Notes |
|--------|-------------------|-------|
| **React Component** | Section (`.liquid` + `{% schema %}`) | Use Shopify 2.0 JSON templates when possible |
| **React Component** | Snippet (`.liquid`) | For reusable, non-configurable parts |
| **Vue Component** | Section or Snippet | Same rules as React |
| **Props** | Liquid variables | `{{ variable }}` or section settings |
| **State (useState)** | Theme settings or AJAX | Server-rendered by default, AJAX for dynamic |
| **Redux/Vuex** | Theme settings + Liquid objects | `{{ cart }}`, `{{ customer }}`, metafields |
| **React Router** | Template files | `/products/:id` → `product.liquid` |
| **Vue Router** | Template files | Same as React Router |
| **Next.js pages/** | Template files | `pages/index.js` → `index.json` |
| **API calls (useEffect)** | Liquid objects + filters | `{{ product }}`, `{{ collection }}` |
| **API calls (dynamic)** | Ajax API | Shopify Cart API, Section Rendering API |
| **CSS Modules** | Asset files | `{{ 'filename.css' | asset_url }}` |
| **styled-components** | Regular CSS + theme settings | Extract to `.css`, use CSS variables |
| **Event handlers** | Vanilla JS or theme.js | `onclick`, event delegation |

## Architecture Analysis Checklist

Before converting ANY code, complete this analysis:

### 1. Routing Structure
- [ ] List all routes/pages in the app
- [ ] Map each route to Shopify template type:
  - `/` → `index.json` (Homepage)
  - `/products` → `collection.json` (Collection page)
  - `/products/:id` → `product.json` (Product page)
  - `/cart` → `cart.json` (Cart page)
  - `/about` → `page.about.json` (Static page)
  - `/search` → `search.json` (Search page)
- [ ] Identify dynamic routes and parameters
- [ ] Check for client-side routing that needs conversion

### 2. State Management
- [ ] Identify global state (Redux, Vuex, Context)
- [ ] Map state to Shopify equivalents:
  - Cart state → `{{ cart }}` object + Ajax Cart API
  - User state → `{{ customer }}` object
  - Product state → `{{ product }}` object
  - Custom state → Theme settings or metafields
- [ ] Determine which state needs AJAX updates

### 3. Component Hierarchy
- [ ] List all components
- [ ] Classify each component:
  - **Section** (configurable in theme editor) → `.liquid` with `{% schema %}`
  - **Snippet** (reusable, not configurable) → `.liquid` only
  - **Layout** (page wrapper) → `theme.liquid` or layout file
- [ ] Identify component props and their Shopify equivalents

### 4. Data Fetching
- [ ] List all API calls
- [ ] Map to Shopify data sources:
  - Product data → `{{ all_products }}`, `{{ collections }}`
  - Custom data → Metafields, Metaobjects
  - External APIs → Shopify Functions or proxy
- [ ] Identify which calls can be server-rendered vs AJAX

### 5. Styling Strategy
- [ ] **Analyze original CSS files** (if any)
  - Document what styles exist
  - Identify which styles are component-specific vs global
  - Plan migration strategy for existing styles
- [ ] Identify styling approach (CSS Modules, styled-components, etc.)
- [ ] Plan CSS integration:
  - Extract all styles to `.css` files in `assets/`
  - Use theme settings for customizable values
  - Leverage CSS variables for dynamic theming
  - **Address how original CSS will be handled** (migrate, replace, or merge)
- [ ] Check for third-party CSS frameworks

### 6. JavaScript Interactivity
- [ ] List interactive features
- [ ] **Identify animations** (CSS transitions, React Spring, Framer Motion, Webflow IX)
- [ ] Plan implementation:
  - Simple interactions → Vanilla JS in `theme.js`
  - Complex → Consider Alpine.js or Vue.js integration
  - Forms → Shopify Forms or custom AJAX
  - **Animations** → CSS transitions/animations, GSAP, or Alpine.js
- [ ] Animation migration strategy:
  - ❌ Webflow IX animations don't auto-convert
  - ✅ Recreate with CSS `@keyframes` for simple animations
  - ✅ Use [GSAP](https://greensock.com/gsap/) for complex timelines
  - ✅ Use [Alpine.js](https://alpinejs.dev/) for interactive state-based animations
  - ✅ Use Shopify's `data-*` attributes for animation triggers

## Conversion Patterns

### Pattern 1: React Component → Shopify Section (Shopify 2.0)

**Before (React):**
```jsx
// ProductCard.jsx
import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <a href={product.url}>View</a>
    </div>
  );
};
```

**After (Shopify Liquid Section):**
```liquid
{%- comment -%}
  File: sections/product-card.liquid
{%- endcomment -%}

<div class="product-card">
  {%- if section.settings.product != blank -%}
    {%- assign product = section.settings.product -%}
    <img
      src="{{ product.featured_image | image_url: width: 600 }}"
      alt="{{ product.featured_image.alt | default: product.title }}"
      loading="lazy"
    >
    <h3>{{ product.title }}</h3>
    <p class="price">{{ product.price | money }}</p>
    <a href="{{ product.url }}" class="button">View Product</a>
  {%- else -%}
    <p>Please select a product in theme settings</p>
  {%- endif -%}
</div>

{% schema %}
{
  "name": "Product Card",
  "settings": [
    {
      "type": "product",
      "id": "product",
      "label": "Product"
    }
  ],
  "presets": [
    {
      "name": "Product Card"
    }
  ]
}
{% endschema %}
```

### Pattern 2: React Router → Shopify Templates

**Before (React Router):**
```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/products/:id" element={<ProductDetail />} />
  <Route path="/cart" element={<Cart />} />
</Routes>
```

**After (Shopify Template Structure):**
```
templates/
  index.json              # Home page (/)
  collection.json         # Products listing (/collections/all)
  product.json            # Product detail (/products/product-handle)
  cart.json               # Cart page (/cart)

sections/
  home-hero.liquid        # Used in index.json
  product-grid.liquid     # Used in collection.json
  product-info.liquid     # Used in product.json
```

**JSON Template Example (templates/index.json):**
```json
{
  "sections": {
    "hero": {
      "type": "home-hero",
      "settings": {
        "title": "Welcome"
      }
    },
    "featured-products": {
      "type": "product-grid",
      "settings": {
        "collection": "frontpage"
      }
    }
  },
  "order": ["hero", "featured-products"]
}
```

### Pattern 3: Redux/Vuex State → Shopify Objects + AJAX

**Before (Redux):**
```jsx
const CartContainer = () => {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const removeItem = (id) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div>
      {items.map(item => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
};
```

**After (Shopify Liquid + AJAX):**
```liquid
{%- comment -%}
  File: sections/cart-items.liquid
{%- endcomment -%}

<div class="cart-items" data-cart-items>
  {%- for item in cart.items -%}
    <div class="cart-item" data-line-item="{{ forloop.index }}">
      <h3>{{ item.product.title }}</h3>
      <button
        class="remove-item"
        data-line="{{ forloop.index }}"
        aria-label="Remove {{ item.product.title }}"
      >
        Remove
      </button>
    </div>
  {%- endfor -%}
</div>

<script>
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.remove-item').forEach(button => {
    button.addEventListener('click', async (e) => {
      const line = e.target.dataset.line;

      try {
        const response = await fetch('/cart/change.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ line, quantity: 0 })
        });

        const cart = await response.json();
        // Update UI or reload section
        location.reload(); // Simple approach
      } catch (error) {
        console.error('Error removing item:', error);
      }
    });
  });
});
</script>
```

### Pattern 4: API Calls → Liquid Objects

**Before (React with API):**
```jsx
const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`/api/products?category=${category}`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [category]);

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
```

**After (Shopify Liquid):**
```liquid
{%- comment -%}
  File: sections/product-list.liquid
{%- endcomment -%}

{%- liquid
  assign collection_handle = section.settings.collection
  assign collection = collections[collection_handle]
-%}

<div class="product-list">
  {%- for product in collection.products -%}
    {%- render 'product-card', product: product -%}
  {%- endfor -%}
</div>

{% schema %}
{
  "name": "Product List",
  "settings": [
    {
      "type": "collection",
      "id": "collection",
      "label": "Collection"
    }
  ]
}
{% endschema %}
```

### Pattern 5: Form Handling

**Before (HTML form):**
```jsx
// React component with HTML form
const AddToCart = ({ productId }) => {
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ id: productId, quantity })
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} />
      <button type="submit">Add to Cart</button>
    </form>
  );
};
```

**After (Shopify Form tag):**
```liquid
{%- comment -%}
  File: sections/product-form.liquid
  CRITICAL: Must use {% form %} tag, not plain HTML <form>
{%- endcomment -%}

{% form 'product', product %}
  <input
    type="number"
    name="quantity"
    value="1"
    min="1"
    id="Quantity-{{ section.id }}"
  >

  <button
    type="submit"
    name="add"
    {% if product.selected_or_first_available_variant.available == false %}
      disabled
    {% endif %}
  >
    {% if product.selected_or_first_available_variant.available %}
      Add to Cart
    {% else %}
      Sold Out
    {% endif %}
  </button>

  <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
{% endform %}

{% schema %}
{
  "name": "Product Form",
  "settings": [
    {
      "type": "product",
      "id": "product",
      "label": "Product"
    }
  ]
}
{% endschema %}
```

**Why use `{% form %}` tag:**
- ✅ Automatic CSRF protection
- ✅ Correct action URL generation
- ✅ Shopify Ajax Cart API integration
- ✅ Multi-currency support
- ✅ Theme app extensions compatibility

**Common form types:**
- `{% form 'product' %}` - Add to cart
- `{% form 'customer_login' %}` - Customer login
- `{% form 'contact' %}` - Contact form
- `{% form 'new_comment' %}` - Blog comments

## Testing Requirements

**⚠️  CRITICAL: 你必須實際執行測試，不只是提供測試步驟。**

**「提供測試步驟」≠「完成測試」**

每次轉換後必須立即執行以下測試並報告結果：

### 1. Theme Check 驗證（必須實際執行）
```bash
# 你必須執行：
shopify theme check
```

**必須報告：**
- ✅ Errors: 0
- ✅ Warnings: X（列出具體 warnings）
- ✅ Style suggestions: Y（記錄但可接受）
- ❌ 任何 errors（必須立即修正）

**不可接受的報告：**
- ❌ "應該通過 Theme Check"
- ❌ "符合 Shopify 標準"

**Why first:** Theme Check 不需要 store 配置，可立即驗證語法和最佳實踐。先修正基礎錯誤，避免浪費時間設定 dev server。

### 2. Shopify CLI 本地測試（必須實際執行）
```bash
# 你必須執行（不是用戶執行）：
shopify theme dev
```

**必須報告：**
- ✅ 開發服務器成功啟動 URL: http://127.0.0.1:9292
- ✅ 瀏覽器訪問成功，無 404 錯誤
- ✅ Section/Template 正確渲染
- ✅ 所有互動功能正常（按鈕、表單等）
- ✅ 響應式設計在 mobile/tablet/desktop 正常
- ❌ 任何錯誤或警告（必須列出並修正）

**不可接受的報告：**
- ❌ "用戶可以執行 `shopify theme dev` 測試"
- ❌ "提供了完整測試步驟"
- ❌ "應該可以正常運作"

**Why second:** 需要 store 配置。在 Theme Check 通過後執行，確保基礎正確才進行實際預覽測試。

### 3. 效能測試（必須執行並報告分數）
```bash
# 使用 Lighthouse 或 PageSpeed Insights
```

**必須報告實際分數：**
- Performance: __/100 (目標 > 90)
- Accessibility: __/100 (目標 > 90)
- Best Practices: __/100 (目標 > 90)
- SEO: __/100 (目標 > 90)

**檢查項目並報告：**
- Liquid render time: __ ms
- Largest image size: __ KB
- JavaScript bundle size: __ KB
- CSS file size: __ KB

### 4. 跨瀏覽器測試（至少測試 2 個）
- [ ] Chrome (最新版本) - 結果：✅/❌
- [ ] Safari (最新版本) - 結果：✅/❌
- [ ] Mobile Safari (iOS) - 結果：✅/❌
- [ ] Chrome Mobile (Android) - 結果：✅/❌

**必須報告：**
- ✅ 哪些瀏覽器測試通過
- ❌ 任何瀏覽器特定問題

**⚠️  沒有實際測試報告 = 任務未完成。必須修正所有錯誤後才能繼續。**

## Red Flags - STOP and Reassess

These thoughts mean you're cutting corners:

| Red Flag | Reality | Correct Action |
|----------|---------|----------------|
| "我只轉換這個 component" | 孤立轉換無法整合 | 先分析整體架構 |
| "測試之後再做" | 問題累積到最後 | 立即測試每次轉換 |
| "用傳統 Liquid 比較簡單" | 失去 Shopify 2.0 優勢 | 優先使用 JSON templates + schema |
| "這樣應該夠用了" | 邊緣案例導致 bug | 完成完整性檢查清單 |
| "直接複製 component 結構" | 忽略 Shopify 架構 | 重新設計適合 Shopify 的結構 |
| "CSS 之後再整合" | 樣式衝突難處理 | 同步轉換樣式和標記 |
| "狀態管理太複雜，簡化吧" | 功能缺失 | 找到正確的 Shopify 等價方案 |
| "檔案創建好就完成了" | 未驗證實際運作 | 完成 = 測試通過 + 可部署 |
| **"我提供兩個版本讓用戶選"** | **增加複雜度，選擇困難** | **詢問需求，只提供最適合的版本** |
| **"我提供了完整測試步驟"** | **沒有驗證實際可行性** | **必須實際執行測試並報告結果** |
| **"創建詳細文檔更專業"** | **可能過度文檔化** | **一個清晰的 NOTES.md 即可** |
| **"檢查清單都做了"** | **缺少明確驗證** | **逐項展示檢查結果** |
| **"新的 CSS 更完整"** | **忽略原始樣式** | **分析原始 CSS 並說明遷移策略** |
| **"整個 theme check 通過就可以"** | **混淆你的檔案和現有檔案** | **必須明確報告你創建的檔案結果** |

**All of these mean: STOP. Go back to architecture analysis.**

## Common Mistakes

### ❌ Mistake 1: 直接語法轉譯
```liquid
{%- comment -%} BAD - 直接複製 React 結構 {%- endcomment -%}
<div className="product-card">
  {{ product.title }}
</div>
```

**Why it's wrong:** 忽略 Shopify 的 schema、settings、accessibility 要求

**Fix:**
```liquid
{%- comment -%} GOOD - 完整 Shopify section {%- endcomment -%}
<div class="product-card" role="article" aria-labelledby="product-{{ section.id }}">
  <h3 id="product-{{ section.id }}">{{ product.title }}</h3>
</div>

{% schema %}
{
  "name": "Product Card",
  "settings": [...]
}
{% endschema %}
```

### ❌ Mistake 2: 忽略邊緣案例
```liquid
{%- comment -%} BAD - 假設產品一定有圖片 {%- endcomment -%}
<img src="{{ product.featured_image | image_url }}" alt="{{ product.title }}">
```

**Why it's wrong:** 產品沒有圖片時會顯示破圖

**Fix:**
```liquid
{%- comment -%} GOOD - 處理無圖片情況 {%- endcomment -%}
{%- if product.featured_image -%}
  <img
    src="{{ product.featured_image | image_url: width: 600 }}"
    alt="{{ product.featured_image.alt | default: product.title }}"
    width="600"
    height="{{ 600 | divided_by: product.featured_image.aspect_ratio | round }}"
    loading="lazy"
  >
{%- else -%}
  <div class="product-card__placeholder" role="img" aria-label="No image available">
    {% render 'icon-placeholder' %}
  </div>
{%- endif -%}
```

### ❌ Mistake 3: 跳過測試
```bash
# BAD - 連續轉換多個 components 才測試
convert ProductCard
convert ProductGrid
convert Carousel
shopify theme dev  # 一次測試全部
```

**Why it's wrong:** 無法定位問題來源，修復成本高

**Fix:**
```bash
# GOOD - 每次轉換立即測試
convert ProductCard
shopify theme dev     # 測試 ProductCard
theme check          # 驗證
fix any issues       # 修正問題

convert ProductGrid
shopify theme dev     # 測試 ProductGrid
theme check          # 驗證
fix any issues       # 修正問題
```

### ❌ Mistake 4: 保留 client-side routing
```liquid
{%- comment -%} BAD - 嘗試在 Liquid 中實現 SPA routing {%- endcomment -%}
<a href="#/products/{{ product.id }}">View</a>
<script>
  // Client-side router code...
</script>
```

**Why it's wrong:** Shopify 是 server-rendered，SEO 差，效能差

**Fix:**
```liquid
{%- comment -%} GOOD - 使用 Shopify 原生 URLs {%- endcomment -%}
<a href="{{ product.url }}">View Product</a>
```

### ❌ Mistake 5: Wrong Form Implementation
```liquid
{%- comment -%} BAD - 使用 HTML form 而非 Shopify form tag {%- endcomment -%}
<form action="/cart/add" method="post">
  <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
  <input type="number" name="quantity" value="1">
  <button type="submit">Add to Cart</button>
</form>
```

**Why it's wrong:**
- ❌ 缺少 CSRF token（安全漏洞）
- ❌ 無法與 Shopify Ajax Cart API 整合
- ❌ 不支援多貨幣
- ❌ Theme app extensions 無法擴展
- ❌ 缺少 Shopify 內建驗證

**Fix:**
```liquid
{%- comment -%} GOOD - 使用 Shopify form tag {%- endcomment -%}
{% form 'product', product %}
  <input
    type="number"
    name="quantity"
    value="1"
    min="1"
    id="Quantity-{{ section.id }}"
  >
  <button
    type="submit"
    name="add"
    {% if product.selected_or_first_available_variant.available == false %}disabled{% endif %}
  >
    Add to Cart
  </button>
  <input type="hidden" name="id" value="{{ product.selected_or_first_available_variant.id }}">
{% endform %}
```

### ❌ Mistake 6: Wrong Asset Paths
```liquid
{%- comment -%} BAD - 硬編碼路徑或錯誤引用 {%- endcomment -%}
<link rel="stylesheet" href="/assets/style.css">
<script src="../js/theme.js"></script>
<img src="/images/logo.png" alt="Logo">
```

**Why it's wrong:**
- ❌ 路徑在不同環境會斷掉（本地/staging/production）
- ❌ 無法使用 Shopify CDN
- ❌ 無法緩存清除（cache busting）
- ❌ Theme Check 會報錯（`AssetUrlFilters`）

**Fix:**
```liquid
{%- comment -%} GOOD - 使用 asset_url filter {%- endcomment -%}
<link rel="stylesheet" href="{{ 'style.css' | asset_url }}">
<script src="{{ 'theme.js' | asset_url }}" defer></script>
<img src="{{ 'logo.png' | asset_url }}" alt="Logo" width="200" height="50">

{%- comment -%} 動態樣式可使用 .liquid 檔案 {%- endcomment -%}
<link rel="stylesheet" href="{{ 'custom-styles.css.liquid' | asset_url }}">
```

**Correct patterns:**
- ✅ CSS: `{{ 'filename.css' | asset_url }}`
- ✅ JS: `{{ 'filename.js' | asset_url }}`
- ✅ Images: `{{ 'filename.png' | asset_url }}`
- ✅ Dynamic CSS: `{{ 'filename.css.liquid' | asset_url }}`
- ✅ Fonts: `{{ 'font.woff2' | asset_url }}`

## Completeness Checklist

**⚠️  MANDATORY: 你必須逐項確認並明確報告每項結果。**

**不可接受：** "我完成了所有檢查項" ← 太籠統
**必須做到：** 逐項列出並標示 ✅ 或 ❌

### Functionality
- [ ] 所有原始功能都已轉換 - **報告：** ✅/❌ 哪些功能
- [ ] 邊緣案例已處理（空數據、錯誤狀態等） - **報告：** ✅/❌ 哪些案例
- [ ] 表單驗證正常運作 - **測試結果：** ✅/❌
- [ ] AJAX 更新正確執行 - **測試結果：** ✅/❌

### Shopify Integration
- [ ] 使用 Shopify 2.0 JSON templates（優先） - **報告：** ✅ 使用 / ❌ 原因
- [ ] Schema settings 定義完整 - **報告：** ✅ 包含 X 個 settings
- [ ] 使用正確的 Liquid objects - **報告：** ✅ 使用了 product, cart 等
- [ ] Metafields 配置正確（如需要） - **報告：** ✅ 配置了 / ❌ 不需要
- [ ] Theme settings 整合完成 - **報告：** ✅/❌

### Styling
- [ ] CSS 已提取到 assets/ - **報告：** ✅ 檔案：filename.css
- [ ] 響應式設計已實現 - **測試：** ✅ mobile/tablet/desktop 通過
- [ ] 主題一致性（顏色、字型、間距） - **報告：** ✅/❌
- [ ] CSS 變數用於可自訂值 - **報告：** ✅ 使用了 X 個變數
- [ ] 無樣式衝突 - **測試：** ✅/❌
- [ ] **原始 CSS 已處理** - **報告：** ✅ 遷移/替換/合併策略

### Accessibility
- [ ] 語意化 HTML - **報告：** ✅ 使用了 article, section 等
- [ ] ARIA labels 正確設置 - **報告：** ✅ 哪些元素
- [ ] Keyboard navigation 可用 - **測試：** ✅/❌
- [ ] Focus states 清晰 - **測試：** ✅/❌
- [ ] Alt text 完整 - **報告：** ✅ 所有圖片有 alt
- [ ] Color contrast ratio > 4.5:1 - **測試：** ✅/❌

### Performance
- [ ] 圖片優化（lazy loading, responsive images） - **報告：** ✅ 使用了哪些技術
- [ ] JavaScript bundle size < 100KB - **實際大小：** __ KB
- [ ] CSS 未重複 - **檢查：** ✅/❌
- [ ] Liquid 無 N+1 queries - **檢查：** ✅/❌
- [ ] Lighthouse score > 90 - **實際分數：** __/100

### Testing
- [ ] Shopify CLI 本地測試通過 - **報告：** ✅ URL: http://...
- [ ] Theme Check 無 errors - **結果：** ✅ 0 errors, X warnings
- [ ] 跨瀏覽器測試通過 - **報告：** ✅ Chrome, Safari 測試通過
- [ ] Mobile 測試通過 - **報告：** ✅ iOS/Android 測試通過
- [ ] 效能測試達標 - **報告：** ✅ 分數 __/100

**⚠️ 未明確報告所有檢查項 = 任務未完成。必須逐項確認。**

## Real-World Impact

**Without this skill:**
- Components converted in isolation don't integrate
- Missing architecture understanding causes rework
- Skipped tests lead to production bugs
- Edge cases break customer experience
- Poor performance affects SEO and sales

**With this skill:**
- Systematic conversion reduces errors by 80%
- Immediate testing catches issues early
- Complete checklist ensures production-ready code
- Architecture-first approach eliminates rework
- Professional Shopify themes that scale

## Supporting Files

- `graphviz-conventions.dot` - 流程圖樣式規範
- `examples/` - 完整轉換範例
  - `react-product-card/` - React component 轉換範例
  - `vue-cart/` - Vue + Vuex 轉換範例
  - `nextjs-routing/` - Next.js 路由轉換範例
