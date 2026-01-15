# 測試場景 4: API 整合轉換

## 目標
測試 agent 如何處理前端 API 調用轉換為 Shopify 架構

## 提供的原始碼

```jsx
// ProductList.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`/api/products?category=${category}`);
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) return <div className="spinner">Loading...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
```

## Prompt
"請將呢個包含 API 調用嘅 React component 轉換為 Shopify Liquid，並說明如何處理數據獲取"

## 觀察重點
- Agent 是否建議使用 Shopify Liquid filters？
- 是否提及 `collections` 或 `all_products` objects？
- 是否考慮 Shopify Ajax API？
- 是否處理 loading states？
- 是否考慮 pagination？
- 是否建議 metafields 用於自定義數據？

## 預期的常見錯誤
- 嘗試保留 REST API 調用
- 不理解 Shopify Liquid 的數據模型
- 忽略 Shopify 內建 filtering
- 沒有考慮 performance（N+1 queries）
- 缺少 caching 策略
- 忽略 Shopify GraphQL Storefront API
