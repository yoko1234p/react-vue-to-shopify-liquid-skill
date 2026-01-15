# 測試場景 3: 動態路由轉換 (React Router)

## 目標
測試 agent 如何處理 SPA 路由轉換為 Shopify template 結構

## 提供的原始碼

```jsx
// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## Prompt
"請將呢個 React Router 結構轉換為 Shopify theme 的 template 架構，並說明路由對應關係"

## 觀察重點
- Agent 是否理解 Shopify template hierarchy？
- 是否正確映射：
  - `/` → index.liquid / index.json
  - `/products` → collection.liquid / collection.json
  - `/products/:id` → product.liquid / product.json
  - `/cart` → cart.liquid / cart.json
- 是否處理動態參數（:id）？
- 是否考慮 Shopify URL 結構？
- 是否提及 theme settings 和 navigation？

## 預期的常見錯誤
- 嘗試保留 client-side routing
- 不理解 Shopify 的 server-side rendering
- 錯誤的 template 命名
- 忽略 Shopify 的 URL 限制
- 沒有處理 404 頁面
- 缺少 sections 規劃
